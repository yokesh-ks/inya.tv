from pathlib import Path

from scripts.migrate_research.mapping import MODULE_MAP, SETUP_SCRIPTS, TOP_LEVEL_MODULES

LIB_ROOT = (
    Path(__file__).resolve().parents[3]
    / ".agents"
    / "skills"
    / "last30days"
    / "scripts"
    / "lib"
)


def _real_module_names():
    """Every real module name under lib/ (and lib/job_boards/), excluding vendor/."""
    names = set()
    for path in LIB_ROOT.glob("*.py"):
        names.add(path.stem)
    for path in (LIB_ROOT / "job_boards").glob("*.py"):
        names.add(f"job_boards.{path.stem}")
    return names


def test_every_lib_file_is_mapped():
    real_names = _real_module_names()
    mapped_names = set(MODULE_MAP) | SETUP_SCRIPTS | TOP_LEVEL_MODULES

    missing = real_names - mapped_names
    assert not missing, f"unmapped lib files: {sorted(missing)}"

    # every real module appears in exactly one of the three structures
    for name in real_names:
        locations = [
            name in MODULE_MAP,
            name in SETUP_SCRIPTS,
            name in TOP_LEVEL_MODULES,
        ]
        assert sum(locations) == 1, f"{name} must appear in exactly one of the three structures"


def test_no_module_maps_into_a_folder_named_research():
    for name, dest in MODULE_MAP.items():
        if name == "__init__":
            # the lib-root __init__.py becomes the src.research package
            # root itself, not a file inside some domain subfolder.
            continue
        assert dest.startswith("src.research.")
        rest = dest[len("src.research.") :]
        assert ".research." not in f".{rest}."


def test_relevance_module_maps_to_synthesis():
    assert MODULE_MAP["relevance"] == "src.research.synthesis.relevance"


def test_lib_root_init_maps_to_package_root():
    # the lib-root __init__.py is the package root itself (src/research/__init__.py),
    # not a file inside utils/ or any other domain subfolder.
    assert MODULE_MAP["__init__"] == "src.research"


def test_job_boards_subfolder_preserved():
    assert MODULE_MAP["job_boards.detect"] == "src.research.sources.job_boards.detect"


def test_job_boards_bare_name_maps_to_subpackage():
    # real pattern from lib/jobs.py: `from .job_boards import detect as board_detect`
    # imports a submodule *through* the subpackage name, so the bare name must
    # also resolve (to the subpackage itself), not just dotted submodule keys.
    assert MODULE_MAP["job_boards"] == "src.research.sources.job_boards"


def test_setup_scripts_excluded_from_module_map():
    assert "setup_wizard" not in MODULE_MAP
    assert "setup_wizard" in SETUP_SCRIPTS
