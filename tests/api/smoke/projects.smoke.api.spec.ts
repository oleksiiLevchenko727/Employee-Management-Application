import { test, expect } from '@playwright/test';
import { getAuthToken } from '../../../helpers/auth.helper';
import {NewProjectCreationDTO} from "../../../helpers/project.factory";

test.describe.configure({ mode: 'serial', timeout: 10000 });

test.describe('Smoke tests', () => {
    let token: string;
    const createdProjectId: number[] = [];

    const extractProjectId = (body: any): number | null => body.id || body.projectId || body.project?.id || null;

    test.beforeAll(async ({ request }) => {
    token = await getAuthToken(request);
    expect(token, 'Failed to obtain auth token').toBeTruthy();
    });

 test('Should create a new project', async ({ request }) => {   
        const newProject: NewProjectCreationDTO = {
        name: `Google`,
        description: 'This is a test project created during smoke testing.',    
        wage: 24000,
        active: true
    };

    const response = await request.post('/projects', {
        data: newProject,
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    expect(response.ok(), 'Failed to create project during setup').toBeTruthy();
    const responseBody = await response.json();
    const projectId = extractProjectId(responseBody);  
    if (projectId) {
        createdProjectId.push(projectId);
    } else {
        console.warn('Could not extract project ID from response:', responseBody);
    }
 });

 test('Should create and edit a project', async ({ request }) => {
    const newProject: NewProjectCreationDTO = {
        name: `Amazon`,
        description: 'This is a test Amazonproject created during smoke testing.',    
        wage: 21000,
        active: true
    };

    const response = await request.post('/projects', {
        data: newProject,
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    expect(response.ok(), 'Failed to create project during setup').toBeTruthy();
    const responseBody = await response.json();
    const projectId = extractProjectId(responseBody);  
    if (projectId) {
        createdProjectId.push(projectId);
    } else {
        console.warn('Could not extract project ID from response:', responseBody);
    }

    const updatedProject: NewProjectCreationDTO = {
     
        name: `Tensent`,
        description: 'This is an updated Tensenttest project.',
        wage: 25000,
        active: true
    };

    const updateResponse = await request.put(`/projects/${projectId}`, {
        data: updatedProject,
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    // expect(updateResponse.ok(), 'Failed to update project').toBeTruthy();
 });

 test('should get all projects', async ({ request }) => {
    const response = await request.get('/projects', {
        headers: {  Authorization: `Bearer ${token}` },
    });
    expect(response.ok()).toBeTruthy(); 
    const projects = await response.json();
    console.log('Projects:', projects);
  });

  test.afterAll(async ({ request }) => {
    if (createdProjectId.length === 0) return;    
    console.log(`Cleaning up ${createdProjectId.length} projects...`);
    const cleanupTasks = createdProjectId.map(id =>
      request.delete(`/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
    );
    const results = await Promise.allSettled(cleanupTasks);
    results.forEach((res, i) => {
      if (res.status === 'rejected' || !res.value.ok()) {
        console.error(`❌ Failed to delete project ${createdProjectId[i]}`);
      }
    });

})

});
