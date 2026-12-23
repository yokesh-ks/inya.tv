from scripts.migrate_research import rewrite
from scripts.migrate_research.rewrite import rewrite_imports

MAP = {
    "relevance": "src.research.synthesis.relevance",
    "http": "src.research.net.http",
    "log": "src.research.utils.log",
    "jobs": "src.research.sources.jobs",
    "job_boards.detect": "src.research.sources.job_boards.detect",
    "job_boards.jibe": "src.research.sources.job_boards.jibe",
    "library": "src.research.storage.library",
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


def test_multiline_parenthesized_single_module_import_stays_one_line():
    # real pattern from render.py: from .library import (A, B, C,\n)
    src = (
        "from .library import (\n"
        "    PRIVATE_CORPUS_END,\n"
        "    PRIVATE_CORPUS_START,\n"
        ")\n"
    )
    out = rewrite_imports(src, "src.research.storage.render", MAP)
    assert out == "from src.research.storage.library import PRIVATE_CORPUS_END, PRIVATE_CORPUS_START\n"


def test_aliased_submodule_import():
    # real pattern from dripstack.py / env.py: from . import log as _enginelog
    src = "from . import log as _enginelog\n"
    out = rewrite_imports(src, "src.research.sources.dripstack", MAP)
    assert out == "import src.research.utils.log as _enginelog\n"


def test_nested_subpackage_sibling_import_via_single_dot():
    # real pattern from job_boards/jibe.py: from . import detect
    src = "from . import detect\n"
    out = rewrite_imports(src, "src.research.sources.job_boards.jibe", MAP)
    assert out == "import src.research.sources.job_boards.detect as detect\n"


def test_nested_subpackage_import_from_submodule_via_single_dot():
    # real pattern from job_boards/jibe.py: from .detect import PROVIDER_JIBE
    src = "from .detect import PROVIDER_JIBE\n"
    out = rewrite_imports(src, "src.research.sources.job_boards.jibe", MAP)
    assert out == "from src.research.sources.job_boards.detect import PROVIDER_JIBE\n"


def test_nested_subpackage_import_from_parent_package_via_double_dot():
    # real pattern from job_boards/jibe.py: from .. import http, jobs
    src = "from .. import http, jobs\n"
    out = rewrite_imports(src, "src.research.sources.job_boards.jibe", MAP)
    assert "import src.research.net.http as http\n" in out
    assert "import src.research.sources.jobs as jobs\n" in out


def test_indented_import_inside_function_preserves_indentation():
    # real pattern from dripstack.py: from . import log as _enginelog inside a function body
    src = (
        "def f():\n"
        "    if True:\n"
        "        from . import log as _enginelog\n"
        "        return _enginelog\n"
    )
    out = rewrite_imports(src, "src.research.sources.dripstack", MAP)
    assert "        import src.research.utils.log as _enginelog\n" in out
    assert out.count("\n") == 4


def test_unresolved_name_left_untouched_and_recorded():
    src = "from .totally_unmapped import thing\n"
    out = rewrite_imports(src, "src.research.sources.reddit_search", MAP)
    assert out == "from .totally_unmapped import thing\n"
    assert "totally_unmapped" in rewrite.UNRESOLVED


def test_non_relative_import_left_untouched():
    src = "import os\nfrom collections import Counter\n"
    out = rewrite_imports(src, "src.research.sources.reddit_search", MAP)
    assert out == src


def test_unrelated_code_around_import_preserved_byte_for_byte():
    src = (
        "x = 1  # keep this odd   spacing\n"
        "from .relevance import token_overlap_relevance\n"
        "y = 2\n"
    )
    out = rewrite_imports(src, "src.research.sources.reddit_search", MAP)
    assert out == (
        "x = 1  # keep this odd   spacing\n"
        "from src.research.synthesis.relevance import token_overlap_relevance\n"
        "y = 2\n"
    )
