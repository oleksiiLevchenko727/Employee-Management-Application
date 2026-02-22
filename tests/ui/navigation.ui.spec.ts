import {test, expect} from '@playwright/test'
import { NavigationMenuPage } from '../../src/pageObject/navigationPage'

test.describe('The navigation menu', () => {
     test('Execution pagintaion tests of navigation menu', async({page}) => {
        const navigationPage = new NavigationMenuPage(page)
        await page.goto('/employees');
        await navigationPage.clickOnProjectsPage();
        await expect(navigationPage.title).toHaveText('Projects')
        await navigationPage.clickOnNotificationsPage();
        await expect(navigationPage.title).toHaveText('Notifications')
        await navigationPage.clickOnmyProfilePage();
        await expect(navigationPage.title).toHaveText('My Profile')
        await navigationPage.clickOnEmployersPage();
        await expect(navigationPage.title).toHaveText('Employees')
     })
})