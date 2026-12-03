import { defineConfig } from '@playwright/test';
import config from './playwright.config';

export default defineConfig({
  ...config,
  testDir: './visual',
  outputDir: './test-results-visual',
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report-visual' }]],
  updateSnapshots: 'none',
  use: {
    ...config.use,
    viewport: { width: 1280, height: 720 },
  },
});
