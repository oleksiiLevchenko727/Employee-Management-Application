import { APIRequestContext } from "@playwright/test";

export async function getAuthToken(request: APIRequestContext) {
  const response = await request.post("/login", {
    data: {
      email: process.env.USER_EMAIL!,
      password: process.env.USER_PASSWORD!
    }
  });

  if (!response.ok()) {
    const errorBody = await response.text(); 
    throw new Error(
      `Login error! Status: ${response.status()}. Server response: ${errorBody}`
    );
  }

  const body = await response.json();
  return body.token;
}