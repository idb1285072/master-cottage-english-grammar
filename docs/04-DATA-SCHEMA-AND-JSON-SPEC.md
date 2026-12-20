# 04 — Data Schema, TypeScript Contracts & JSON Spec

All application data lives in `src/data/` as static, chunked JSON files. Keeping metadata (`topics.json`, `board-questions/index.json`) separate from heavy content (`lessons/*.json`, `board-questions/<level>/*.json`) ensures the initial JS bundle stays tiny.

---

## 1. Shared Types (`src/lib/types/common.types.ts`)

```typescript
export type ExamLevel = 'jsc' | 'ssc' | 'hsc';

export type CefrLevel = 'A2' | 'B1' | 'B2' | 'C1';

export type EducationBoard =
  | 'dhaka'
  | 'rajshahi'
  | 'chattogram'
  | 'cumilla'
  | 'sylhet'
  | 'barishal'
  | 'dinajpur'
  | 'jashore'
  | 'mymensingh';

export type GrammarCategory =
  'verbs-tenses' | 'parts-of-speech' | 'sentence-structure' | 'cohesion-mechanics';
```

---

## 2. Curriculum & Lesson Types (`src/lib/types/curriculum.types.ts`)

```typescript
import type { CefrLevel, ExamLevel, GrammarCategory } from './common.types';

export interface TopicSummary {
  slug: string; // kebab-case, matches lessons/<slug>.json
  title: string; // e.g. "Right Form of Verbs"
  category: GrammarCategory;
  summary: string; // 1-sentence description for TopicCard
  examLevels: ExamLevel[]; // e.g. ["jsc", "ssc", "hsc"]
  cefr: CefrLevel[]; // e.g. ["B1", "B2"]
  estimatedMinutes: number; // e.g. 12
  ruleCount: number;
  order: number;
}

export interface GrammarExample {
  correct: string;
  incorrect?: string;
  explanation: string;
  banglaHint?: string;
}

export interface LessonRule {
  id: string; // e.g. "rfv-rule-01"
  title: string;
  formula?: string; // e.g. "Subject + had + V3 + before + Subject + V2"
  description: string;
  banglaNote?: string;
  examples: GrammarExample[];
  examTip?: string;
}

export interface MiniQuizItem {
  id: string;
  prompt: string; // e.g. "He ___ (go) to school before I arrived."
  options?: string[]; // Optional MCQ choices
  answer: string; // Exact expected answer
  explanation: string;
}

export interface LessonDetail {
  slug: string;
  title: string;
  category: GrammarCategory;
  examLevels: ExamLevel[];
  cefr: CefrLevel[];
  overview: string;
  rules: LessonRule[];
  miniQuiz: MiniQuizItem[];
}
```

### Example `src/data/topics.json`

```json
{
  "version": 1,
  "topics": [
    {
      "slug": "right-form-of-verbs",
      "title": "Right Form of Verbs",
      "category": "verbs-tenses",
      "summary": "Master tense harmony, modals, conditionals, and subject-verb rules for NCTB gap-filling.",
      "examLevels": ["jsc", "ssc", "hsc"],
      "cefr": ["B1", "B2"],
      "estimatedMinutes": 15,
      "ruleCount": 12,
      "order": 1
    }
  ]
}
```

---

## 3. Board Questions Bank Types (`src/lib/types/board-question.types.ts`)

NCTB Board Questions come in two main formats:

1. **`passage-blanks`**: A paragraph or dialogue with numbered blanks `(a) ____`, `(b) ____` (used in Gap Filling, Prepositions, Right Form of Verbs, Modifiers, Connectors, Suffix-Prefix).
2. **`sentence-items`**: A list of standalone sentences `(a)`, `(b)`, `(c)` (used in Transformation of Sentences, Completing Sentences, Tag Questions, Narration).

