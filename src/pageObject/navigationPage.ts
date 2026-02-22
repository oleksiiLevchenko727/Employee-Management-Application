import { Page, Locator } from "@playwright/test"
class NavigationMenuPage {

readonly page: Page;
readonly employersNavPage: Locator;
readonly projectsNavPage: Locator;
readonly notificationsNavPage: Locator;
readonly myProfileNavPage: Locator;
readonly title: Locator;

constructor(page:Page){
    this.page = page;
    this.employersNavPage = page.locator('a[href="/employees"]');
    this.projectsNavPage = page.locator('a[href="/projects"]');
    this.notificationsNavPage = page.locator('a[href="/notifications"]');
    this.myProfileNavPage = page.locator('a[href="/profile"]')
    this.title = page.locator('h1[class*="text"]')
    
}

 async clickOnProjectsPage(){
    await this.projectsNavPage.click();
 }
 async clickOnNotificationsPage(){
    await this.notificationsNavPage.click();
 }
 async clickOnmyProfilePage(){
    await this.myProfileNavPage.click();
 }
 async clickOnEmployersPage(){
    await this.employersNavPage.click();
 }


}

export {NavigationMenuPage}