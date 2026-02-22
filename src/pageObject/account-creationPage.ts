import {Page, Locator} from '@playwright/test';
import { EmployeeCreationDTO } from '../models/employee.model';

 class AccountCreationPage {

    readonly page: Page;
    readonly createAccountLink: Locator;
    readonly firstNameField: Locator;
    readonly lastNameField: Locator;
    readonly middleNameField: Locator;
    readonly emailField: Locator;
    readonly passwordField: Locator;
    readonly phoneNumberField: Locator;
    readonly birthDateField: Locator;
    readonly programmingLanguageField: Locator;
    readonly roleField: Locator;
    readonly submitButton: Locator;
    readonly title: Locator;

    constructor(page: Page) {
        this.page = page;
        this.createAccountLink = page.locator('a[href="/register"]');
        this.firstNameField = page.locator('#firstName');
        this.lastNameField = page.locator('#lastName');
        this.middleNameField = page.locator('#middleName');
        this.emailField = page.locator('#email');
        this.passwordField = page.locator('#password');
        this.phoneNumberField = page.locator('#phone');
        this.birthDateField = page.locator('#birthDate');
        this.programmingLanguageField = page.locator('#programmingLanguage');
        this.roleField = page.locator('#role');
        this.submitButton = page.locator('button[type="submit"]');
        this.title = page.locator('h3');
    }

    async clickOnCreateAccountLink() {
        await this.createAccountLink.click();
    }
    
    async createAccount(employee: EmployeeCreationDTO){
        await this.firstNameField.fill(employee.firstName);
        await this.lastNameField.fill(employee.lastName);
        await this.middleNameField.fill(employee.middleName);
        await this.emailField.fill(employee.email);
        await this.passwordField.fill(employee.password);
        await this.phoneNumberField.fill(employee.phoneNumber);
        await this.birthDateField.fill(employee.birthDate);
        await this.programmingLanguageField.fill(employee.programmingLanguage); 
        await this.roleField.selectOption({value:employee.role});    
    }

     async clickOnSubmitButton() {
        await this.submitButton.click();
    }

}
export {AccountCreationPage};