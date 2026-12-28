import { defineConfig, devices } from '@playwright/test'

const PORT = 4100

// Runs the built website with a fresh MongoDB and the sample data: npm run test:e2e
export default defineConfig({
  testDir: 'tests/e2e',
  workers: 1, // all tests share one database
  timeout: 120_000,
  expect: { timeout: 15_000 },
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: `http://localhost:${PORT}`, trace: 'on-first-retry' },
  projects: [
    { name: 'login', testMatch: 'login.setup.js' },
    { name: 'laptop', dependencies: ['login'], use: devices['Desktop Chrome'] },
    {
      name: 'phone',
      testMatch: 'accessibility.spec.js',
      dependencies: ['login'],
      use: devices['Pixel 7'],
    },
  ],
  webServer: {
    command: 'node tests/e2e/serve.js',
    env: { PORT: String(PORT), APP_URL: `http://localhost:${PORT}` },
    url: `http://localhost:${PORT}/api/health`,
    timeout: 180_000, // the first run downloads MongoDB
  },
})
