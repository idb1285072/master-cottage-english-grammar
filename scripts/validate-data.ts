import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { EducationBoard } from '../src/lib/types/common.types';
import type { TagBoardDataset, TagLessonData } from '../src/lib/types/tag-question.types';

const VALID_BOARDS = new Set<EducationBoard>([
  'Dhaka',
  'Rajshahi',
  'Chattogram',
  'Cumilla',
  'Sylhet',
  'Barishal',
  'Dinajpur',
  'Jashore',
  'Mymensingh',
  'All Board',
]);

function loadJson<T>(relativePath: string): T {
  const fullPath = resolve(import.meta.dirname, '..', relativePath);
  const raw = readFileSync(fullPath, 'utf8');
  return JSON.parse(raw) as T;
}

function validate(): void {
  const errors: string[] = [];

  const lesson = loadJson<TagLessonData>('src/data/lessons/tag-questions.json');
  const boardDataset = loadJson<TagBoardDataset>('src/data/board-questions/ssc/tag-questions.json');

  const boardIds = new Set<string>();
  for (const q of boardDataset.questions) {
    if (boardIds.has(q.id)) {
      errors.push(`Duplicate board question id: ${q.id}`);
    }
    boardIds.add(q.id);

    if (!VALID_BOARDS.has(q.board)) {
      errors.push(`Invalid board "${q.board}" on question ${q.id}`);
    }
    if (!Number.isInteger(q.year) || q.year < 2000 || q.year > 2030) {
      errors.push(`Invalid year "${q.year}" on question ${q.id}`);
    }
    if (q.answers.length === 0) {
      errors.push(`Empty answers array on question ${q.id}`);
    }
    if (!q.statement.trim()) {
      errors.push(`Empty statement on question ${q.id}`);
    }
  }

  const ruleIds = new Set<string>();
  for (const rule of lesson.rules) {
    if (ruleIds.has(rule.id)) {
      errors.push(`Duplicate rule id: ${rule.id}`);
    }
    ruleIds.add(rule.id);

    for (const exampleId of rule.boardExampleIds) {
      if (!boardIds.has(exampleId)) {
        errors.push(`Rule "${rule.id}" references missing boardExampleId "${exampleId}"`);
      }
    }
  }

  for (const q of boardDataset.questions) {
    for (const rId of q.ruleIds) {
      if (!ruleIds.has(rId)) {
        errors.push(`Board question "${q.id}" references unknown ruleId "${rId}"`);
      }
    }
  }

  const exerciseIds = new Set<string>();
  for (const ex of lesson.exercises) {
    if (exerciseIds.has(ex.id)) {
      errors.push(`Duplicate exercise id: ${ex.id}`);
    }
    exerciseIds.add(ex.id);

    if (!ruleIds.has(ex.ruleId)) {
      errors.push(`Exercise "${ex.id}" references unknown ruleId "${ex.ruleId}"`);
    }
    if (ex.answers.length === 0) {
      errors.push(`Exercise "${ex.id}" has no accepted answers`);
    }
  }

  if (errors.length > 0) {
    console.error('Data validation failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
    process.exit(1);
  }

  console.log(
    `Data validation passed: ${lesson.rules.length} rules/traps, ${lesson.exercises.length} exercises, ${boardDataset.questions.length} SSC board questions.`,
  );
}

validate();
