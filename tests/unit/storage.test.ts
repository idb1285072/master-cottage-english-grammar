import { describe, expect, it } from 'vitest';
import { readStorage, writeStorage } from '../../src/lib/utils/storage';

describe('storage', () => {
  it('returns fallback safely when window is unavailable (Node/SSR)', () => {
    const fallback = { theme: 'light' as const };
    expect(readStorage('preferences', fallback)).toEqual(fallback);
  });

  it('does not throw on writeStorage when window is unavailable', () => {
    expect(() => writeStorage('preferences', { theme: 'dark' })).not.toThrow();
  });
});
