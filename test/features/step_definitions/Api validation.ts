import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import { callSecuredApi, getOAuthToken } from '../../../src/helperAPi';
import fs from 'fs';
import fetch, { Response } from 'node-fetch';
// export async function callSecuredApi(...) : Promise<Response> { ... }
let token: string;
let response: Response;

Given('I have a valid OAuth token', async function () {
  token = await getOAuthToken();
});

When('I call the API with source id {string} and source system {string}', async function (sourceId: string, sourceSystem: string) {
  response = await callSecuredApi(token, sourceId, sourceSystem);
  
  // Save response body for sharing with Zyper
  const body = await response.json();
  fs.writeFileSync('./results/apiResponse.json', JSON.stringify(body, null, 2));
});

Then('I should receive a successful response', function () {
  expect(response.status).to.equal(200);
})