import { describe, expect, it } from 'vitest';
import {
  filterExercisesByRule,
  getRulesWithBoardExamples,
  loadTagLesson,
} from '../../src/lib/services/tag-lesson.service';

describe('tag-lesson.service', () => {
  it('loads all 7 rules and 3 traps with exercises', async () => {
    const lesson = await loadTagLesson();
    expect(lesson.rules.length).toBe(10);
    expect(lesson.rules.filter((r) => r.kind === 'rule').length).toBe(7);
    expect(lesson.rules.filter((r) => r.kind === 'trap').length).toBe(3);
    expect(lesson.exercises.length).toBe(19);
  });

  it('resolves linked board question examples for every rule and trap', async () => {
    const grouped = await getRulesWithBoardExamples();
    expect(grouped.length).toBe(10);
    for (const entry of grouped) {
      expect(entry.examples.length).toBe(entry.rule.boardExampleIds.length);
      expect(entry.examples.length).toBeGreaterThan(0);
    }
  });

  it('filters exercises by ruleId', async () => {
    const lesson = await loadTagLesson();
    const all = filterExercisesByRule(lesson.exercises, 'all');
    expect(all.length).toBe(lesson.exercises.length);

    const trap2Ex = filterExercisesByRule(lesson.exercises, 'trap-2');
    expect(trap2Ex.length).toBe(2);
    expect(trap2Ex.every((ex) => ex.ruleId === 'trap-2')).toBe(true);
  });
});
