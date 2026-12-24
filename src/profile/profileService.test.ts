import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parsePublicProfile } from './profileModels';

describe('public profile response parsing', () => {
  it('accepts public rows without exposing the internal user id', () => {
    const profile = parsePublicProfile({
      username: 'maker',
      full_name: 'Skilled Maker',
      is_public: true,
      skill_categories: ['engine-repair'],
      skills: ['Diagnostics'],
      portfolio: [{ id: 'one', title: 'Repair', description: 'Project', imagePath: 'owner/path.jpg' }],
    });

    assert.equal(profile?.user_id, null);
    assert.equal(profile?.is_public, true);
    assert.deepEqual(profile?.skill_categories, ['engine-repair']);
    assert.equal(profile?.portfolio[0]?.title, 'Repair');
  });

  it('rejects rows without the public identity fields', () => {
    assert.equal(parsePublicProfile({ full_name: 'Missing username' }), null);
    assert.equal(parsePublicProfile(null), null);
  });
});
