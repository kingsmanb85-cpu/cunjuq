import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { challengeQuestions, type Language } from '../locales';
import { skillCategories } from './skills';

describe('professional skill and game content', () => {
  it('includes all requested mechanic specialties while allowing custom skills', () => {
    const ids = new Set(skillCategories.map(({ id }) => id));
    for (const id of [
      'engine-repair',
      'vehicle-diagnostics',
      'automotive-electrical',
      'transmission-repair',
      'brake-systems',
      'suspension-steering',
      'air-conditioning',
      'welding-fabrication',
      'bodywork-painting',
      'preventive-maintenance',
      'tyre-wheel',
      'other',
    ]) assert.equal(ids.has(id), true);
  });

  it('provides three playable bilingual challenges with valid answer indexes', () => {
    for (const language of ['en', 'so'] satisfies Language[]) {
      assert.deepEqual(Object.keys(challengeQuestions[language]).sort(), ['career', 'problem', 'skill']);
      for (const questions of Object.values(challengeQuestions[language])) {
        assert.ok(questions.length >= 3);
        for (const question of questions) {
          assert.equal(question.choices.length, 3);
          assert.ok(question.answer >= 0 && question.answer < question.choices.length);
          assert.ok(question.explanation.length > 0);
        }
      }
    }
  });
});
