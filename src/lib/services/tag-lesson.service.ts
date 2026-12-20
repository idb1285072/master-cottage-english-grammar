import { loadSscTagQuestions } from '@lib/services/board-bank.service';
import type {
  TagBoardItem,
  TagExerciseItem,
  TagLessonData,
  TagRule,
} from '@lib/types/tag-question.types';

let cachedLesson: TagLessonData | null = null;

export async function loadTagLesson(): Promise<TagLessonData> {
  if (cachedLesson !== null) {
    return cachedLesson;
  }

  const mod = await import('@data/lessons/tag-questions.json');
  cachedLesson = mod.default as TagLessonData;
  return cachedLesson;
}

export async function getRulesWithBoardExamples(): Promise<
  Array<{ rule: TagRule; examples: TagBoardItem[] }>
> {
  const [lesson, boardItems] = await Promise.all([loadTagLesson(), loadSscTagQuestions()]);
  const byId = new Map<string, TagBoardItem>();
  for (const item of boardItems) {
    byId.set(item.id, item);
  }

  return lesson.rules.map((rule) => ({
    rule,
    examples: rule.boardExampleIds
      .map((id) => byId.get(id))
      .filter((item): item is TagBoardItem => item !== undefined),
  }));
}

export function filterExercisesByRule(
  exercises: readonly TagExerciseItem[],
  ruleId: string | 'all',
): TagExerciseItem[] {
  if (ruleId === 'all') {
    return [...exercises];
  }
  return exercises.filter((ex) => ex.ruleId === ruleId);
}
