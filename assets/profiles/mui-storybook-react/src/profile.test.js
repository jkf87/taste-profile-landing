import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

import componentCatalog from './generated/componentCatalog.json';
import profileStats from './generated/profileStats.json';
import ruleGraph from './generated/ruleGraph.json';

const root = path.dirname(fileURLToPath(new URL('../package.json', import.meta.url)));

describe('MUI Storybook profile contract', () => {
  it('ships at least 50 reusable components', () => {
    expect(componentCatalog.components.length).toBeGreaterThanOrEqual(50);
  });

  it('ships directly implemented, distinct component sources', async () => {
    const sources = await Promise.all(componentCatalog.components.map(async ({ name, path: sourcePath }) => ({
      name,
      source: await readFile(path.join(root, sourcePath), 'utf8'),
    })));

    expect(sources.every(({ name, source }) => source.includes(`export function ${name}`))).toBe(true);
    expect(sources.some(({ source }) => source.includes('createProfileComponent'))).toBe(false);
    expect(new Set(sources.map(({ source }) => source)).size).toBe(sources.length);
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
});
