import { APIRequestContext, expect } from '@playwright/test';
import { NewUserCreationDTO } from './employee.factory';

export const extractUserId = (body: any): number | null =>
  body.id || body.userId || body.user?.id || null;

export const generateUserDTO = (): NewUserCreationDTO => ({
  email: `sam.green.${Date.now()}@example.com`,
  password: 'UnicPassword#51',
  firstName: 'Sam',
  lastName: 'Green',
  middleName: 'Johnson',
  birthDate: '2002-01-02',
  phone: '+380991222567',
  programmingLanguage: 'JavaScript',
  country: 'Ukraine',
  bankCard: '4267-6163-2594-8121',
  linkedinLink: 'https://example.com/linkedin/sam',
  githubLink: 'https://example.com/github/sam',
  hireDate: '2026-02-21',
  adminNote: 'created from helper',
  projectId: [''],
  englishLevel: 'C1',
  vacationDates: ['2026-05-10, 2026-05-17'],
  mentorName: 'Alex',
  position: 'QA',
  salary: '2800',
  role: 'employee',
  workingHoursPerWeek: '40',
});

export const createUserByAdmin = async (
  request: APIRequestContext,
  token: string,
  customData?: Partial<NewUserCreationDTO>
): Promise<number> => {
  const userData = { ...generateUserDTO(), ...customData };

  const response = await request.post('/users', {
    headers: { Authorization: `Bearer ${token}` },
    data: userData,
  });
  console.log(await response.json());
  expect(response.status()).toBe(201);

  const body = await response.json();
  const userId = extractUserId(body);

  expect(userId, 'User ID was not returned').toBeTruthy();

  return userId as number;
};