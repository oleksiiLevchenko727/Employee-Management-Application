import { test, expect } from '@playwright/test';
import { LogInAndLogOutPage } from '../../src/pageObject/logInLogOutPage';

test.describe('Employee management CRM - Login Tests', () => {

  test.beforeEach(async ({ page }) => {
    const response = await page.goto('/login');
    expect(response?.ok()).toBeTruthy();
  });

  test('Should successfully Log In with valid credentials and Log Out', async ({ page }) => {
    const logInForm = new LogInAndLogOutPage(page);
    await logInForm.logInToApplication('admin1@example.com', 'adminpassword');
    await expect(page).toHaveURL('/employees');
    await expect(logInForm.pageTitle).toHaveText('Employees')
    await logInForm.clickOnLogOutButton()
  });

  test('Should try to Log In with empty email', async ({ page }) => {
    const logInForm = new LogInAndLogOutPage(page);
    await logInForm.logInToApplication('', 'adminpassword');
    await expect(page).toHaveURL('/login');
    await logInForm.clickOnLogOutButton()
    await expect(page).toHaveURL('/login');
  });

  test('Should try to Log In with invalid email', async ({ page }) => {
    const logInForm = new LogInAndLogOutPage(page);
    await logInForm.logInToApplication('admin$example.com', 'adminpassword');
    await expect(page).toHaveURL('/login');
    await logInForm.clickOnLogOutButton()
    await expect(page).toHaveURL('/login');
  });

  test('Should try to Log In with space before and after email', async ({ page }) => {
    const logInForm = new LogInAndLogOutPage(page);
    await logInForm.logInToApplication(' admin@example.com ', 'adminpassword');
    await expect(page).toHaveURL('/login');
    await logInForm.clickOnLogOutButton()
    await expect(page).toHaveURL('/login');
  });

   test('Should try to Log In with empty password', async ({ page }) => {
    const logInForm = new LogInAndLogOutPage(page);
    await logInForm.logInToApplication('admin@example.com', '');
    await expect(page).toHaveURL('/login');
    await logInForm.clickOnLogOutButton()
    await expect(page).toHaveURL('/login');
  });

  test('Should try to Log In with invalid password', async ({ page }) => {
    const logInForm = new LogInAndLogOutPage(page);
    await logInForm.logInToApplication('admin@example.com', '2324234324234');
    await expect(page).toHaveURL('/login');
    await logInForm.clickOnLogOutButton()
    await expect(page).toHaveURL('/login');
  });

  test('Should try to Log In with space before and after password', async ({ page }) => {
    const logInForm = new LogInAndLogOutPage(page);
    await logInForm.logInToApplication('admin@example.com', ' adminpassword ');
    await expect(page).toHaveURL('/login');
    await logInForm.clickOnLogOutButton()
    await expect(page).toHaveURL('/login');
  });

});
