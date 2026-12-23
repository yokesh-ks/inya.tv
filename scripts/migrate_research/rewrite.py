"""Rewrite last30days' intra-package relative imports to absolute src.research imports.

Operates on each file's `ast.ImportFrom` nodes with `level >= 1` and replaces
only those line ranges in the original source, so unrelated code is preserved
byte-for-byte (no whole-file re-serialization via `ast.unparse`).
"""

from __future__ import annotations

import ast

# Names from the most recent rewrite_imports() call that could not be
# resolved through module_map. Left untouched in the rewritten source.
UNRESOLVED: list[str] = []


def _enclosing_package_name(current_module_dotted: str) -> str | None:
    """The single path segment naming the package current_module_dotted lives in.

    Used to qualify lookups for subpackage-relative imports (e.g. a module
    inside `job_boards` doing `from . import detect`, which must resolve via
    the map key `job_boards.detect`, not `detect`).
    """
    parts = current_module_dotted.split(".")
    if len(parts) < 2:
        return None
    return parts[-2]


def _resolve(name: str, enclosing_package: str | None, module_map: dict[str, str]) -> str | None:
    if enclosing_package is not None:
        qualified = f"{enclosing_package}.{name}"
        if qualified in module_map:
            return module_map[qualified]
    return module_map.get(name)


def _alias_str(alias: ast.alias) -> str:
    return alias.name if alias.asname is None else f"{alias.name} as {alias.asname}"


def _rewrite_node(
    node: ast.ImportFrom,
    enclosing_package: str | None,
    module_map: dict[str, str],
    indent: str,
    original_lines: list[str],
) -> list[str]:
    if node.module is None:
        # from . import X[, Y as Z, ...] -- each name is itself a module that
        # may resolve to a different destination domain, so each becomes its
        # own `import <dest> as <bound-name>` line.
        out: list[str] = []
        for alias in node.names:
            dest = _resolve(alias.name, enclosing_package, module_map)
            if dest is None:
                UNRESOLVED.append(alias.name)
                dots = "." * node.level
                suffix = f" as {alias.asname}" if alias.asname else ""
                out.append(f"{indent}from {dots} import {alias.name}{suffix}\n")
                continue
            bound_name = alias.asname or alias.name
            new_node = ast.Import(names=[ast.alias(name=dest, asname=bound_name)])
            out.append(f"{indent}{ast.unparse(new_node)}\n")
        return out

    # from .X import Y[, Z, ...] -- all names come from the same submodule X,
    # so they all move to the same destination and stay on one import line.
    dest = _resolve(node.module, enclosing_package, module_map)
    if dest is None:
        UNRESOLVED.append(node.module)
        return original_lines[node.lineno - 1 : node.end_lineno]

    new_node = ast.ImportFrom(module=dest, names=node.names, level=0)
    return [f"{indent}{ast.unparse(new_node)}\n"]


def rewrite_imports(source: str, current_module_dotted: str, module_map: dict[str, str]) -> str:
    """Rewrite `source`'s relative imports to absolute src.research imports.

    `current_module_dotted` is the file's own NEW dotted module path (e.g.
    "src.research.sources.job_boards.jibe"), used to resolve names that are
    relative to a subpackage the file itself lives in.
    """
    UNRESOLVED.clear()
    tree = ast.parse(source)
    lines = source.splitlines(keepends=True)
    enclosing_package = _enclosing_package_name(current_module_dotted)

    edits: list[tuple[int, int, list[str]]] = []
    for node in ast.walk(tree):
        if not isinstance(node, ast.ImportFrom) or node.level < 1:
            continue
        first_line = lines[node.lineno - 1]
        indent = first_line[: len(first_line) - len(first_line.lstrip())]
        new_lines = _rewrite_node(node, enclosing_package, module_map, indent, lines)
        edits.append((node.lineno - 1, node.end_lineno, new_lines))

    for start, end, new_lines in sorted(edits, key=lambda e: e[0], reverse=True):
        lines[start:end] = new_lines

    return "".join(lines)
