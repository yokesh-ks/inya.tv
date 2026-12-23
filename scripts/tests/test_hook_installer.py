from pathlib import Path

from scripts.hook_installer import HOOK_MARKER, _is_relocated_hook_path


def test_recognizes_hook_script_at_new_location():
    p = Path(f"/some/root/scripts/{HOOK_MARKER}")
    assert _is_relocated_hook_path(p)


def test_rejects_wrong_parent_directory():
    p = Path(f"/some/root/other_dir/{HOOK_MARKER}")
    assert not _is_relocated_hook_path(p)


def test_rejects_relative_path():
    p = Path(f"scripts/{HOOK_MARKER}")
    assert not _is_relocated_hook_path(p)
