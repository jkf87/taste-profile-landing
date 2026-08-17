import { lstat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

export function createGeneratedPathGuard(root) {
  async function statOrNull(target) {
    try {
      return await lstat(target);
    } catch (error) {
      if (error.code === 'ENOENT') return null;
      throw error;
    }
  }

  async function ensureDirectory(directory) {
    const relative = path.relative(root, directory);
    if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) {
      throw new Error(`Refusing directory outside the profile root: ${directory}`);
    }

    let current = root;
    for (const segment of relative.split(path.sep)) {
      current = path.join(current, segment);
      const stat = await statOrNull(current);
      if (!stat) {
        await mkdir(current);
      } else if (!stat.isDirectory() || stat.isSymbolicLink()) {
        throw new Error(`Refusing unsafe generated directory: ${current}`);
      }
    }
  }

  async function assertFile(file, { allowMissing = false } = {}) {
    await ensureDirectory(path.dirname(file));
    const stat = await statOrNull(file);
    if (!stat && allowMissing) return;
    if (!stat || !stat.isFile() || stat.isSymbolicLink()) {
      throw new Error(`Refusing unsafe generated file: ${file}`);
    }
  }

  async function write(file, contents) {
    await assertFile(file, { allowMissing: true });
    await writeFile(file, contents);
  }

  return { assertFile, ensureDirectory, write };
}
