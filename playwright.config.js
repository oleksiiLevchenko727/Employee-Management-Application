
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.ts',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  projects: [
  {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      use: {
        baseURL: 'http://localhost:5173/login',
      }
    },

    {
      name: 'e2e-ui',
      testMatch: /.*\.ui\.spec\.ts/,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        trace: 'on-first-retry',
        baseURL: 'http://localhost:5173/login',
        viewport: { width: 1600, height: 900 },
        storageState: 'storage/auth.json',
      },
    },

    {
      name: 'api',
      testMatch: /.*\.api\.spec\.ts/,
      use: {
        baseURL: 'http://localhost:3000',
      }
    }
  ],
});

