/// <reference types="vitest/config" />
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  optimizeDeps: {
    entries: ['index.html'],
    include: [
      '@mui/icons-material/AddRounded',
      '@mui/material/Alert',
      '@mui/material/AppBar',
      '@mui/material/Autocomplete',
      '@mui/material/Avatar',
      '@mui/material/AvatarGroup',
      '@mui/material/Backdrop',
      '@mui/material/Badge',
      '@mui/material/Box',
      '@mui/material/Breadcrumbs',
      '@mui/material/Button',
      '@mui/material/Checkbox',
      '@mui/material/Chip',
      '@mui/material/CircularProgress',
      '@mui/material/FormControlLabel',
      '@mui/material/Dialog',
      '@mui/material/DialogActions',
      '@mui/material/DialogContent',
      '@mui/material/DialogTitle',
      '@mui/material/IconButton',
      '@mui/material/LinearProgress',
      '@mui/material/Link',
      '@mui/material/MenuItem',
      '@mui/material/Pagination',
      '@mui/material/Paper',
      '@mui/material/Radio',
      '@mui/material/RadioGroup',
      '@mui/material/Skeleton',
      '@mui/material/Slider',
      '@mui/material/Snackbar',
      '@mui/material/Stack',
      '@mui/material/Step',
      '@mui/material/StepLabel',
      '@mui/material/Stepper',
      '@mui/material/Switch',
      '@mui/material/Tab',
      '@mui/material/Tabs',
      '@mui/material/TextField',
      '@mui/material/Toolbar',
      '@mui/material/Typography',
    ],
  },
  resolve: {
    alias: {
      '@': path.resolve(dirname, 'src'),
    },
  },
  plugins: [react()],
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/**/*.test.js'],
        },
      },
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
          }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
