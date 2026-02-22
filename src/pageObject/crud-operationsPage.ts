import { Page, Locator } from '@playwright/test';
import { Employee } from '../models/employee.model.ts';

class CrudOperationsPage {
  readonly page: Page;
  readonly addEmployeeButton: Locator;
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly middleNameField: Locator;
  readonly phoneNumberField: Locator;
  readonly birthDateField: Locator;
  readonly programmingLanguageField: Locator;
  readonly countryField: Locator;
  readonly bankCardField: Locator;
  readonly roleSelector: Locator;
  readonly positionField: Locator;
  readonly salaryField: Locator;
  readonly mentorNameField: Locator;
  readonly englishLevelField: Locator;
  readonly workingHoursPerWeekField: Locator;
  readonly vacationDatesField: Locator;
  readonly githubLinkField: Locator;
  readonly linkedinLinkField: Locator;
  readonly adminNoteField: Locator;
  readonly createEmployeeButton: Locator;
  readonly eyeButton: Locator;
  readonly trashButton: Locator;
  readonly editButton: Locator;
  readonly saveChangesButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addEmployeeButton = page.getByRole('button', { name: 'Add Employee' });
    this.firstNameField = page.locator('input[name="firstName"]');
    this.lastNameField = page.locator('input[name="lastName"]');
    this.middleNameField = page.locator('input[name="middleName"]');
    this.emailField = page.locator('input[name="email"]');
    this.passwordField = page.locator('input[name="password"]');
    this.phoneNumberField = page.locator('input[name="phone"]');
    this.birthDateField = page.locator('#birthDate');
    this.programmingLanguageField = page.locator('input[name="programmingLanguage"]');
    this.countryField = page.locator('input[name="country"]');
    this.bankCardField = page.locator('input[name="bankCard"]');
    this.roleSelector = page.locator('#role');
    this.positionField = page.locator('input[name="position"]');
    this.salaryField = page.locator('input[name="salary"]');
    this.mentorNameField = page.locator('input[name="mentorName"]');
    this.englishLevelField = page.locator('input[name="englishLevel"]');
    this.workingHoursPerWeekField = page.locator('input[name="workingHoursPerWeek"]');
    this.vacationDatesField = page.locator('input[name="vacationDates"]');
    this.githubLinkField = page.locator('input[name="githubLink"]');
    this.linkedinLinkField = page.locator('input[name="linkedinLink"]');
    this.adminNoteField = page.locator('#adminNote');
    this.createEmployeeButton = page.getByRole('button', {name: 'Create Employee'});
    this.eyeButton = page.locator('button [class*="eye"]');
    this.trashButton = page.locator('button [class*="trash"]');
    this.editButton = page.locator('//button[text()="Edit"]');
    this.saveChangesButton = page.locator('button[type="submit"]')
  }

  async clickOnAddEmployeeButton() {
    await this.addEmployeeButton.click();
  }
  async employeeCreation(employee: Employee) {
    await this.firstNameField.fill(employee.firstName);
    await this.lastNameField.fill(employee.lastName);
    await this.middleNameField.fill(employee.middleName);
    await this.emailField.fill(employee.email)
    await this.passwordField.fill(employee.password)
    await this.phoneNumberField.fill(employee.phoneNumber);
    await this.birthDateField.fill(employee.birthDate);
    await this.programmingLanguageField.fill(employee.programmingLanguage);
    await this.countryField.fill(employee.country);
    await this.bankCardField.fill(employee.bankCard);
    await this.roleSelector.selectOption({value:employee.role});
    await this.positionField.fill(employee.position);
    await this.salaryField.fill(employee.salary);
    await this.mentorNameField.fill(employee.mentorName);
    await this.englishLevelField.fill(employee.englishLevel);
    await this.workingHoursPerWeekField.fill(employee.workingHoursPerWeek);
    await this.vacationDatesField.fill(employee.vacationDates);
    await this.githubLinkField.fill(employee.githubLink);
    await this.linkedinLinkField.fill(employee.linkedinLink);
    await this.adminNoteField.fill(employee.adminNote);
  }

  async clickCreateEmployeeButton() {
   await this.createEmployeeButton.click();
  }

  async clickEyeButton() {
   await this.eyeButton.nth(1).click();
  }

  async clickEditButton() {
   await this.editButton.click();
  }

  async clickSaveChangesButton() {
    await this.saveChangesButton.click()
  }

  async clickTrashButton() {
   await this.trashButton.nth(1).click();
  }

 async deleteEmployee() {
  await Promise.all([
    this.page.waitForEvent('dialog').then(dialog => dialog.accept()),
    this.trashButton.nth(1).click({ force: true }),
  ]);
}

}

export { CrudOperationsPage };
