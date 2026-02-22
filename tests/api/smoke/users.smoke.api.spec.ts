import { test, expect } from '@playwright/test';
import { getAuthToken } from '../../../helpers/auth.helper';
import { NewAccountCreationDTO, NewUserCreationDTO } from '../../../helpers/employee.factory';
import { createUserByAdmin } from '../../../helpers/user.helper';

test.describe.configure({ mode: 'serial', timeout: 10000 });

test.describe('Smoke tests', () => {
  let token: string;
  const createdUserIds: number[] = [];
  const secretWord = process.env.SECRET_WORD || 'default_secret_word';

  const extractUserId = (body: any): number | null => body.id || body.userId || body.user?.id || null;

  test.beforeAll(async ({ request }) => {
    token = await getAuthToken(request);
    expect(token, 'Failed to obtain auth token').toBeTruthy();
  });

  test('Should register a new account', async ({ request }) => {
    const newUser: NewAccountCreationDTO = {
      email: `eric.blair.${Date.now()}@example.com`,
      password: 'UnicPassword#35',
      firstName: 'Eric ',
      lastName: 'Blair',
      middleName: 'Arthur',
      birthDate: '2002-02-01',
      phone: '+380991112232',
      programmingLanguage: 'TypeScript',
      role: 'employee',
      secretWord: secretWord,
    };

    const response = await request.post('/register', { data: newUser });
    expect(response.status()).toBe(201);

    const id = extractUserId(await response.json());
    if (id) createdUserIds.push(id);
  });

  test('Should create a new user by admin', async ({ request }) => {
    const newUser: NewUserCreationDTO = {
      email: `antuane.exupery.${Date.now()}@example.com`,
      password: 'UnicPassword#36',
      firstName: 'Antuane',
      lastName: 'Exupery',
      middleName: 'Sent',
      birthDate: '2003-04-01',
      phone: '+380992212232',
      programmingLanguage: 'JavaScript',
      country: 'Ukraine',
      bankCard: '4267-6283-2584-8821',
      linkedinLink: 'https://www.jiqyzeqalijyliw.me.uk',
      githubLink: 'https://www.bytyzykyror.net',
      hireDate: '2026-02-10',
      adminNote: 'tring',
      projectId: [''],
      englishLevel: 'B2',
      vacationDates: ['2026-02-10, 2026-02-17'],
      mentorName: 'Alex',
      position: 'AQA',
      salary: '1400',
      role: 'employee',
      workingHoursPerWeek: '25',
    };

    const response = await request.post('/users', {
      headers: { Authorization: `Bearer ${token}` },
      data: newUser,
    });

    expect(response.status()).toBe(201);
    
    const id = extractUserId(await response.json());
    if (id) createdUserIds.push(id);
  });

 test('Should update user by admin', async ({ request }) => {
  const userId = await createUserByAdmin(request, token);
  createdUserIds.push(userId);

  const updatedData = {
    email: `chris.evans.${Date.now()}@example.com`,
    password: 'UnicPassword#36',
    firstName: 'Chris',
    lastName: 'Evans',
    middleName: 'Rick',
    birthDate: '2001-04-01',
    phone: '+380505108921',
    programmingLanguage: 'TypeScript',
    country: 'Ukraine',
    bankCard: '4267-6233-5284-8281',
    linkedinLink: 'https://www.jiqyzeqdfiw.me.uk',
    githubLink: 'https://www.bytyzdfor.net',
    hireDate: '2026-02-28',
    adminNote: 'The new employee has been updated',
    projectId: [''],
    englishLevel: 'B2',
    vacationDates: ['2026-04-10, 2026-04-17'],
    mentorName: 'Alex',
    position: 'AQA',
    salary: 3100,
    role: 'employee',
    workingHoursPerWeek: '25',
  };

  const updateResponse = await request.put(`/users/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
    data: updatedData,
  });

   expect(updateResponse.status()).toBe(200);

   const responseBody = await updateResponse.json();

   expect(responseBody.message).toBe('Data updated successfully');

   expect(responseBody.user).toMatchObject({
    firstName: updatedData.firstName,
    lastName: updatedData.lastName,
    phone: updatedData.phone,
    email: updatedData.email,
  });

  const getResponse = await request.get(`/users/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  expect(getResponse.status()).toBe(200);

  const persistedUser = await getResponse.json();

    expect(persistedUser).toMatchObject({
      firstName: updatedData.firstName,
      lastName: updatedData.lastName,
      phone: updatedData.phone,
      salary: updatedData.salary,
      email: updatedData.email,
  });
});

  test.afterAll(async ({ request }) => {
    if (createdUserIds.length === 0) return;

    console.log(`Cleaning up ${createdUserIds.length} users...`);

    const cleanupTasks = createdUserIds.map(id =>
      request.delete(`/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
    );

    const results = await Promise.allSettled(cleanupTasks);
    
    results.forEach((res, i) => {
      if (res.status === 'rejected' || !res.value.ok()) {
        console.error(`❌ Failed to delete user ${createdUserIds[i]}`);
      }
    });
  });
});