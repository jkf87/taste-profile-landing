#!/usr/bin/env python3
from __future__ import annotations

import argparse
import shutil
import sys
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PROFILES = {
    "mui-storybook": ROOT / "assets" / "profiles" / "mui-storybook-react",
}
IGNORED_PARTS = {"__pycache__", "dist", "node_modules", "storybook-static"}


def source_files(root: Path) -> list[Path]:
    return sorted(
        path
        for path in root.rglob("*")
        if path.is_file()
        and not IGNORED_PARTS.intersection(path.relative_to(root).parts)
    )


def refuse(message: str) -> int:
    print("PROFILE INSTALL: REFUSED")
    print(f"- {message}")
    print("Choose a new or empty target directory.")
    return 2


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Install an optional Taste Profile Landing project profile."
    )
    parser.add_argument("profile", choices=sorted(PROFILES))
    parser.add_argument("--target", required=True, type=Path)
    args = parser.parse_args()

    source = PROFILES[args.profile]
    requested_target = args.target.expanduser().absolute()
    if requested_target.is_symlink():
        return refuse("target must not be a symbolic link")

    target = requested_target.resolve()
    files = source_files(source)
    target.parent.mkdir(parents=True, exist_ok=True)

    if target.exists():
        if not target.is_dir():
            return refuse("target exists and is not a directory")
        if next(target.iterdir(), None) is not None:
            return refuse("target directory is not empty")

    staging = Path(
        tempfile.mkdtemp(prefix=f".{target.name}.install-", dir=target.parent)
    )
    try:
        for path in files:
            destination = staging / path.relative_to(source)
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, destination)

        if target.exists():
            target.rmdir()
        staging.replace(target)
    except OSError as error:
        shutil.rmtree(staging, ignore_errors=True)
        print("PROFILE INSTALL: ERROR")
        print(f"- {error}")
        return 1

    print("PROFILE INSTALL: PASS")
    print(f"- profile: {args.profile}")
    print(f"- target: {target}")
    print(f"- files: {len(files)}")
    print("Next: pnpm install && pnpm run sync && pnpm check")
    return 0


if __name__ == "__main__":
    sys.exit(main())
