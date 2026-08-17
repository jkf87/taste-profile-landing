const GROUPS = [
  ['Purpose', [
    'acquisition', 'activation', 'retention', 'conversion', 'education', 'comparison',
    'discovery', 'orientation', 'onboarding', 'checkout', 'account-management',
    'content-consumption', 'data-entry', 'decision-support', 'error-recovery',
    'feedback-collection', 'identity', 'navigation', 'search', 'sharing', 'status',
    'task-completion', 'trust-building',
  ]],
  ['Composition', [
    'app-shell', 'article', 'banner', 'card-grid', 'collection', 'dashboard', 'detail-view',
    'dialog', 'drawer', 'feed', 'filter-panel', 'form', 'gallery', 'hero', 'list-detail',
    'modal-flow', 'pricing-table', 'settings-panel', 'sidebar', 'stepper', 'table-view',
    'timeline', 'workspace',
  ]],
  ['Hierarchy', [
    'primary-action', 'secondary-action', 'tertiary-action', 'page-title', 'section-title',
    'supporting-copy', 'eyebrow', 'caption', 'metadata', 'breadcrumb', 'group-label',
    'selected-state', 'disabled-state', 'empty-state', 'loading-state', 'error-state',
    'success-state', 'warning-state', 'focus-order', 'reading-order', 'visual-anchor',
    'content-density', 'progressive-disclosure',
  ]],
  ['Typography', [
    'display-face', 'text-face', 'monospace-face', 'type-scale', 'font-weight',
    'line-height', 'letter-spacing', 'measure', 'alignment', 'case', 'numeric-style',
    'tabular-numbers', 'truncate', 'wrap', 'hyphenation', 'emphasis', 'link-style',
    'code-style', 'quote-style', 'list-style', 'locale-fallback', 'fluid-type',
    'readability',
  ]],
  ['Color', [
    'brand-primary', 'brand-secondary', 'accent', 'surface', 'surface-raised',
    'surface-sunken', 'text-primary', 'text-secondary', 'border', 'divider', 'focus-ring',
    'information', 'positive', 'caution', 'critical', 'interactive-rest',
    'interactive-hover', 'interactive-active', 'interactive-disabled', 'data-sequential',
    'data-diverging', 'dark-scheme', 'high-contrast',
  ]],
  ['Imagery', [
    'product-photo', 'editorial-photo', 'portrait', 'environment', 'illustration', 'icon',
    'diagram', 'chart', 'map', 'screenshot', 'thumbnail', 'avatar', 'logo', 'pattern',
    'texture', 'gradient', 'mask', 'crop', 'aspect-ratio', 'focal-point', 'alt-text',
    'placeholder', 'responsive-source',
  ]],
  ['Interaction', [
    'click', 'tap', 'double-click', 'long-press', 'drag', 'drop', 'swipe', 'pinch',
    'scroll', 'hover', 'focus', 'keyboard-shortcut', 'typeahead', 'selection',
    'multi-select', 'inline-edit', 'undo', 'redo', 'copy', 'share', 'upload', 'download',
    'confirmation',
  ]],
  ['Motion', [
    'enter', 'exit', 'expand', 'collapse', 'crossfade', 'slide', 'scale', 'rotate',
    'reorder', 'shared-element', 'scroll-linked', 'progress', 'skeleton', 'spinner',
    'pulse', 'attention', 'duration', 'easing', 'delay', 'stagger', 'interruption',
    'reduced-motion', 'performance-budget',
  ]],
  ['Accessibility', [
    'semantic-landmark', 'heading-outline', 'accessible-name', 'accessible-description',
    'keyboard-path', 'focus-visible', 'focus-return', 'skip-link', 'live-region',
    'error-association', 'field-instruction', 'touch-target', 'text-contrast',
    'non-text-contrast', 'zoom-reflow', 'screen-reader-order', 'language', 'captions',
    'transcript', 'motion-control', 'timeout-control', 'input-purpose', 'status-message',
  ]],
];

export const UI_TAXONOMY = GROUPS.map(([name, terms], groupIndex) => ({
  id: `group-${groupIndex + 1}`,
  name,
  items: terms.map((term, itemIndex) => ({
    id: `${groupIndex + 1}.${itemIndex + 1}`,
    term,
    label: term.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' '),
  })),
}));

export const UI_TAXONOMY_STATS = {
  groups: UI_TAXONOMY.length,
  items: UI_TAXONOMY.reduce((total, group) => total + group.items.length, 0),
};
