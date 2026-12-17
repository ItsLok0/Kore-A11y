import { defineConfig, devices } from '@playwright/test';

/**
 * Tests en navigateur réel (Chromium) : scan axe de chaque page de démo.
 * jsdom (Vitest) ne calcule ni les contrastes ni la mise en page : ce scan les couvre.
 *
 * En CI : build de production puis `next start`.
 * En local : `pnpm dev` (plus rapide, et `pnpm build` a besoin de Google Fonts).
 */
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: 0,
  reporter: isCI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Navigateur déjà installé sur la machine (ex. environnement cloud) : PLAYWRIGHT_CHROMIUM_PATH
        launchOptions: process.env.PLAYWRIGHT_CHROMIUM_PATH
          ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
          : {},
      },
    },
  ],
  webServer: {
    command: isCI ? 'pnpm start' : 'pnpm dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !isCI,
    timeout: 120_000,
  },
});
