const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  timeout: 30 * 1000,
  expect: { timeout: 5000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  outputDir: 'artifacts',
  use: {
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on',
  }
});
