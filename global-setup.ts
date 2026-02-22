import { chromium } from '@playwright/test';

export default async function globalSetup() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('http://localhost:5173/login');
  await page.fill('input[type="email"]', process.env.USER_EMAIL!);
  await page.fill('input[type="password"]', process.env.USER_PASSWORD!);
  await page.click('button[type=submit]', {force: true});

  await page.context().storageState({
    path: 'storage/auth.json',
  });

  await browser.close();
}