from src.research.storage.render import _skill_version


def test_skill_version_resolves_a_real_version_not_unknown():
    assert _skill_version() != "?"


def test_skill_version_looks_like_semver():
    version = _skill_version()
    parts = version.split(".")
    assert len(parts) == 3
    assert all(part.isdigit() for part in parts)
