import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { UI_TAXONOMY_STATS } from '../src/data/uiTaxonomy.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(await readFile(path.join(root, 'src/generated/componentCatalog.json'), 'utf8'));
const graph = JSON.parse(await readFile(path.join(root, 'src/generated/ruleGraph.json'), 'utf8'));
const accessibilityGate = path.join(
  root,
  'src/stories/accessibility/AccessibilityGate.stories.jsx',
);

const taxonomyItems = UI_TAXONOMY_STATS.items;
const workflowSources = await Promise.all(graph.workflows.map(async ({ path: workflowPath }) => (
  readFile(path.join(root, workflowPath), 'utf8')
)));
const referencedSourcePaths = workflowSources.flatMap((source) => (
  [...source.matchAll(/`(src\/[^`]+)`/g)].map((match) => match[1])
));
const missingWorkflowReferences = referencedSourcePaths.filter((sourcePath) => (
  !existsSync(path.join(root, sourcePath))
));
const missingCatalogPaths = catalog.components
  .flatMap(({ path: sourcePath, story }) => [sourcePath, story])
  .filter((sourcePath) => !existsSync(path.join(root, sourcePath)));

const checks = [
  [catalog.components.length >= 50, `components ${catalog.components.length} >= 50`],
  [catalog.stories.length >= 50, `stories ${catalog.stories.length} >= 50`],
  [taxonomyItems >= 207, `taxonomy items ${taxonomyItems} >= 207`],
  [graph.workflows.length === 3, `workflows ${graph.workflows.length} === 3`],
  [graph.rules.length >= 3, `rules ${graph.rules.length} >= 3`],
  [existsSync(accessibilityGate), 'blocking accessibility gate exists'],
  [
    missingCatalogPaths.length === 0,
    missingCatalogPaths.length === 0
      ? 'component manifest paths resolve'
      : `missing component manifest paths: ${missingCatalogPaths.join(', ')}`,
  ],
  [
    missingWorkflowReferences.length === 0,
    missingWorkflowReferences.length === 0
      ? 'workflow source references resolve'
      : `missing workflow references: ${missingWorkflowReferences.join(', ')}`,
  ],
];

for (const [passed, label] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'} ${label}`);
}

if (checks.some(([passed]) => !passed)) process.exit(1);
