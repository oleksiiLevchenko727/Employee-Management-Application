import { Page, Locator } from "@playwright/test"
import { Project } from '../models/project.model.ts';

class ProjectWorkflowsPage {

    readonly page: Page;
    readonly projects: Locator;
    readonly createProjectButton: Locator;
    readonly projectNameField: Locator;
    readonly descriptionField: Locator;
    readonly wageField: Locator;
    readonly submitButton: Locator;
    readonly trashButton: Locator;
    readonly searchField: Locator;

    constructor(page:Page){
    this.page = page;
    this.projects = page.locator('a[href="/projects"]')
    this.createProjectButton = page.locator('button[type="button"]')
    this.projectNameField = page.locator('#name')
    this.descriptionField = page.locator('#description')
    this.wageField = page.locator('#wage')
    this.submitButton = page.locator('button[type="submit"]')
    this.trashButton = page.locator('button [class*="trash"]')
    this.searchField = page.locator('input[placeholder]')
    }

    async clickOnProjectsLink(){
        await this.projects.click()
    }
    async clickOncreateProjectButton(){
        await this.createProjectButton.click()
    }

    async fillProjectsInputs(project: Project){
        await this.projectNameField.fill(project.projectName);
        await this.descriptionField.fill(project.description);
        await this.wageField.fill(project.wage);
    }

    async clickOnSubmitButton(){
        await this.submitButton.click()
    }

    async deleteProjectAndConfirm() {
    await Promise.all([
    this.page.waitForEvent('dialog').then(dialog => dialog.accept()),
    this.trashButton.first().click({ force: true }),
    ]);
    }

    



}
export { ProjectWorkflowsPage }