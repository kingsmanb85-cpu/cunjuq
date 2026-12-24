import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { splitSecureStorageValue } from './secureStorageChunks';

describe('secure auth-session storage chunks', () => {
  it('splits large Unicode session data without changing it or exceeding the byte limit', () => {
    const value = 'Profile 👩🏽‍🔧 Soomaali — '.repeat(300);
    const chunks = splitSecureStorageValue(value);

    assert.ok(chunks.length > 1);
    assert.equal(chunks.join(''), value);
    assert.ok(chunks.every((chunk) => Buffer.byteLength(chunk, 'utf8') <= 1800));
  });
});
