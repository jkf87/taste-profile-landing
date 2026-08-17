#!/usr/bin/env python3
from __future__ import annotations

import argparse
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse


TIMEZONE_RE = re.compile(r"(?:Z|[+-]\d{2}:\d{2})$")


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.hrefs: list[str] = []
        self.assets: list[str] = []
        self.times: list[str] = []
        self.image_alts: list[str | None] = []
        self.blank_links: list[tuple[str, set[str]]] = []
        self.tags: set[str] = set()
        self.lang: str | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        self.tags.add(tag)
        if tag == "html":
            self.lang = values.get("lang")
        if tag == "a" and values.get("href"):
            href = values["href"] or ""
            self.hrefs.append(href)
            if values.get("target") == "_blank":
                rel = set((values.get("rel") or "").split())
                self.blank_links.append((href, rel))
        if tag == "img":
            self.image_alts.append(values.get("alt"))
        if tag == "time" and values.get("datetime"):
            self.times.append(values["datetime"] or "")
        if tag in {"img", "script"} and values.get("src"):
            self.assets.append(values["src"] or "")
        if tag == "link" and values.get("href"):
            rel = set((values.get("rel") or "").split())
            if rel & {"stylesheet", "icon", "preload"}:
                self.assets.append(values["href"] or "")


def route_file(root: Path, route: str) -> Path:
    path = urlparse(route).path
    if path == "/":
        return root / "index.html"
    return root / path.lstrip("/") / "index.html"


def local_asset(root: Path, page: Path, value: str) -> Path | None:
    parsed = urlparse(value)
    if parsed.scheme or parsed.netloc or value.startswith(("data:", "#", "mailto:", "tel:")):
        return None
    path = parsed.path
    if not path:
        return None
    if path.startswith("/"):
        return root / path.lstrip("/")
    return (page.parent / path).resolve()


def parse_page(path: Path) -> PageParser:
    parser = PageParser()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Audit reciprocal navigation and static-route integrity for a landing page."
    )
    parser.add_argument("--root", required=True, type=Path)
    parser.add_argument("--new-route", required=True)
    parser.add_argument("--existing-route", action="append", default=[])
    parser.add_argument("--application-url")
    parser.add_argument("--lang", default="ko")
    parser.add_argument("--require-disclosure", action="store_true")
    parser.add_argument("--require-timezones", action="store_true")
    args = parser.parse_args()

    root = args.root.expanduser().resolve()
    routes = [*args.existing_route, args.new_route]
    failures: list[str] = []
    pages: dict[str, tuple[Path, PageParser]] = {}

    for route in routes:
        path = route_file(root, route)
        if not path.is_file():
            failures.append(f"missing route file: {route} -> {path}")
            continue
        page = parse_page(path)
        pages[route] = (path, page)
        if args.new_route not in page.hrefs:
            failures.append(f"{route} does not link to new route {args.new_route}")
        for value in page.assets:
            asset = local_asset(root, path, value)
            if asset is not None and not asset.is_file():
                failures.append(f"{route} references missing asset {value} -> {asset}")

    new_entry = pages.get(args.new_route)
    if new_entry:
        _, page = new_entry
        for route in args.existing_route:
            if route not in page.hrefs:
                failures.append(f"new route {args.new_route} lacks reciprocal link to {route}")
        for tag in ("nav", "main", "h1"):
            if tag not in page.tags:
                failures.append(f"new route {args.new_route} lacks semantic <{tag}>")
        if args.require_disclosure:
            for tag in ("details", "summary"):
                if tag not in page.tags:
                    failures.append(f"new route {args.new_route} lacks semantic <{tag}>")
        if page.lang != args.lang:
            failures.append(
                f"new route language is {page.lang!r}, expected {args.lang!r}"
            )
        for index, alt in enumerate(page.image_alts, start=1):
            if alt is None or not alt.strip():
                failures.append(f"image {index} on {args.new_route} lacks non-empty alt text")
        for href, rel in page.blank_links:
            if "noopener" not in rel:
                failures.append(f"target=_blank link lacks rel=noopener: {href}")
        if args.application_url and args.application_url not in page.hrefs:
            failures.append(f"application URL missing: {args.application_url}")
        if args.require_timezones:
            if not page.times:
                failures.append("no semantic <time datetime> values found")
            for value in page.times:
                if not TIMEZONE_RE.search(value):
                    failures.append(f"datetime lacks explicit timezone: {value}")

    if failures:
        print("STATIC ROUTE AUDIT: FAIL")
        for failure in failures:
            print(f"- {failure}")
        return 1

    print("STATIC ROUTE AUDIT: PASS")
    print(f"- root: {root}")
    print(f"- routes: {', '.join(routes)}")
    print(f"- new route: {args.new_route}")
    if args.application_url:
        print(f"- application URL: {args.application_url}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
