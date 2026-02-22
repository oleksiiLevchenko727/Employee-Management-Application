import { test, expect } from '@playwright/test';
import { ProjectWorkflowsPage } from '../../src/pageObject/projectWorkflowsPage'
import { Project } from '../../src/models/project.model';

test.describe('Projects workflows tests', () => {
    test('Should create and delete a new project', async({page}) => {
    const projectPage = new ProjectWorkflowsPage(page)
    const project: Project = {
        projectName: "Telnyx",
        description: "The main project with hight priority",
        wage: "12000"
    } 
    await page.goto('/employees');
    await projectPage.clickOnProjectsLink();
    await projectPage.clickOncreateProjectButton();
    await projectPage.fillProjectsInputs(project);
    await projectPage.clickOnSubmitButton();
    await expect(page.locator('.flex-1 h3')).toHaveText('Telnyx')
    await projectPage.deleteProjectAndConfirm()
    await expect(page.locator('.flex-1 h3', { hasText: 'Telnyx' })).toHaveCount(0);
    })

    test('Should try to create a new project with empty project name', async({page}) => {
    const projectPage = new ProjectWorkflowsPage(page)
    const project: Project = {
        projectName: "",
        description: "The main project with hight priority",
        wage: "12000"
    } 
    await page.goto('/employees');
    await projectPage.clickOnProjectsLink();
    await projectPage.clickOncreateProjectButton();
    await projectPage.fillProjectsInputs(project);
    await projectPage.clickOnSubmitButton();
    await expect(page.locator('.flex-1 h3', { hasText: 'Telnyx' })).toHaveCount(0);
    })

    test('Should try to create a new project with empty description', async({page}) => {
    const projectPage = new ProjectWorkflowsPage(page)
    const project: Project = {
        projectName: "Telnyx",
        description: "",
        wage: "12000"
    } 
    await page.goto('/employees');
    await projectPage.clickOnProjectsLink();
    await projectPage.clickOncreateProjectButton();
    await projectPage.fillProjectsInputs(project);
    await projectPage.clickOnSubmitButton();
    await expect(page.locator('.flex-1 h3', { hasText: 'Telnyx' })).toHaveCount(0);
    })

    test('Should try to create a new project with short description', async({page}) => {
    const projectPage = new ProjectWorkflowsPage(page)
    const project: Project = {
        projectName: "Telnyx",
        description: "Project",
        wage: "12000"
    } 
    await page.goto('/employees');
    await projectPage.clickOnProjectsLink();
    await projectPage.clickOncreateProjectButton();
    await projectPage.fillProjectsInputs(project);
    await projectPage.clickOnSubmitButton();
    await expect(page.locator('.flex-1 h3', { hasText: 'Telnyx' })).toHaveCount(0);
    })

    test('Should try to create a new project with empty wage', async({page}) => {
    const projectPage = new ProjectWorkflowsPage(page)
    const project: Project = {
        projectName: "Telnyx",
        description: "The main project with hight priority",
        wage: ""
    } 
    await page.goto('/employees');
    await projectPage.clickOnProjectsLink();
    await projectPage.clickOncreateProjectButton();
    await projectPage.fillProjectsInputs(project);
    await projectPage.clickOnSubmitButton();
    await expect(page.locator('.flex-1 h3', { hasText: 'Telnyx' })).toHaveCount(0);
    })

    test('Should try to create a new project with negative wage', async({page}) => {
    const projectPage = new ProjectWorkflowsPage(page)
    const project: Project = {
        projectName: "Telnyx",
        description: "The main project with hight priority",
        wage: "-12000"
    } 
    await page.goto('/employees');
    await projectPage.clickOnProjectsLink();
    await projectPage.clickOncreateProjectButton();
    await projectPage.fillProjectsInputs(project);
    await projectPage.clickOnSubmitButton();
    await expect(page.locator('.flex-1 h3', { hasText: 'Telnyx' })).toHaveCount(0);
    })

    test('Should check a search field work', async({page}) => {
    const projectPage = new ProjectWorkflowsPage(page)
    const firstProject: Project = {
        projectName: "Telnyx",
        description: "The main project with hight priority",
        wage: "12000"
    } 

    const secondProject: Project = {
        projectName: "Slack",
        description: "The test project",
        wage: "15000"
    }
    await page.goto('/employees');
    await projectPage.clickOnProjectsLink();
    await projectPage.clickOncreateProjectButton();
    await projectPage.fillProjectsInputs(firstProject);
    await projectPage.clickOnSubmitButton();

    await page.goto('/employees');
    await projectPage.clickOnProjectsLink();
    await projectPage.clickOncreateProjectButton();
    await projectPage.fillProjectsInputs(secondProject);
    await projectPage.clickOnSubmitButton();
   
    await projectPage.searchField.click();
    await projectPage.searchField.fill('Slack');
    expect(page.locator('.flex-1 h3', { hasText: 'Slack' }))
    await projectPage.deleteProjectAndConfirm()
    await expect(page.locator('.flex-1 h3', { hasText: 'Slack' })).toHaveCount(0);
    await projectPage.searchField.fill('Telny')
    await projectPage.searchField.fill('Telnyx')
    expect(page.locator('.flex-1 h3', { hasText: 'Telnyx' }))
    await projectPage.deleteProjectAndConfirm()
    await expect(page.locator('.flex-1 h3', { hasText: 'Telnyx' })).toHaveCount(0);
    })



    


})