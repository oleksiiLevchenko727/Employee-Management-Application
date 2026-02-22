import { test as setup, expect } from '@playwright/test';

setup('authenticate', async ({ page }) => {
  await page.goto('/login');

  await page.fill('input[type="email"]', process.env.USER_EMAIL!);
  await page.fill('input[type="password"]', process.env.USER_PASSWORD!);
  await page.click('button[type=submit]');

  await expect(page).toHaveURL('/employees');

  await page.context().storageState({
    path: 'storage/auth.json',
  });
});