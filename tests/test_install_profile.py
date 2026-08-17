from __future__ import annotations

import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
INSTALLER = ROOT / "scripts" / "install_profile.py"


def install(target: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [
            sys.executable,
            str(INSTALLER),
            "mui-storybook",
            "--target",
            str(target),
        ],
        check=False,
        capture_output=True,
        text=True,
    )


class InstallProfileTest(unittest.TestCase):
    def test_installs_only_profile_sources_into_an_empty_target(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            target = Path(directory) / "project"

            result = install(target)

            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            self.assertTrue((target / "package.json").is_file())
            self.assertFalse((target / "node_modules").exists())
            self.assertFalse((target / "dist").exists())
            self.assertFalse((target / "storybook-static").exists())

    def test_refuses_a_nonempty_target_without_changing_it(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            target = Path(directory) / "project"
            target.mkdir()
            marker = target / "keep.txt"
            marker.write_text("keep", encoding="utf-8")

            result = install(target)

            self.assertEqual(result.returncode, 2)
            self.assertEqual(marker.read_text(encoding="utf-8"), "keep")
            self.assertFalse((target / "package.json").exists())

    def test_refuses_target_tree_symlinks_without_writing_outside(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            target = root / "project"
            outside = root / "outside"
            target.mkdir()
            outside.mkdir()
            (target / "src").symlink_to(outside, target_is_directory=True)

            result = install(target)

            self.assertEqual(result.returncode, 2)
            self.assertFalse((outside / "main.jsx").exists())
            self.assertFalse((target / "package.json").exists())

    def test_refuses_a_symlink_target(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            outside = root / "outside"
            outside.mkdir()
            target = root / "project"
            target.symlink_to(outside, target_is_directory=True)

            result = install(target)

            self.assertEqual(result.returncode, 2)
            self.assertFalse((outside / "package.json").exists())


if __name__ == "__main__":
    unittest.main()
