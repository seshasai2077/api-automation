// const API_URL = "https://jsonplaceholder.typicode.com"; // example, adjust as needed

// export async function getOAuthToken(): Promise<string> {
//   const response = await fetch(`${API_URL}/oauth/token`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ /* your token request payload */ })
//   });

//   if (!response.ok) {
//     throw new Error(`Failed to get OAuth token: ${response.statusText}`);
//   }

//   const data: any = await response.json();
//   return data.access_token;
// }

// export async function callSecuredApi(
//   token: string,
//   sourceId: string,
//   sourceSystem: string
// ): Promise<Response> {
//   const url = `${API_URL}?sourceId=${sourceId}&sourceSystem=${sourceSystem}`;

//   return fetch(url, {
//     method: 'GET',
//     headers: {
//       Authorization: `Bearer ${token}`,
//       'Content-Type': 'application/json'
//     }
//   });
// }

///////////

// src/helperAPi.ts

// import fetch from 'node-fetch'; // or your HTTP client

// export async function getOAuthToken(): Promise<string> {
//   // implement token fetching logic
//   return 'your_token_here';
// }

// export async function callSecuredApi(token: string, sourceId: string, sourceSystem: string) {
//   const response = await fetch(`https://example.com/api?sourceId=${sourceId}&sourceSystem=${sourceSystem}`, {
//     method: 'GET',
//     headers: {
//       'Authorization': `Bearer ${token}`,
//       'Content-Type': 'application/json'
//     }
//   });
//   return response;
// }


//////

// 

import fetch, { Response } from 'node-fetch';

export async function getOAuthToken(): Promise<string> {
  return 'your_token_here';
}

export async function callSecuredApi(token: string, sourceId: string, sourceSystem: string): Promise<Response> {
  const response = await fetch(`https://example.com/api?sourceId=${sourceId}&sourceSystem=${sourceSystem}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  return response;
}
