#!/usr/bin/env python3
from __future__ import annotations

import ast
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
REQUIRED = {
    "SKILL.md",
    "agents/openai.yaml",
    "assets/PRODUCT.template.md",
    "assets/DESIGN.template.md",
    "assets/TASTE.template.md",
    "references/core-workflow.md",
    "references/portability.md",
    "references/taste-profile.md",
    "references/acceptance.md",
    "references/impeccable-live.md",
    "scripts/audit_static_routes.py",
    "docs/usage-comic.png",
}
MARKDOWN_LINK = re.compile(r"\[[^\]]+\]\(([^)]+)\)")
ABSOLUTE_LOCAL = re.compile(r"(?<!https:)(?<!http:)(?:/Users/|/home/|[A-Za-z]:\\\\)")
STDLIB_IMPORTS = {
    "__future__",
    "argparse",
    "ast",
    "html",
    "pathlib",
    "re",
    "sys",
    "urllib",
}


def fail(message: str, failures: list[str]) -> None:
    failures.append(message)


def check_files(failures: list[str]) -> None:
    for relative in sorted(REQUIRED):
        if not (ROOT / relative).is_file():
            fail(f"missing required file: {relative}", failures)


def check_markdown(failures: list[str]) -> None:
    for path in sorted(ROOT.rglob("*.md")):
        text = path.read_text(encoding="utf-8")
        if ABSOLUTE_LOCAL.search(text):
            fail(f"absolute local path found: {path.relative_to(ROOT)}", failures)
        for target in MARKDOWN_LINK.findall(text):
            if target.startswith(("http://", "https://", "#", "mailto:")):
                continue
            clean = target.split("#", 1)[0]
            if clean and not (path.parent / clean).resolve().is_file():
                fail(
                    f"broken local link: {path.relative_to(ROOT)} -> {target}", failures
                )


def check_python(failures: list[str]) -> None:
    for path in sorted((ROOT / "scripts").glob("*.py")):
        tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
        imports: set[str] = set()
        for node in ast.walk(tree):
            if isinstance(node, ast.Import):
                imports.update(alias.name.split(".", 1)[0] for alias in node.names)
            elif isinstance(node, ast.ImportFrom) and node.module:
                imports.add(node.module.split(".", 1)[0])
        external = sorted(imports - STDLIB_IMPORTS)
        if external:
            fail(
                f"non-standard Python import in {path.relative_to(ROOT)}: "
                + ", ".join(external),
                failures,
            )


def main() -> int:
    failures: list[str] = []
    check_files(failures)
    check_markdown(failures)
    check_python(failures)
    if failures:
        print("SKILL DOCTOR: FAIL")
        for message in failures:
            print(f"- {message}")
        return 1
    print("SKILL DOCTOR: PASS")
    print(f"- root: {ROOT}")
    print(f"- required files: {len(REQUIRED)}")
    print("- local links: resolved")
    print("- bundled Python: standard library only")
    return 0


if __name__ == "__main__":
    sys.exit(main())