```typescript
import type { EducationBoard, ExamLevel } from './common.types';

export type BoardQuestionFormat = 'passage-blanks' | 'sentence-items';

export interface QuestionBlankSolution {
  marker: string; // "(a)", "(b)", etc.
  prompt?: string; // For sentence-items: the original sentence/clause
  clue?: string; // Optional root word or bracketed instruction e.g. "(be)" or "(Negative)"
  answers: string[]; // Accepted answers (primary first, e.g. ["went"] or ["is", "was"])
  explanation: string; // Why this answer is correct
  relatedLessonSlug?: string; // Deep-link to lesson, e.g. "right-form-of-verbs"
}

export interface BoardQuestion {
  id: string; // e.g. "ssc-dhaka-2024-rfv"
  examLevel: ExamLevel;
  board: EducationBoard;
  year: number; // e.g. 2024
  topicSlug: string; // Matches TopicSummary.slug
  questionNumberLabel: string; // e.g. "Q.4 — Right Form of Verbs"
  format: BoardQuestionFormat;
  instruction: string; // Official exam prompt, e.g. "Complete the following text with right forms of the verbs..."
  wordBox?: string[]; // Optional clue box words for "with clues" questions
  passageText?: string; // Used when format === "passage-blanks", with placeholders like "{{a}}"
  items: QuestionBlankSolution[];
}

export interface BoardChunkManifestItem {
  id: string; // e.g. "ssc-2024"
  examLevel: ExamLevel;
  year: number;
  file: string; // Relative path: "ssc/ssc-2024.json"
  questionCount: number;
}
```

### Example `src/data/board-questions/ssc/ssc-2024.json`

```json
{
  "version": 1,
  "questions": [
    {
      "id": "ssc-dhaka-2024-right-form-of-verbs",
      "examLevel": "ssc",
      "board": "dhaka",
      "year": 2024,
      "topicSlug": "right-form-of-verbs",
      "questionNumberLabel": "Q.4 — Right Form of Verbs",
      "format": "passage-blanks",
      "instruction": "Complete the following text with right forms of the verbs given in the box.",
      "wordBox": ["be", "have", "lead", "take", "become"],
      "passageText": "Education {{a}} the backbone of a nation. No nation can {{b}} prosperity without education.",
      "items": [
        {
          "marker": "(a)",
          "clue": "be",
          "answers": ["is"],
          "explanation": "Universal truth / general fact takes Present Indefinite tense; 'Education' is singular uncountable, so 'is'.",
          "relatedLessonSlug": "right-form-of-verbs"
        },
        {
          "marker": "(b)",
          "clue": "have",
          "answers": ["have", "attain"],
          "explanation": "After modal auxiliary 'can', always use the base form (V1) of the verb.",
          "relatedLessonSlug": "right-form-of-verbs"
        }
      ]
    }
  ]
}
```

---

## 4. Tag Questions Dedicated Schema (`tag-questions.json` & `ssc/tag-questions.json`)

For the **Tag Questions** module, rules, board-question examples, and exercises are linked dynamically by ID so there is zero duplication:

```typescript
export type TagRuleKind = 'rule' | 'trap';

export interface TagRule {
  id: string; // "rule-1" .. "rule-7" | "trap-1" .. "trap-3"
  kind: TagRuleKind;
  number: number;
  title: string;
  summary: string;
  formula?: string;
  highlights?: string[]; // e.g. ["am not = ain't/aren't", "shall not = shan't"]
  banglaNote?: string;
  boardExampleIds: string[]; // References TagBoardItem.id in ssc/tag-questions.json
}

export interface TagExerciseItem {
  id: string;
  ruleId: string; // Links to TagRule.id
  statement: string;
  answers: string[]; // All accepted tag answers
  explanation: string;
}

export interface TagBoardItem {
  id: string; // e.g. "ssc-2026-dhaka-a"
  year: number; // 2007..2026
  board: string; // "Dhaka" | "Rajshahi" | ... | "All Board"
  label: string; // "a".."g"
  statement: string;
  answer: string; // Display string e.g. "will you? / won't you?"
  answers: string[]; // Normalized accepted answers
  ruleIds?: string[]; // Optional linked Rule/Trap IDs
}
```

---

## 5. Build-Time Data Validation (`scripts/validate-data.ts`)

Run `npm run validate:data` before every build/commit:

1. Verifies `topics.json` has unique `slug`s and valid `examLevels`/`cefr` values.
2. Verifies every `slug` in `topics.json` has a matching `src/data/lessons/<slug>.json`.
3. Verifies every `BoardQuestion` has unique `id`, valid `board`/`year`/`topicSlug`, and every `{{marker}}` in `passageText` matches an entry in `items`.
4. Fails the build with a clear error message if any JSON file is malformed or has broken references.
