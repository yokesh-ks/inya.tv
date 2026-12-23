# last30days → src/research Reorg Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move `last30days`'s 147 flat `scripts/lib/` files into `src/research/` (grouped by domain, with `tests/`), move its setup/dev tooling and shell scripts to repo-root `scripts/`, move the vendored `bird-search` JS tool to repo-root `assets/vendor/`, rewrite every import/path this touches, and add real unit test coverage.

**Architecture:** A one-off migration script performs the physical moves (`git mv`) and rewrites each moved file's intra-package relative imports (`from . import X` / `from .X import Y`) into absolute `src.research.<domain>.<module>` imports, driven by a hard-coded module→destination map. The map and the rewrite logic are unit-tested in isolation before being run against the real tree. Manifests (`SKILL.md`, `.skillignore`, `build-skill.sh`, `hook_installer.py`) are then patched by hand to match the new paths. Unit tests are added per domain afterward, prioritized `synthesis/` → `utils/` → `sources/` (parsing only, mocked) → `auth/`/`storage/`/`net/`.

**Tech Stack:** Python 3.12+, pytest, `git mv` for history-preserving moves.

**Spec:** `/Users/ksyokesh/Downloads/stackup-shorts/docs/superpowers/specs/2026-12-23-last30days-reorg-design.md`

## Global Constraints

- New package is `src/research/`; it must not collide with `src/{audio,common,music,sound}/`, which stay untouched.
- No subfolder inside `src/research/` is named `research` (collides with the package name) — the ranking/synthesis group is `synthesis/`, per spec.
- `src/research/` has no `vendor/` and no `setup/` subfolder — vendor code goes to `assets/vendor/bird-search/`, setup/doctor/health/hook-installer go to repo-root `scripts/`.
- `skills-lock.json`'s hash for `last30days` will no longer match upstream after this change; that divergence is accepted per spec, not something to "fix."
- Tests use plain pytest with absolute imports (`from src.research.<domain>.<module> import X`), matching `src/audio/tests/test_gap_cutter.py`'s existing style. Run from repo root; `conftest.py` already exists there.
- All moves use `git mv`, not copy+delete, to preserve file history.

## Review Focus

- **A moved module whose relative import target also moved to a different domain folder** (e.g. `relevance.py` → `synthesis/`, but something in `sources/` still does `from .relevance import token_overlap_relevance`) — the rewrite must cross domain-folder boundaries correctly, not just prefix-strip. Task 2's rewrite-function unit tests cover this directly with a cross-domain case.
- **A file that uses `from . import X, Y, Z` (multi-name import) where X, Y, Z land in different destination domains** — a naive single-target rewrite would produce one bad import line covering three different new locations. Task 2's tests include a multi-name case.
- **`last30days.py`'s own `sys.path.insert` + `from lib import ...` block** (scripts/last30days.py:61-64) is the single largest consumer of old-style imports across the whole package and is easy to miss since it isn't inside `lib/` itself. Task 6 explicitly rewrites this file and tests that the new `scripts/research.py` wrapper runs.
- **`hook_installer.py`'s path-segment check** (`script.parts[-3:] == ("last30days", "scripts", HOOK_MARKER)`) silently misidentifies hook scripts if left unupdated, since the moved files no longer live under `last30days/scripts/`. Task 7 updates this and tests it against the new path.
- **The `bird-search` vendor tool being referenced by file path from Python source** (likely in `bird_x.py` / `xai_x.py`, which call out to the JS tool via subprocess) — moving it to `assets/vendor/` without updating the path argument would break X/Twitter fetches silently (no import error, just a runtime subprocess failure). Task 8 greps for and updates every reference before moving the directory.

---

## Task 1: Build and unit-test the module destination map

**Files:**
- Create: `scripts/migrate_research/__init__.py`
- Create: `scripts/migrate_research/mapping.py`
- Test: `scripts/migrate_research/tests/test_mapping.py`

