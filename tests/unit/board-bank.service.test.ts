import { describe, expect, it } from 'vitest';
import {
  filterTagBoardQuestions,
  getAvailableBoards,
  getAvailableYears,
  groupIntoBoardSets,
  loadSscTagQuestions,
} from '../../src/lib/services/board-bank.service';

describe('board-bank.service', () => {
  it('loads all 723 SSC tag questions and extracts years/boards', async () => {
    const items = await loadSscTagQuestions();
    expect(items.length).toBe(723);

    const years = getAvailableYears(items);
    expect(years[0]).toBe(2026);
    expect(years[years.length - 1]).toBe(2007);

    const boards = getAvailableBoards(items);
    expect(boards).toContain('Dhaka');
    expect(boards).toContain('Sylhet');
    expect(boards).toContain('All Board');
  });

  it('filters by year, board, ruleId, and searchQuery', async () => {
    const items = await loadSscTagQuestions();
    const dhaka2026 = filterTagBoardQuestions(items, { year: 2026, board: 'Dhaka' });
    expect(dhaka2026.length).toBe(5);

    const trap2 = filterTagBoardQuestions(items, { ruleId: 'trap-2' });
    expect(trap2.length).toBeGreaterThan(0);
    expect(trap2.every((q) => q.ruleIds.includes('trap-2'))).toBe(true);

    const searched = filterTagBoardQuestions(items, { searchQuery: 'mother rose' });
    expect(searched.length).toBeGreaterThan(0);
  });

  it('groups items into sorted Board Sets', async () => {
    const items = await loadSscTagQuestions();
    const sets = groupIntoBoardSets(items);
    expect(sets.length).toBeGreaterThan(100);
    expect(sets[0]?.year).toBe(2026);
    expect(sets[0]?.items.map((i) => i.label)).toEqual(['a', 'b', 'c', 'd', 'e']);
  });
});
