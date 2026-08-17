#!/usr/bin/env python3
from __future__ import annotations

import ast
import json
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
    "references/mui-storybook-profile.md",
    "scripts/audit_static_routes.py",
    "scripts/install_profile.py",
    "docs/usage-comic.png",
    "assets/profiles/mui-storybook-react/package.json",
    "assets/profiles/mui-storybook-react/src/generated/profileStats.json",
    "assets/profiles/mui-storybook-react/src/generated/componentCatalog.json",
    "assets/profiles/mui-storybook-react/src/generated/ruleGraph.json",
}
MARKDOWN_LINK = re.compile(r"\[[^\]]+\]\(([^)]+)\)")
ABSOLUTE_LOCAL = re.compile(r"(?<!https:)(?<!http:)(?:/Users/|/home/|[A-Za-z]:\\\\)")
IGNORED_MARKDOWN_DIRS = {".git", "dist", "node_modules", "storybook-static"}
STDLIB_IMPORTS = {
    "__future__",
    "argparse",
    "ast",
    "html",
    "json",
    "pathlib",
    "re",
    "shutil",
    "sys",
    "tempfile",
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
        if IGNORED_MARKDOWN_DIRS.intersection(path.relative_to(ROOT).parts):
            continue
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


def check_optional_profile(failures: list[str]) -> None:
    stats_path = ROOT / "assets/profiles/mui-storybook-react/src/generated/profileStats.json"
    if not stats_path.is_file():
        return
    stats = json.loads(stats_path.read_text(encoding="utf-8"))
    floors = {"components": 50, "stories": 50, "taxonomyItems": 207}
    for key, minimum in floors.items():
        if stats.get(key, 0) < minimum:
            fail(f"optional profile {key} below {minimum}: {stats.get(key, 0)}", failures)


def main() -> int:
    failures: list[str] = []
    check_files(failures)
    check_markdown(failures)
    check_python(failures)
    check_optional_profile(failures)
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
    print("- optional MUI + Storybook profile: contract satisfied")
    return 0


if __name__ == "__main__":
    sys.exit(main())