**Interfaces:**
- Produces: `MODULE_MAP: dict[str, str]` — maps each old module name (e.g. `"relevance"`, `"http"`, `"reddit_search"`) to its new dotted destination under `src.research` (e.g. `"src.research.synthesis.relevance"`, `"src.research.net.http"`, `"src.research.sources.reddit_search"`). Also produces `SETUP_SCRIPTS: set[str]` (modules moving to repo-root `scripts/` instead: `setup_wizard`, `doctor`, `health`, `hook_installer`) and `TOP_LEVEL_MODULES: set[str]` (modules staying as loose files directly under `src/research/`: `briefing`, `store`, `watchlist`, `box_chrome_login`, `capture_brief_hook`).
- Consumes: nothing (first task).

- [ ] **Step 1: Enumerate the real file list**

Run: `find /Users/ksyokesh/Downloads/stackup-shorts/.agents/skills/last30days/scripts/lib -maxdepth 1 -name "*.py" | sort` and `find /Users/ksyokesh/Downloads/stackup-shorts/.agents/skills/last30days/scripts/lib/job_boards -maxdepth 1 -name "*.py" | sort`. Record the full list — this is the authoritative source of truth for Step 3, not the illustrative lists in the spec (the spec's domain lists are representative, not exhaustive; cross-check every file against them and place any file the spec doesn't explicitly mention into `utils/` as the documented grab-bag default).

- [ ] **Step 2: Write the failing test**

```python
# scripts/migrate_research/tests/test_mapping.py
from scripts.migrate_research.mapping import MODULE_MAP, SETUP_SCRIPTS, TOP_LEVEL_MODULES

def test_every_lib_file_is_mapped():
    # every file found in Step 1 appears as a key in exactly one of
    # MODULE_MAP, SETUP_SCRIPTS, or TOP_LEVEL_MODULES
    ...

def test_no_module_maps_into_a_folder_named_research():
    for dest in MODULE_MAP.values():
        assert not dest.split(".")[-2] == "research" or dest.startswith("src.research.")
        assert ".research." not in dest.split("src.research.", 1)[1]

def test_relevance_module_maps_to_synthesis():
    assert MODULE_MAP["relevance"] == "src.research.synthesis.relevance"

def test_job_boards_subfolder_preserved():
    assert MODULE_MAP["job_boards.detect"] == "src.research.sources.job_boards.detect"

def test_setup_scripts_excluded_from_module_map():
    assert "setup_wizard" not in MODULE_MAP
    assert "setup_wizard" in SETUP_SCRIPTS
```

- [ ] **Step 3: Run test to verify it fails**

