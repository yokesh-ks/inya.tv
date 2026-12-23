from pathlib import Path

from scripts.hook_installer import (
    HOOK_MARKER,
    _is_relocated_hook_path,
    hook_script_path,
)


def test_recognizes_hook_script_at_new_src_research_location():
    p = Path(f"/some/root/src/research/{HOOK_MARKER}")
    assert _is_relocated_hook_path(p)


def test_rejects_old_last30days_scripts_location():
    p = Path(f"/some/root/.agents/skills/last30days/scripts/{HOOK_MARKER}")
    assert not _is_relocated_hook_path(p)


def test_rejects_wrong_parent_directory():
    p = Path(f"/some/root/other_dir/{HOOK_MARKER}")
    assert not _is_relocated_hook_path(p)


def test_rejects_relative_path():
    p = Path(f"src/research/{HOOK_MARKER}")
    assert not _is_relocated_hook_path(p)


def test_hook_script_path_resolves_under_src_research():
    path = hook_script_path()
    assert path.parts[-3:] == ("src", "research", HOOK_MARKER)
    assert path.parent.parent.parent == Path(__file__).resolve().parents[2]
