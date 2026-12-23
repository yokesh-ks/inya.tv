"""Driver for the last30days -> src/research migration.

`--dry-run` previews what the real migration does: for every file under
`.agents/skills/last30days/scripts/lib/` (excluding `vendor/`), it computes
the file's destination path and runs `rewrite_imports` against its source,
printing any names that couldn't be resolved. It does not touch disk.

Without `--dry-run`, the same logic drives the real migration: each file is
`git mv`'d to its destination (creating destination directories and their
`__init__.py`/`tests/__init__.py` first if missing), then the rewritten
source is written to the new path.
"""

from __future__ import annotations

import argparse
import subprocess
from pathlib import Path

from scripts.migrate_research.mapping import MODULE_MAP, SETUP_SCRIPTS
from scripts.migrate_research.rewrite import UNRESOLVED, rewrite_imports

REPO_ROOT = Path(__file__).resolve().parents[2]
LIB_ROOT = REPO_ROOT / ".agents" / "skills" / "last30days" / "scripts" / "lib"

# SETUP_SCRIPTS move to repo-root scripts/, outside the src.research package
# tree entirely -- they are not part of MODULE_MAP (Task 1's own tests assert
# MODULE_MAP and SETUP_SCRIPTS are disjoint) and must stay that way. This map
# is local to the driver and merged with MODULE_MAP only for import
# resolution, so that files importing e.g. `health` relatively resolve to
# where health.py actually lands.
CROSS_BOUNDARY_MAP: dict[str, str] = {
    "setup_wizard": "scripts.setup_wizard",
    "doctor": "scripts.doctor",
    "health": "scripts.health",
    "hook_installer": "scripts.hook_installer",
}


def _module_name(path: Path) -> str:
    """The old module name for `path`, as used as a MODULE_MAP/SETUP_SCRIPTS key."""
    if path.parent == LIB_ROOT:
        return path.stem
    return f"{path.parent.name}.{path.stem}"


def _dest_dotted(module_name: str) -> str:
    if module_name in SETUP_SCRIPTS:
        return CROSS_BOUNDARY_MAP[module_name]
    return MODULE_MAP[module_name]


def _dest_path(module_name: str, dest_dotted: str) -> Path:
    if module_name == "__init__":
        # the lib-root __init__.py becomes the src.research package root's
        # own __init__.py, not a file named after the package itself.
        return REPO_ROOT / Path(*dest_dotted.split(".")) / "__init__.py"
    return REPO_ROOT / Path(*dest_dotted.split(".")).with_suffix(".py")


def iter_lib_files() -> list[Path]:
    return sorted(p for p in LIB_ROOT.rglob("*.py") if "vendor" not in p.relative_to(LIB_ROOT).parts)


def dry_run() -> bool:
    """Print (old_path, new_path, unresolved_names) for every lib file.

    Returns True iff every file resolved with no unresolved names.
    """
    merged_map = {**MODULE_MAP, **CROSS_BOUNDARY_MAP}
    all_resolved = True

    for old_path in iter_lib_files():
        module_name = _module_name(old_path)
        dest_dotted = _dest_dotted(module_name)
        new_path = _dest_path(module_name, dest_dotted)

        source = old_path.read_text()
        rewrite_imports(source, dest_dotted, merged_map)
        unresolved_names = list(UNRESOLVED)

        if unresolved_names:
            all_resolved = False

        print(f"{old_path.relative_to(REPO_ROOT)} -> {new_path.relative_to(REPO_ROOT)} unresolved={unresolved_names}")

    return all_resolved


# Domain folders under src/research/ that need their own __init__.py and
# tests/__init__.py. sources/job_boards's real __init__.py arrives via the
# actual git-mv'd file (lib/job_boards/__init__.py), so it is never
# synthesized here -- only created as a fallback if that move is somehow
# skipped.
DOMAIN_DIRS: list[str] = [
    "sources",
    "sources/job_boards",
    "synthesis",
    "auth",
    "storage",
    "net",
    "utils",
]


def _ensure_domain_scaffolding() -> None:
    for domain in DOMAIN_DIRS:
        domain_dir = REPO_ROOT / "src" / "research" / Path(domain)
        domain_dir.mkdir(parents=True, exist_ok=True)

        init_file = domain_dir / "__init__.py"
        if not init_file.exists():
            init_file.write_text("")

        tests_dir = domain_dir / "tests"
        tests_dir.mkdir(exist_ok=True)
        tests_init = tests_dir / "__init__.py"
        if not tests_init.exists():
            tests_init.write_text("")


def apply() -> None:
    """Perform the real migration: git mv each lib file, then write its
    rewritten source to the new path."""
    merged_map = {**MODULE_MAP, **CROSS_BOUNDARY_MAP}

    for old_path in iter_lib_files():
        module_name = _module_name(old_path)
        dest_dotted = _dest_dotted(module_name)
        new_path = _dest_path(module_name, dest_dotted)

        source = old_path.read_text()
        new_source = rewrite_imports(source, dest_dotted, merged_map)
        if UNRESOLVED:
            raise RuntimeError(f"{old_path}: unresolved imports {list(UNRESOLVED)}, aborting")

        new_path.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            ["git", "mv", str(old_path), str(new_path)],
            cwd=REPO_ROOT,
            check=True,
        )
        new_path.write_text(new_source)
        print(f"{old_path.relative_to(REPO_ROOT)} -> {new_path.relative_to(REPO_ROOT)}")

    _ensure_domain_scaffolding()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="preview the migration without touching disk")
    args = parser.parse_args()

    if args.dry_run:
        all_resolved = dry_run()
        if not all_resolved:
            raise SystemExit(1)
    else:
        apply()


if __name__ == "__main__":
    main()