Run: `python -m pytest scripts/migrate_research/tests/test_mapping.py -v`
Expected: FAIL with `ModuleNotFoundError` or `ImportError` (mapping.py doesn't exist yet).

- [ ] **Step 4: Implement `MODULE_MAP`, `SETUP_SCRIPTS`, `TOP_LEVEL_MODULES` in `scripts/migrate_research/mapping.py`**

Build the dict from the real file list gathered in Step 1, grouped per the spec's domains (`sources/` incl. `job_boards/` subpath preserved as `sources.job_boards.<name>`, `synthesis/`, `auth/`, `storage/`, `net/`, `utils/`). Every file not explicitly named in the spec's illustrative lists goes to `utils`. `lib/vendor/` is excluded entirely (handled in Task 8, not this map).

- [ ] **Step 5: Run test to verify it passes**

Run: `python -m pytest scripts/migrate_research/tests/test_mapping.py -v`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add scripts/migrate_research/
git commit -m "add last30days module destination map"
```

## Task 2: Write and unit-test the import-rewrite function

**Files:**
- Create: `scripts/migrate_research/rewrite.py`
- Test: `scripts/migrate_research/tests/test_rewrite.py`

**Interfaces:**
- Consumes: `MODULE_MAP` from Task 1 (`scripts.migrate_research.mapping`).
- Produces: `rewrite_imports(source: str, current_module_dotted: str, module_map: dict[str, str]) -> str` — takes a file's full source text and its own new dotted module path (so relative-to-self cases resolve correctly), returns the source with every `from . import X[, Y, Z]` and `from .X import Y` line rewritten to absolute imports using `module_map`. Unresolvable names (not in `module_map`) are left untouched and collected in a module-level `UNRESOLVED: list[str]` for the caller to inspect.

- [ ] **Step 1: Write the failing tests**

```python
# scripts/migrate_research/tests/test_rewrite.py
from scripts.migrate_research.rewrite import rewrite_imports

MAP = {
    "relevance": "src.research.synthesis.relevance",
    "http": "src.research.net.http",
    "log": "src.research.utils.log",
}

def test_rewrites_single_name_import():
    src = "from .relevance import token_overlap_relevance\n"
    out = rewrite_imports(src, "src.research.sources.reddit_search", MAP)
    assert out == "from src.research.synthesis.relevance import token_overlap_relevance\n"

def test_rewrites_multi_name_import_across_domains():
    src = "from . import http, relevance, log\n"
    out = rewrite_imports(src, "src.research.sources.reddit_search", MAP)
    assert "from src.research.net.http import http\n" in out or "import src.research.net.http as http\n" in out
    assert "relevance" in out and "log" in out
    # each of http/relevance/log resolves to its OWN destination, not one shared line
    assert out.count("\n") >= 3

def test_same_domain_import_still_rewritten_to_absolute():
    src = "from .relevance import token_overlap_relevance\n"
    out = rewrite_imports(src, "src.research.synthesis.cluster", MAP)
    assert out == "from src.research.synthesis.relevance import token_overlap_relevance\n"
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `python -m pytest scripts/migrate_research/tests/test_rewrite.py -v`
Expected: FAIL (`rewrite.py` doesn't exist).

- [ ] **Step 3: Implement `rewrite_imports` in `scripts/migrate_research/rewrite.py`**

Parse with the `ast` module (not regex) to find `ImportFrom` nodes where `node.level >= 1` (relative imports), resolve each imported name through `module_map`, and reconstruct the source using `ast.unparse` for the changed lines only (preserve the rest of the file byte-for-byte by operating on line ranges, not re-serializing the whole file, since `ast.unparse` can reformat unrelated code).

- [ ] **Step 4: Run tests to verify they pass**

Run: `python -m pytest scripts/migrate_research/tests/test_rewrite.py -v`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add scripts/migrate_research/rewrite.py scripts/migrate_research/tests/test_rewrite.py
git commit -m "add import-rewrite function for last30days migration"
```

## Task 3: Dry-run the migration against the real tree and inspect `UNRESOLVED`

**Files:**
- Create: `scripts/migrate_research/run_migration.py`
- Modify: none yet (dry-run only, no `git mv` in this task)

**Interfaces:**
- Consumes: `MODULE_MAP`, `SETUP_SCRIPTS`, `TOP_LEVEL_MODULES` (Task 1), `rewrite_imports` (Task 2).
- Produces: a `--dry-run` CLI mode that prints, per file, its destination path and any names in `rewrite_imports`'s `UNRESOLVED` list, without touching disk.

- [ ] **Step 1: Implement `run_migration.py` with `--dry-run`**

For every file in `.agents/skills/last30days/scripts/lib/`, read it, compute its destination from the maps, call `rewrite_imports`, and print `(old_path, new_path, unresolved_names)`.

- [ ] **Step 2: Run it against the real tree**

Run: `python scripts/migrate_research/run_migration.py --dry-run`
Expected: every file in the list prints a destination; inspect printed `unresolved_names` output.

- [ ] **Step 3: Resolve any `UNRESOLVED` names found**

For each name Step 2 surfaced, add it to `MODULE_MAP` in `scripts/migrate_research/mapping.py` (Task 1's file) if missed, or confirm it's a legitimate external/stdlib import `rewrite_imports` correctly ignored (not a false positive — re-check the test from Task 2's Review Focus item on multi-name imports if several unresolved names cluster in one file).

- [ ] **Step 4: Re-run dry-run until `unresolved_names` is empty for every file**

Run: `python scripts/migrate_research/run_migration.py --dry-run`
Expected: no file prints a non-empty `unresolved_names`.

- [ ] **Step 5: Commit**

```bash
git add scripts/migrate_research/run_migration.py scripts/migrate_research/mapping.py
git commit -m "add migration dry-run and finalize module map against real tree"
```

## Task 4: Execute the migration (git mv + import rewrite) into `src/research/`

**Files:**
- Create: `src/research/__init__.py` and one `__init__.py` + `tests/__init__.py` per domain folder (`sources/`, `sources/job_boards/`, `synthesis/`, `auth/`, `storage/`, `net/`, `utils/`)
- Modify: every file moved (via the migration script's non-dry-run mode)

**Interfaces:**
- Consumes: `run_migration.py --dry-run` validated clean in Task 3.
- Produces: the full `src/research/` tree populated with moved, import-rewritten files; `TOP_LEVEL_MODULES` files sit directly under `src/research/` (not in a subfolder).

- [ ] **Step 1: Add a non-dry-run mode to `run_migration.py`**

Same logic as `--dry-run`, but performs `git mv <old> <new>` then writes the rewritten source to `<new>`. Create every destination directory and its `__init__.py`/`tests/__init__.py` first if missing.

- [ ] **Step 2: Run it for real**

Run: `python scripts/migrate_research/run_migration.py`
Expected: command exits 0; `git status` shows renames (not deletes+adds) for every moved file.

- [ ] **Step 3: Verify the tree matches the spec's layout**

Run: `find src/research -maxdepth 2 -type d | sort`
Expected output includes exactly: `src/research`, `src/research/sources`, `src/research/sources/job_boards`, `src/research/synthesis`, `src/research/auth`, `src/research/storage`, `src/research/net`, `src/research/utils` — no `vendor/`, no `setup/`.

- [ ] **Step 4: Verify nothing was left behind**

Run: `find .agents/skills/last30days/scripts/lib -name "*.py" | grep -v vendor`
Expected: empty output (everything moved except `lib/vendor/`, handled separately in Task 8).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "migrate last30days lib/ into src/research/"
```

## Task 5: Fix compile-time breakage and hardcoded-path assumptions from the move

**Files:**
- Modify: any file under `src/research/` that fails to import
- Modify: `src/research/utils/rust_accel.py` (depth-coded parent-walk to skill root)
- Modify: `src/research/net/bounded_get.py`, `src/research/sources/shortform_oss.py` (`sys.path` inserts)
- (Note: `bird_x.py`'s vendor-path lookup is fixed in Task 8, not here, since it depends on the vendor directory having already moved there — don't duplicate that fix in this task.)

**Interfaces:**
- Consumes: the populated `src/research/` tree from Task 4.
- Produces: a tree where every module under `src/research/` imports cleanly AND correctly locates every sibling resource it relies on at runtime (not just at import time).

- [ ] **Step 1: Attempt to import every moved module**

Run:
```bash
python -c "
import importlib, pkgutil, src.research
for _, name, _ in pkgutil.walk_packages(src.research.__path__, 'src.research.'):
    importlib.import_module(name)
"
```
Expected (before fixes): some `ImportError`/`ModuleNotFoundError`/`SyntaxError` output.

- [ ] **Step 2: Fix each reported error**

Likely causes: a dynamic import (`importlib.import_module("lib.X")`, `__import__`) that `rewrite_imports` (Task 2) doesn't touch since it only handles static `from . import` / `from .X import` forms — these need manual find-and-fix via `grep -rn "importlib\|__import__" src/research/`.

- [ ] **Step 3: Re-run the import sweep until clean**

Run: the Step 1 command again.
Expected: no output, exit code 0.

- [ ] **Step 4: Audit and fix `Path(__file__)`-relative resource lookups (found during builder check, not caught by Task 2's import rewrite)**

Confirm there are no cases beyond the three known ones via `grep -rln "Path(__file__)\|__file__" src/research/` (then subtract `bird_x.py`, handled separately in Task 8):

- `rust_accel.py`: recalculate its `parents[4]` (skill root, for `SKILL.md`/`.claude-plugin/plugin.json`) and `parents[1]` (`.version` stamp) indices for its new depth under `src/research/utils/` — these were coded for the old `scripts/lib/` nesting and will resolve to the wrong directory otherwise. Also reconsider whether "skill root" still means `.agents/skills/last30days/` at all now that the code it's reading about lives outside that folder — read what it actually does with those paths before just adjusting the index.
- `bounded_get.py`, `shortform_oss.py`: recalculate their `sys.path.insert(0, ...)` `__file__`-relative depth for sandboxed subprocess re-invocation to match the new nesting under `src/research/net/` and `src/research/sources/` respectively.

- [ ] **Step 5: Verify each fixed path resolves on disk**

For each of the three files, run a short inline check appropriate to what it computes (e.g. for `rust_accel.py`, assert its resolved skill-root path actually contains `SKILL.md`; for the `sys.path` inserts, assert the inserted directory exists and contains the expected sibling module).
Expected: no `AssertionError`.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "fix dynamic-import and hardcoded-path breakage from research migration"
```

## Task 6: Rebuild `scripts/last30days.py` as `scripts/research.py`

**Files:**
- Create: `scripts/research.py`
- Delete: `.agents/skills/last30days/scripts/last30days.py` (via `git mv` to the Create path)

**Interfaces:**
- Consumes: everything under `src.research.*` (Task 4/5).
- Produces: `scripts/research.py` runnable as `python scripts/research.py <args>`, behaviorally identical to the old `last30days.py` CLI (same flags, same stdout contract — this is what the skill's engine-dispatch commands in `SKILL.md` invoke).

- [ ] **Step 1: `git mv` the file**

Run: `git mv .agents/skills/last30days/scripts/last30days.py scripts/research.py`

- [ ] **Step 2: Rewrite its import block**

Replace the `sys.path.insert(0, str(SCRIPT_DIR))` + `from lib import ...` block (originally at lines 61-64) with direct absolute imports from `src.research.*`, using Task 1's `MODULE_MAP` as the lookup for each name currently imported there (`company_resolve`, `competitors`, `corpus`, `dates`, `discovery_handoff`, `env`, `fetch_memo`, `freshness`, `health`, `html_render`, `http`, `patents`, `permission_preflight`, `person`, `pipeline`, `proxy`, `reddit`, `reddit_arctic`, `reddit_discover`, `reddit_envelope`, `reddit_health`, `reddit_search`, `reddit_session`, `registers`, `render`, `report_checklist`, `schema`, `shortform_envelope`, `subproc`, `treg`, `ui`, `web_search_keyless`, `x_envelope`, `yahoo_finance`, plus `private_files`).

Note: `health` moved to repo-root `scripts/health.py` (Task 7), not `src/research/` — import it via `sys.path`-relative sibling import (`from health import ...`) or `importlib` against the `scripts/` directory, since it's no longer part of the `src.research` package.

- [ ] **Step 3: Smoke-test the CLI still runs**

Run: `python scripts/research.py --help`
Expected: exits 0, prints the same usage text the original `last30days.py --help` produced (compare against output captured before Task 4, if not already noted).

- [ ] **Step 4: Commit**

```bash
git add scripts/research.py
git commit -m "replace last30days.py with scripts/research.py CLI wrapper"
```

## Task 7: Move setup/dev tooling to repo-root `scripts/`

**Files:**
- Create (via `git mv`): `scripts/setup_wizard.py`, `scripts/doctor.py`, `scripts/health.py`, `scripts/hook_installer.py`, `scripts/build-skill.sh`, `scripts/compare.sh`, `scripts/run-python.sh`, `scripts/setup-keychain.sh`, `scripts/setup-pass.sh`, `scripts/test-v1-vs-v2.sh`, `scripts/verify_v3.py`, `scripts/test_device_auth.py`, `scripts/evaluate_search_quality.py`, `scripts/reddit_canary.py`, `scripts/x_lane_parity.py`
- Modify: `scripts/hook_installer.py`
- Test: `scripts/tests/test_hook_installer.py`

**Interfaces:**
- Consumes: `SETUP_SCRIPTS` set from Task 1 (should match this file list exactly — use it to double check nothing was missed).
- Produces: `hook_installer.py`'s path check updated to match the new location.

- [ ] **Step 1: `git mv` each file**

```bash
git mv .agents/skills/last30days/scripts/setup_wizard.py scripts/setup_wizard.py
git mv .agents/skills/last30days/scripts/doctor.py scripts/doctor.py
git mv .agents/skills/last30days/scripts/health.py scripts/health.py
git mv .agents/skills/last30days/scripts/hook_installer.py scripts/hook_installer.py
git mv .agents/skills/last30days/scripts/build-skill.sh scripts/build-skill.sh
git mv .agents/skills/last30days/scripts/compare.sh scripts/compare.sh
git mv .agents/skills/last30days/scripts/run-python.sh scripts/run-python.sh
git mv .agents/skills/last30days/scripts/setup-keychain.sh scripts/setup-keychain.sh
git mv .agents/skills/last30days/scripts/setup-pass.sh scripts/setup-pass.sh
git mv .agents/skills/last30days/scripts/test-v1-vs-v2.sh scripts/test-v1-vs-v2.sh
git mv .agents/skills/last30days/scripts/verify_v3.py scripts/verify_v3.py
git mv .agents/skills/last30days/scripts/test_device_auth.py scripts/test_device_auth.py
git mv .agents/skills/last30days/scripts/evaluate_search_quality.py scripts/evaluate_search_quality.py
git mv .agents/skills/last30days/scripts/reddit_canary.py scripts/reddit_canary.py
git mv .agents/skills/last30days/scripts/x_lane_parity.py scripts/x_lane_parity.py
```

- [ ] **Step 2: Write the failing test for the path check**

```python
# scripts/tests/test_hook_installer.py
from pathlib import Path
from scripts.hook_installer import is_last30days_hook_script

def test_recognizes_hook_script_at_new_path():
    p = Path("/some/root/scripts/HOOK_MARKER_NAME")  # use the real HOOK_MARKER value
    assert is_last30days_hook_script(p)
```

(Use the real `HOOK_MARKER` constant and whatever the existing function was named — read `scripts/hook_installer.py`'s current `script.parts[-3:] == ("last30days", "scripts", HOOK_MARKER)` check, from the file just moved, to get the exact names before writing this test.)

- [ ] **Step 3: Run test to verify it fails**

Run: `python -m pytest scripts/tests/test_hook_installer.py -v`
Expected: FAIL (old check looks for `("last30days", "scripts", HOOK_MARKER)`, which no longer matches).

- [ ] **Step 4: Update the path check in `scripts/hook_installer.py`**

Change the `parts[-3:]` (or equivalent) comparison to match the new location (`scripts/` directly under repo root — likely `script.parts[-2:] == ("scripts", HOOK_MARKER)`, adjusted to whatever the real surrounding logic needs).

- [ ] **Step 5: Run test to verify it passes**

Run: `python -m pytest scripts/tests/test_hook_installer.py -v`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "move last30days setup/dev tooling to repo-root scripts/"
```

## Task 8: Move `bird-search` vendor tool to `assets/vendor/` and fix references

**Files:**
- Create (via `git mv`): `assets/vendor/bird-search/` (from `.agents/skills/last30days/scripts/lib/vendor/bird-search/`)
- Modify: whichever file(s) under `src/research/sources/` reference its path (found via grep, likely `bird_x.py` and/or `xai_x.py`)

**Interfaces:**
- Consumes: the moved `src/research/sources/` files from Task 4.
- Produces: the X/Twitter source fetchers pointing at the new `assets/vendor/bird-search/` path.

- [ ] **Step 1: Find every reference to the old vendor path**

Run: `grep -rln "vendor/bird-search\|vendor\.bird" src/research/ scripts/ .agents/skills/last30days/ 2>/dev/null`

- [ ] **Step 2: `git mv` the vendor directory**

Run: `git mv .agents/skills/last30days/scripts/lib/vendor/bird-search assets/vendor/bird-search`

- [ ] **Step 3: Update each reference found in Step 1**

Replace the old relative/absolute path construction with one resolving to `assets/vendor/bird-search/bird-search.mjs` from the new location (e.g. via a repo-root-relative path helper already present in `src/research/utils/` or `src/research/net/`, matching whatever pattern the file already used to locate the old path).

- [ ] **Step 4: Verify the path resolves**

Run: `python -c "from src.research.sources.bird_x import <whatever constant/function holds the script path>; import pathlib; assert pathlib.Path(<that value>).exists()"` (adjust the import target to match what Step 1 found).
Expected: no `AssertionError`, no exception.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "move bird-search vendor tool to assets/vendor/"
```

## Task 9: Update packaging manifests (`SKILL.md`, `.skillignore`, `build-skill.sh`, `skills-lock.json`)

**Files:**
- Modify: `.agents/skills/last30days/SKILL.md`
- Modify: `.agents/skills/last30days/.skillignore`
- Modify: `scripts/build-skill.sh` (moved in Task 7) — confirmed monorepo-only; this file is not being fixed to actually package anything (its `build_skill.py` target doesn't exist and stays missing), only its path references are updated so it isn't pointing at stale locations.
- Modify: `skills-lock.json`

**Interfaces:**
- Consumes: the final file layout from Tasks 4-8.
- Produces: manifests that describe the actual on-disk layout (no behavior change — this task is pure documentation/packaging-config correctness), plus a `skills-lock.json` entry that no longer claims to be in sync with upstream.

- [ ] **Step 1: Update `SKILL.md`'s `metadata.files` glob**

Change `files: ["scripts/*", "references/*"]` (SKILL.md line 37-39) to reflect that the skill's code now lives outside its own folder — document this explicitly in the SKILL.md body (near line 264, "Bundled scripts:") rather than silently dropping the glob, since whatever packages this skill for distribution needs to know its code is no longer self-contained.

- [ ] **Step 2: Update the "Bundled scripts" line**

Change `SKILL.md`'s line 264 (`**Bundled scripts:** \`scripts/last30days.py\`, the \`lib\` folder, ...`) to name the new locations: `scripts/research.py` (repo root), `src/research/` (repo root), `assets/vendor/bird-search/` (repo root).

- [ ] **Step 3: Update `.skillignore`**

Remove the now-nonexistent `scripts/lib` paths the ignore file referenced for packaging exclusions (`assets/`, if it was excluding the old vendor path specifically) and confirm nothing it lists still points at a path Task 4/7/8 moved away.

- [ ] **Step 4: Update `build-skill.sh`'s path references**

Change the `$REPO_ROOT/scripts/build_skill.py` style references (and anything referencing the old `last30days/scripts/lib`) to the new locations.

- [ ] **Step 5: Verify no stale path references remain**

Run: `grep -rn "scripts/lib\|last30days/scripts" .agents/skills/last30days/SKILL.md .agents/skills/last30days/.skillignore scripts/build-skill.sh`
Expected: no output (or only references that are intentionally still correct, e.g. mentions in prose describing history — re-check each hit).

- [ ] **Step 6: Annotate `skills-lock.json`'s `last30days` entry as a fork**

Edit the `"last30days": {...}` entry: remove `"source": "mvanhorn/last30days-skill"` and `"sourceType": "github"` (so nothing reads this entry as safe to auto-resync), and add a field such as `"forkedFrom": "mvanhorn/last30days-skill@d95277f2d684b4004383158cd71772e82dfd5cdb"` to preserve the historical pointer without claiming current sync. Keep `"skillPath"` updated if it still needs to point anywhere meaningful, or remove it if nothing reads a `skillPath` for a non-synced entry.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "update last30days packaging manifests for new file layout; mark fork in skills-lock.json"
```

## Task 10: Add unit tests for `synthesis/` (highest priority, per spec)

**Files:**
- Test: `src/research/synthesis/tests/test_relevance.py`, `src/research/synthesis/tests/test_dedupe.py`, `src/research/synthesis/tests/test_cluster.py` (one test file per module that has testable pure-function logic; exact set left to the builder per spec, but these three are required minimums)

**Interfaces:**
- Consumes: `src.research.synthesis.relevance`, `src.research.synthesis.dedupe`, `src.research.synthesis.cluster` (moved in Task 4).

- [ ] **Step 1: Read each target module to find its public pure functions**

For `relevance.py`, `dedupe.py`, `cluster.py`: identify the functions callable with plain data in/data out (no network, no filesystem) — these are what get unit tests.

- [ ] **Step 2: Write at least 2 tests per module covering its main documented behavior**

Follow `src/audio/tests/test_gap_cutter.py`'s style: plain `def test_x():` functions, `assert` on exact return values, no fixtures needed unless the function requires setup data.

- [ ] **Step 3: Run the new tests to verify they pass against real behavior**

Run: `python -m pytest src/research/synthesis/tests/ -v`
Expected: all PASS (these test existing, already-correct behavior post-migration — if any fails, it signals Task 4/5's migration broke something; fix the migration, not the test).

- [ ] **Step 4: Commit**

```bash
git add src/research/synthesis/tests/
git commit -m "add unit tests for research synthesis pipeline"
```

## Task 11: Add unit tests for `utils/` (second priority, per spec)

**Files:**
- Test: `src/research/utils/tests/test_dates.py`, `src/research/utils/tests/test_normalize.py` (minimum required; builder extends to other small pure-function files in `utils/` per spec's "builder's call" note)

**Interfaces:**
- Consumes: `src.research.utils.dates`, `src.research.utils.normalize`.

- [ ] **Step 1: Write at least 2 tests per module**

Same style as Task 10.

- [ ] **Step 2: Run to verify they pass**

Run: `python -m pytest src/research/utils/tests/ -v`
Expected: all PASS.

- [ ] **Step 3: Commit**

```bash
git add src/research/utils/tests/
git commit -m "add unit tests for research utils"
```

## Task 12: Add mocked unit tests for `sources/` parsing logic (third priority, per spec)

**Files:**
- Test: `src/research/sources/tests/test_reddit_search.py` or equivalent — pick one representative source module with parsing/normalization logic separable from its live network call (per spec: "tests focus on parsing/normalization logic with mocked responses, not live calls")

**Interfaces:**
- Consumes: one `src.research.sources.*` module, with its network call mocked via `unittest.mock` (matching the mocking approach already used in `src/audio/tests/test_gap_cutter.py`, which uses `unittest.mock` per its import line).

- [ ] **Step 1: Identify one source module with a clear parse/normalize function separate from its HTTP call**

- [ ] **Step 2: Write 1-2 tests mocking the network boundary and asserting on the parsed output**

- [ ] **Step 3: Run to verify they pass**

Run: `python -m pytest src/research/sources/tests/ -v`
Expected: PASS, with no real network call made (verify via the mock's call assertions, not by watching for actual requests).

- [ ] **Step 4: Commit**

```bash
git add src/research/sources/tests/
git commit -m "add mocked unit test for research sources parsing"
```

## Task 13: Full verification sweep

**Files:** none (verification only)

**Interfaces:** none (consumes the finished tree from all prior tasks).

- [ ] **Step 1: Run the skill's own existing verification scripts against the new layout**

Run: `python scripts/verify_v3.py` and `bash scripts/test-v1-vs-v2.sh`
Expected: both exit 0 / report pass, same as they did before the migration (capture their pre-migration output at the start of Task 1 if not already done, to compare).

- [ ] **Step 2: Run the full new pytest suite**

Run: `python -m pytest src/research/ scripts/tests/ scripts/migrate_research/tests/ -v`
Expected: all PASS.

- [ ] **Step 3: Smoke-test a real topic query end-to-end**

Run: `python scripts/research.py "test topic" --quick` (or whatever minimal real-run flag the CLI supports per its `--help` output from Task 6)
Expected: runs to completion without a Python traceback (actual research results/API availability aren't the point here — just that the code path executes).

- [ ] **Step 4: Confirm the final tree matches the spec exactly**

Run: `find src/research assets/vendor scripts -maxdepth 2 | sort` and diff by eye against the spec's "The design" section layout.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "verify last30days research migration end to end"
```
