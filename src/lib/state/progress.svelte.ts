import { readStorage, writeStorage } from '@lib/utils/storage';

export interface AttemptRecord {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
}

interface StoredProgress {
  masteredRuleIds: string[];
  bookmarkedIds: string[];
  attemptsById: Record<string, AttemptRecord>;
}

const DEFAULT_PROGRESS: StoredProgress = {
  masteredRuleIds: [],
  bookmarkedIds: [],
  attemptsById: {},
};

class ProgressState {
  #masteredRuleIds = $state<string[]>(
    readStorage<StoredProgress>('progress', DEFAULT_PROGRESS).masteredRuleIds,
  );
  #bookmarkedIds = $state<string[]>(
    readStorage<StoredProgress>('progress', DEFAULT_PROGRESS).bookmarkedIds,
  );
  #attemptsById = $state<Record<string, AttemptRecord>>(
    readStorage<StoredProgress>('progress', DEFAULT_PROGRESS).attemptsById,
  );

  get masteredRuleIds(): readonly string[] {
    return this.#masteredRuleIds;
  }

  get bookmarkedIds(): readonly string[] {
    return this.#bookmarkedIds;
  }

  get attemptsById(): Readonly<Record<string, AttemptRecord>> {
    return this.#attemptsById;
  }

  get totalPracticedCount(): number {
    return Object.keys(this.#attemptsById).length;
  }

  get accuracyPercent(): number {
    const records = Object.values(this.#attemptsById);
    if (records.length === 0) {
      return 0;
    }
    const correctCount = records.filter((r) => r.lastCorrect).length;
    return Math.round((correctCount / records.length) * 100);
  }

  isRuleMastered(ruleId: string): boolean {
    return this.#masteredRuleIds.includes(ruleId);
  }

  toggleRuleMastered(ruleId: string): void {
    if (this.isRuleMastered(ruleId)) {
      this.#masteredRuleIds = this.#masteredRuleIds.filter((id) => id !== ruleId);
    } else {
      this.#masteredRuleIds = [...this.#masteredRuleIds, ruleId];
    }
    this.#persist();
  }

  isBookmarked(itemId: string): boolean {
    return this.#bookmarkedIds.includes(itemId);
  }

  toggleBookmark(itemId: string): void {
    if (this.isBookmarked(itemId)) {
      this.#bookmarkedIds = this.#bookmarkedIds.filter((id) => id !== itemId);
    } else {
      this.#bookmarkedIds = [...this.#bookmarkedIds, itemId];
    }
    this.#persist();
  }

  recordAttempt(itemId: string, isCorrect: boolean): void {
    const prev = this.#attemptsById[itemId];
    this.#attemptsById = {
      ...this.#attemptsById,
      [itemId]: {
        attempts: (prev?.attempts ?? 0) + 1,
        correct: (prev?.correct ?? 0) + (isCorrect ? 1 : 0),
        lastCorrect: isCorrect,
      },
    };
    this.#persist();
  }

  #persist(): void {
    writeStorage<StoredProgress>('progress', {
      masteredRuleIds: this.#masteredRuleIds,
      bookmarkedIds: this.#bookmarkedIds,
      attemptsById: this.#attemptsById,
    });
  }
}

export const progress = new ProgressState();
