import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'server',
          include: ['tests/server/**/*.test.js'],
          globalSetup: 'tests/server/start-mongo.js',
          setupFiles: 'tests/server/setup.js',
          testTimeout: 20_000,
          hookTimeout: 30_000,
        },
      },
      {
        plugins: [react()],
        test: {
          name: 'web',
          include: ['tests/web/**/*.test.{js,jsx}'],
          environment: 'jsdom',
          setupFiles: 'tests/web/setup.js',
        },
      },
    ],
    coverage: {
      include: ['server/**/*.js', 'src/**/*.{js,jsx}'],
      exclude: [
        'server/index.js',
        'server/scripts/run-seed.js',
        'server/scripts/try.js',
        'server/scripts/role.js',
        'src/main.jsx',
      ],
      reporter: ['text', 'html', 'json-summary'],
      thresholds: { statements: 80, branches: 70, functions: 80, lines: 80 },
    },
  },
})
