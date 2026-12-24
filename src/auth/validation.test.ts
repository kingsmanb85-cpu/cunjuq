import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  isValidEmail,
  isValidPassword,
  isValidUsername,
  normalizeUsername,
  validateRegistration,
} from './validation';

describe('authentication validation', () => {
  it('normalizes usernames to lowercase without whitespace', () => {
    assert.equal(normalizeUsername('  My.Name  '), 'my.name');
  });

  it('accepts valid usernames and rejects reserved formats', () => {
    assert.equal(isValidUsername('my.profile'), true);
    assert.equal(isValidUsername('A'), false);
    assert.equal(isValidUsername('x'), false);
    assert.equal(isValidUsername('bad name'), false);
  });

  it('validates email and password requirements', () => {
    assert.equal(isValidEmail('person@example.com'), true);
    assert.equal(isValidEmail('invalid-email'), false);
    assert.equal(isValidPassword('12345678'), true);
    assert.equal(isValidPassword('short'), false);
  });

  it('returns registration field errors', () => {
    const errors = validateRegistration({
      fullName: '',
      username: 'x',
      email: 'invalid',
      password: 'short',
      confirmPassword: 'different',
    });
    assert.deepEqual(Object.keys(errors).sort(), [
      'confirmPassword',
      'email',
      'fullName',
      'password',
      'username',
    ]);
  });
});
