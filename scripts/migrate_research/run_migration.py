"""Driver for the last30days -> src/research migration.

`--dry-run` previews what the real migration (a later task) will do: for
every file under `.agents/skills/last30days/scripts/lib/` (excluding
`vendor/`), it computes the file's destination path and runs
`rewrite_imports` against its source, printing any names that couldn't be
resolved. It does not touch disk.
"""

from __future__ import annotations

import argparse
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


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true", help="preview the migration without touching disk")
    args = parser.parse_args()

    if args.dry_run:
        all_resolved = dry_run()
        if not all_resolved:
            raise SystemExit(1)
    else:
        parser.error("only --dry-run is implemented so far")


if __name__ == "__main__":
    main()
