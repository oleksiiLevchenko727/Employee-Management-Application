import { test, expect} from '@playwright/test';
import { AccountCreationPage } from '../../src/pageObject/account-creationPage';
import { EmployeeCreationDTO } from '../../src/models/employee.model';

test.describe('Employee account creation validations', () => {
    test('Should create an account with valid credentials', async ({page}) => {
     const accountCreationPage = new AccountCreationPage(page);
     const uniqueEmail = `john.doe.${Date.now()}@test.com`;
     const employee : EmployeeCreationDTO = {
      firstName: 'Alex',
      lastName: 'Brown',
      middleName: 'Joe',
      email: uniqueEmail,
      password: 'password123',
      phoneNumber: '1234567890',
      birthDate: '1990-01-01',
      programmingLanguage: 'JavaScript',
      role: 'employee'
    };
    await page.goto('http://localhost:5173/login');
    await accountCreationPage.clickOnCreateAccountLink();
    await accountCreationPage.createAccount(employee);
    await accountCreationPage.clickOnSubmitButton();
    await expect(page).toHaveURL('/employees');
    
    const h3List = page.locator('h3');
    const count = await h3List.count();

    for (let i = 0; i < count; i++) {
    const item = h3List.nth(i);
    const text = await item.textContent();

    if (text?.trim() === 'Alex Brown') {
    await item.click();
    break; 
  }
}
    });
});
