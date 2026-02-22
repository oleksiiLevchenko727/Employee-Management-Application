import { Page, Locator } from "@playwright/test"

class LogInAndLogOutPage {

    readonly page: Page;
    readonly emailFiedl: Locator;
    readonly passwordFiedl: Locator;
    readonly submitButton: Locator;
    readonly pageTitle: Locator; 
    readonly logOutButton: Locator;

    constructor(page:Page){
    this.page = page;
    this.emailFiedl = page.locator('input[type="email"]')
    this.passwordFiedl = page.locator('input[type="password"]')
    this.submitButton = page.locator('button[type="submit"]')
    this.pageTitle = page.locator('h1').first()
    this.logOutButton = page.locator('button[class*="px-3"]')
    }

    async logInToApplication(email: string, password: string){
        await this.emailFiedl.fill(email);
        await this.passwordFiedl.fill(password);
        await this.submitButton.click();
    }
    async clickOnLogOutButton(){
        await this.logOutButton.first().click()
    }
    

}

export {LogInAndLogOutPage}