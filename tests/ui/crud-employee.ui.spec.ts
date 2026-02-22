import { test, expect } from '@playwright/test';
import { CrudOperationsPage } from '../../src/pageObject/crud-operationsPage';
import { Employee } from '../../src/models/employee.model';

test.describe('Employee CRUD (authenticated)', () => {
  test('Create/Read employee', async ({ page }) => {
    const crudOperations = new CrudOperationsPage(page);
    const uniqueEmail = `john.doe.${Date.now()}@test.com`;

    const employee: Employee = {
      firstName: 'John',
      lastName: 'Doe',
      middleName: 'Willson',
      email: uniqueEmail,
      password: 'password123',
      phoneNumber: '1234567890',
      birthDate: '1990-01-01',
      programmingLanguage: 'JavaScript',
      country: 'USA',
      bankCard: '1234567890123456',
      role: 'employee',
      position: 'AQA Junior',
      salary: '600',
      mentorName: 'Jane Smith',
      englishLevel: 'B2',
      workingHoursPerWeek: '40',
      vacationDates: '2023-07-01 to 2023-07-15',
      githubLink: 'https://github.com/johndoe',
      linkedinLink: 'https://linkedin.com/in/johndoe',
      adminNote: 'New employee',
    };

    await page.goto('/employees');
    await crudOperations.clickOnAddEmployeeButton();
    await crudOperations.employeeCreation(employee);
    await crudOperations.clickCreateEmployeeButton();

    const card = page.locator('div [class="grid gap-4"]');
    await expect(card).toContainText('John Doe');
    await expect(card).toContainText(uniqueEmail);
    await expect(card).toBeVisible();
    await crudOperations.deleteEmployee();
    await expect(card).not.toContainText('John Doe');
  });
 
});
