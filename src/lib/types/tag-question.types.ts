import type { EducationBoard } from './common.types';

export type TagRuleKind = 'rule' | 'trap';

export interface TagRule {
  id: string;
  kind: TagRuleKind;
  number: number;
  title: string;
  summary: string;
  formula?: string;
  highlights?: string[];
  banglaNote?: string;
  boardExampleIds: string[];
}

export interface TagExerciseItem {
  id: string;
  ruleId: string;
  statement: string;
  answers: string[];
  explanation: string;
}

export interface TagLessonData {
  version: number;
  slug: string;
  title: string;
  subtitle: string;
  rules: TagRule[];
  exercises: TagExerciseItem[];
}

export interface TagBoardItem {
  id: string;
  year: number;
  board: EducationBoard;
  label: string;
  statement: string;
  answer: string;
  answers: string[];
  ruleIds: string[];
}

export interface TagBoardSet {
  key: string;
  year: number;
  board: EducationBoard;
  items: TagBoardItem[];
}

export interface TagBoardDataset {
  version: number;
  topicSlug: string;
  examLevel: 'ssc';
  questions: TagBoardItem[];
}
