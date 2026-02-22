import { test, expect } from '@playwright/test';
import { getAuthToken } from "../../../helpers/auth.helper";

test.describe('Smoke tests', () => {
  let token: string;
 const id = 31; 
  test.beforeAll(async ({ request }) => {
    token = await getAuthToken(request);
    expect(token).toBeTruthy();
  });

    test('Should log in with admins credentials', async ({ request }) => {
    const response = await request.post('/login', {
      data: {
        email: process.env.USER_EMAIL!,
        password: process.env.USER_PASSWORD!,
      },
    });
    expect(response.ok()).toBeTruthy();
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('token');
  });

    test('Should check profile response', async ({ request }) => {
    const response = await request.get('/users', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    console.log(await response.json());
  });
});