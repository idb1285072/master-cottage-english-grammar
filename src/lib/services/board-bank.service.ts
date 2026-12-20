import type { EducationBoard } from '@lib/types/common.types';
import type {
  TagBoardDataset,
  TagBoardItem,
  TagBoardSet,
} from '@lib/types/tag-question.types';

export interface BoardFilterCriteria {
  year?: number | 'all';
  board?: EducationBoard | 'all';
  ruleId?: string | 'all';
  searchQuery?: string;
}

let cachedDataset: TagBoardDataset | null = null;

export async function loadSscTagQuestions(): Promise<readonly TagBoardItem[]> {
  if (cachedDataset !== null) {
    return cachedDataset.questions;
  }

  const mod = await import('@data/board-questions/ssc/tag-questions.json');
  cachedDataset = mod.default as TagBoardDataset;
  return cachedDataset.questions;
}

export function filterTagBoardQuestions(
  items: readonly TagBoardItem[],
  criteria: BoardFilterCriteria,
): TagBoardItem[] {
  const query = criteria.searchQuery?.trim().toLowerCase() ?? '';

  return items.filter((item) => {
    if (criteria.year !== undefined && criteria.year !== 'all' && item.year !== criteria.year) {
      return false;
    }
    if (
      criteria.board !== undefined &&
      criteria.board !== 'all' &&
      item.board !== criteria.board
    ) {
      return false;
    }
    if (
      criteria.ruleId !== undefined &&
      criteria.ruleId !== 'all' &&
      !item.ruleIds.includes(criteria.ruleId)
    ) {
      return false;
    }
    if (query.length > 0) {
      const hay = `${item.statement} ${item.answer} ${item.board} ${item.year}`.toLowerCase();
      if (!hay.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export function groupIntoBoardSets(items: readonly TagBoardItem[]): TagBoardSet[] {
  const grouped = new Map<string, TagBoardSet>();

  for (const item of items) {
    const key = `${item.year}-${item.board}`;
    const existing = grouped.get(key);
    if (existing) {
      existing.items.push(item);
    } else {
      grouped.set(key, {
        key,
        year: item.year,
        board: item.board,
        items: [item],
      });
    }
  }

  const sets = Array.from(grouped.values());
  for (const set of sets) {
    set.items.sort((a, b) => a.label.localeCompare(b.label));
  }

  return sets.sort((a, b) => {
    if (b.year !== a.year) {
      return b.year - a.year;
    }
    return a.board.localeCompare(b.board);
  });
}

export function getAvailableYears(items: readonly TagBoardItem[]): number[] {
  const years = new Set<number>();
  for (const item of items) {
    years.add(item.year);
  }
  return Array.from(years).sort((a, b) => b - a);
}

export function getAvailableBoards(items: readonly TagBoardItem[]): EducationBoard[] {
  const boards = new Set<EducationBoard>();
  for (const item of items) {
    boards.add(item.board);
  }
  return Array.from(boards).sort((a, b) => a.localeCompare(b));
}
