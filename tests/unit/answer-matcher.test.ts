import { describe, expect, it } from 'vitest';
import { isTagAnswerCorrect, normalizeTagAnswer } from '../../src/lib/utils/answer-matcher';

describe('answer-matcher', () => {
  it('normalizes case, whitespace, smart apostrophes, and trailing question marks', () => {
    expect(normalizeTagAnswer('  ISN\u2019T   it?? ')).toBe("isn't it");
    expect(normalizeTagAnswer('Shall   We')).toBe('shall we');
  });

  it('matches single and multiple accepted answers', () => {
    expect(isTagAnswerCorrect("aren't i", ["aren't I?"])).toBe(true);
    expect(isTagAnswerCorrect('won’t you?', ['will you?', "won't you?"])).toBe(true);
    expect(isTagAnswerCorrect('will you', ['will you?', "won't you?"])).toBe(true);
  });

  it('rejects empty or incorrect answers', () => {
    expect(isTagAnswerCorrect('   ', ['is it?'])).toBe(false);
    expect(isTagAnswerCorrect('did they?', ['do they?'])).toBe(false);
  });
});
