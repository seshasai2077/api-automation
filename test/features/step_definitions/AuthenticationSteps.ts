import { When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import { getOAuthToken } from '../../../src/helperAPi';

let token: string;

When('I request an OAuth token', async function () {
  token = await getOAuthToken();
});

Then('I should receive a valid token', function () {
  expect(token).to.be.a('string');
  expect(token.length).to.be.greaterThan(0);
  this.token = token; // pass it to world context if needed
});