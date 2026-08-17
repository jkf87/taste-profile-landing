import { execFile as execFileCallback } from 'node:child_process';
import { access, copyFile, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

import { describe, expect, it } from 'vitest';

import componentCatalog from './generated/componentCatalog.json';
import profileStats from './generated/profileStats.json';
import ruleGraph from './generated/ruleGraph.json';

const root = path.dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const execFile = promisify(execFileCallback);

async function generatorFixture() {
  const fixture = await mkdtemp(path.join(os.tmpdir(), 'taste-profile-generator-'));
  await mkdir(path.join(fixture, 'scripts'));
  await mkdir(path.join(fixture, 'src', 'components', 'action'), { recursive: true });
  await copyFile(
    path.join(root, 'scripts', 'generate-components.mjs'),
    path.join(fixture, 'scripts', 'generate-components.mjs'),
  );
  await copyFile(
    path.join(root, 'scripts', 'generated-paths.mjs'),
    path.join(fixture, 'scripts', 'generated-paths.mjs'),
  );
  return fixture;
}

async function syncFixture() {
  const fixture = await mkdtemp(path.join(os.tmpdir(), 'taste-profile-sync-'));
  await mkdir(path.join(fixture, 'scripts'));
  await mkdir(path.join(fixture, 'src', 'data'), { recursive: true });
  await copyFile(
    path.join(root, 'scripts', 'sync-catalog.mjs'),
    path.join(fixture, 'scripts', 'sync-catalog.mjs'),
  );
  await copyFile(
    path.join(root, 'scripts', 'generated-paths.mjs'),
    path.join(fixture, 'scripts', 'generated-paths.mjs'),
  );
  await copyFile(
    path.join(root, 'src', 'data', 'uiTaxonomy.js'),
    path.join(fixture, 'src', 'data', 'uiTaxonomy.js'),
  );
  return fixture;
}

describe('MUI Storybook profile contract', () => {
  it('ships at least 50 reusable components', () => {
    expect(componentCatalog.components.length).toBeGreaterThanOrEqual(50);
  });

  it('pairs every published component with a colocated story', () => {
    expect(componentCatalog.components.every(({ story }) => Boolean(story))).toBe(true);
    expect(new Set(componentCatalog.components.map(({ path: sourcePath }) => sourcePath)).size).toBe(
      componentCatalog.components.length,
    );
  });

  it('ships the requested taxonomy floor', () => {
    expect(profileStats.taxonomyItems).toBeGreaterThanOrEqual(207);
  });

  it('keeps the three workflow nodes synchronized', () => {
    expect(ruleGraph.workflows.map(({ id }) => id).sort()).toEqual([
      'component-work',
      'convert-external',
      'stable-layout',
    ]);
  });

  it('keeps generated statistics synchronized with catalogs', () => {
    expect(profileStats).toEqual({
      components: componentCatalog.components.length,
      stories: componentCatalog.stories.length,
      taxonomyItems: 207,
      workflows: ruleGraph.workflows.length,
      rules: ruleGraph.rules.length,
    });
  });

  it('keeps workflow source references resolvable', async () => {
    const workflowSources = await Promise.all(ruleGraph.workflows.map(({ path: workflowPath }) => (
      readFile(path.join(root, workflowPath), 'utf8')
    )));
    const references = workflowSources.flatMap((source) => (
      [...source.matchAll(/`(src\/[^`]+)`/g)].map((match) => match[1])
    ));

    await expect(Promise.all(references.map((sourcePath) => access(path.join(root, sourcePath))))).resolves.toBeDefined();
  });

  it('preserves custom component files while regenerating the catalog', async () => {
    const fixture = await generatorFixture();
    const custom = path.join(fixture, 'src', 'components', 'action', 'CustomAction.jsx');
    await writeFile(custom, 'export function CustomAction() { return null; }\n');

    try {
      await execFile(process.execPath, [path.join(fixture, 'scripts', 'generate-components.mjs')]);
      await expect(readFile(custom, 'utf8')).resolves.toContain('CustomAction');
      const manifest = JSON.parse(await readFile(
        path.join(fixture, 'src', 'generated', 'componentManifest.json'),
        'utf8',
      ));
      expect(manifest.components).toHaveLength(52);
    } finally {
      await rm(fixture, { recursive: true, force: true });
    }
  });

  it('rejects generated component directories that traverse a symlink', async () => {
    const fixture = await generatorFixture();
    const outside = await mkdtemp(path.join(os.tmpdir(), 'taste-profile-outside-'));
    const sentinel = path.join(outside, 'OutsideOnly.jsx');
    await writeFile(sentinel, 'keep me\n');
    await rm(path.join(fixture, 'src', 'components'), { recursive: true });
    await symlink(outside, path.join(fixture, 'src', 'components'));

    try {
      await expect(execFile(
        process.execPath,
        [path.join(fixture, 'scripts', 'generate-components.mjs')],
      )).rejects.toThrow(/Refusing unsafe generated directory/);
      await expect(readFile(sentinel, 'utf8')).resolves.toBe('keep me\n');
    } finally {
      await rm(fixture, { recursive: true, force: true });
      await rm(outside, { recursive: true, force: true });
    }
  });

  it('rejects synchronized outputs that traverse the generated directory symlink', async () => {
    const fixture = await syncFixture();
    const outside = await mkdtemp(path.join(os.tmpdir(), 'taste-profile-sync-outside-'));
    const sentinel = path.join(outside, 'OutsideOnly.txt');
    await writeFile(sentinel, 'keep me\n');
    await writeFile(
      path.join(outside, 'componentManifest.json'),
      `${JSON.stringify({ components: [] })}\n`,
    );
    await symlink(outside, path.join(fixture, 'src', 'generated'));

    try {
      await expect(execFile(
        process.execPath,
        [path.join(fixture, 'scripts', 'sync-catalog.mjs')],
      )).rejects.toThrow(/Refusing unsafe generated directory/);
      await expect(readFile(sentinel, 'utf8')).resolves.toBe('keep me\n');
      await expect(access(path.join(outside, 'componentCatalog.json'))).rejects.toThrow();
    } finally {
      await rm(fixture, { recursive: true, force: true });
      await rm(outside, { recursive: true, force: true });
    }
  });
});
