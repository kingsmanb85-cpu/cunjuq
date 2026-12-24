import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { isValidContactPhone, isValidWebsite } from './validation';

describe('public contact validation', () => {
  it('accepts plausible phone numbers and rejects unsupported characters', () => {
    assert.equal(isValidContactPhone('+252 61 234 5678'), true);
    assert.equal(isValidContactPhone('call me now'), false);
  });

  it('accepts credential-free HTTPS websites only', () => {
    assert.equal(isValidWebsite('https://example.com/portfolio'), true);
    assert.equal(isValidWebsite('http://example.com'), false);
    assert.equal(isValidWebsite('https://user:password@example.com'), false);
    assert.equal(isValidWebsite('not a url'), false);
  });
});
