<script lang="ts">
  import { CheckCircle2, Eye, RotateCcw, XCircle } from '@lucide/svelte';
  import AppBadge from '@components/ui/AppBadge.svelte';
  import AppButton from '@components/ui/AppButton.svelte';
  import AppCard from '@components/ui/AppCard.svelte';
  import AppInput from '@components/ui/AppInput.svelte';
  import AppSelect, { type SelectOption } from '@components/ui/AppSelect.svelte';
  import AppSkeleton from '@components/ui/AppSkeleton.svelte';
  import EmptyState from '@components/ui/EmptyState.svelte';
  import { router } from '@lib/router/router.svelte';
  import { filterExercisesByRule, loadTagLesson } from '@lib/services/tag-lesson.service';
  import { progress } from '@lib/state/progress.svelte';
  import type { TagExerciseItem, TagRule } from '@lib/types/tag-question.types';
  import { isTagAnswerCorrect } from '@lib/utils/answer-matcher';

  interface ExerciseState {
    input: string;
    status: 'idle' | 'correct' | 'incorrect' | 'revealed';
  }

  const QUICK_TAGS = [
    "isn't it?",
    "aren't I?",
    "don't they?",
    "doesn't it?",
    "didn't he?",
    'shall we?',
    'will you?',
    'can it?',
  ] as const;

  let loading = $state(true);
  let rules = $state<TagRule[]>([]);
  let allExercises = $state<TagExerciseItem[]>([]);
  let selectedRuleId = $state<string>(router.query['rule'] ?? 'all');
  let statesById = $state<Record<string, ExerciseState>>({});

  $effect(() => {
    const queryRule = router.query['rule'];
    if (queryRule) {
      selectedRuleId = queryRule;
    }
  });

  $effect(() => {
    let cancelled = false;
    loadTagLesson().then((lesson) => {
      if (!cancelled) {
        rules = lesson.rules;
        allExercises = lesson.exercises;
        loading = false;
      }
    });
    return () => {
      cancelled = true;
    };
  });

  const ruleOptions = $derived<SelectOption[]>([
    { value: 'all', label: 'All Rules & Traps' },
    ...rules.map((r) => ({
      value: r.id,
      label: `${r.kind === 'trap' ? 'Trap' : 'Rule'} ${r.number}: ${r.title}`,
    })),
  ]);

  const ruleLookup = $derived.by(() => {
    const map = new Map<string, TagRule>();
    for (const r of rules) {
      map.set(r.id, r);
    }
    return map;
  });

  const visibleExercises = $derived(filterExercisesByRule(allExercises, selectedRuleId));

  const sessionStats = $derived.by(() => {
    let answered = 0;
    let correct = 0;
    for (const ex of visibleExercises) {
      const st = statesById[ex.id];
      if (st && st.status !== 'idle') {
        answered += 1;
        if (st.status === 'correct') {
          correct += 1;
        }
      }
    }
    const percent =
      visibleExercises.length > 0 ? Math.round((answered / visibleExercises.length) * 100) : 0;
    return { answered, correct, total: visibleExercises.length, percent };
  });

  function getState(id: string): ExerciseState {
    return statesById[id] ?? { input: '', status: 'idle' };
  }

  function updateInput(id: string, value: string): void {
    const prev = getState(id);
    statesById = {
      ...statesById,
      [id]: { ...prev, input: value, status: 'idle' },
    };
  }

  function applyQuickTag(ex: TagExerciseItem, tag: string): void {
    updateInput(ex.id, tag);
    checkAnswer(ex);
  }

  function checkAnswer(ex: TagExerciseItem): void {
    const current = getState(ex.id);
    if (!current.input.trim()) {
      return;
    }
    const ok = isTagAnswerCorrect(current.input, ex.answers);
    statesById = {
      ...statesById,
      [ex.id]: { ...current, status: ok ? 'correct' : 'incorrect' },
    };
    progress.recordAttempt(ex.id, ok);
  }

  function revealAnswer(ex: TagExerciseItem): void {
    statesById = {
      ...statesById,
      [ex.id]: { input: ex.answers[0] ?? '', status: 'revealed' },
    };
  }

  function resetSession(): void {
    statesById = {};
  }
</script>

<div class="space-y-5">
  <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h2 class="text-xl font-bold text-[var(--mc-text-primary)]">Tag Questions Exercises</h2>
      <p class="mt-0.5 text-sm text-[var(--mc-text-secondary)]">
        Type the tag or tap a quick suggestion chip below.
      </p>
    </div>

    <div class="flex items-center gap-2">
      <AppBadge tone="accent">
        Score: {sessionStats.correct}/{sessionStats.total}
      </AppBadge>
      <AppButton variant="outline" size="sm" onclick={resetSession}>
        <RotateCcw class="h-3.5 w-3.5" />
        Reset
      </AppButton>
    </div>
  </div>

  {#if loading}
    <div class="space-y-4">
      <AppSkeleton lines={3} />
      <AppSkeleton lines={3} />
    </div>
  {:else}
    <AppCard padding="sm" class="space-y-3">
      <AppSelect
        id="exercise-rule-filter"
        label="Filter by Rule or Trap"
        bind:value={selectedRuleId}
        options={ruleOptions}
      />

      <div>
        <div
          class="mb-1 flex items-center justify-between text-xs font-medium text-[var(--mc-text-muted)]"
        >
          <span>Session Progress</span>
          <span>{sessionStats.answered} / {sessionStats.total} answered</span>
        </div>
        <div class="h-2 w-full overflow-hidden rounded-full bg-[var(--mc-surface-elevated)]">
          <div
            class="h-full rounded-full bg-[var(--mc-accent-primary)] transition-all duration-300"
            style={`width: ${sessionStats.percent}%`}
          ></div>
        </div>
      </div>
    </AppCard>

    {#if visibleExercises.length === 0}
      <EmptyState
        title="No exercises match this filter"
        description="Try selecting All Rules & Traps to practice every question."
        actionLabel="Show All Exercises"
        onAction={() => (selectedRuleId = 'all')}
      />
    {:else}
      <div class="space-y-4">
        {#each visibleExercises as ex, index (ex.id)}
          <AppCard>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold text-[var(--mc-text-muted)]">
                Exercise {index + 1} of {visibleExercises.length}
              </span>
              {#if ruleLookup.get(ex.ruleId)}
                <button
                  type="button"
                  onclick={() => router.navigate('/rules', { rule: ex.ruleId })}
                  class="cursor-pointer"
                >
                  <AppBadge
                    tone={ruleLookup.get(ex.ruleId)?.kind === 'trap' ? 'warning' : 'neutral'}
                  >
                    {ruleLookup.get(ex.ruleId)?.kind === 'trap'
                      ? `Trap ${ruleLookup.get(ex.ruleId)?.number}`
                      : `Rule ${ruleLookup.get(ex.ruleId)?.number}`}
                  </AppBadge>
                </button>
              {/if}
            </div>

            <p class="mt-2.5 text-base leading-relaxed font-medium text-[var(--mc-text-primary)]">
              {ex.statement}
              <span class="font-semibold text-[var(--mc-accent-primary)]">______?</span>
            </p>

            <div class="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
              <div class="flex-1">
                <AppInput
                  id={`ex-input-${ex.id}`}
                  value={getState(ex.id).input}
                  placeholder="Type tag answer..."
                  oninput={(e) => {
                    const target = e.currentTarget as HTMLInputElement;
                    updateInput(ex.id, target.value);
                  }}
                  onkeydown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      checkAnswer(ex);
                    }
                  }}
                />
              </div>
              <div class="flex gap-2">
                <AppButton size="sm" onclick={() => checkAnswer(ex)}>Check</AppButton>
                <AppButton size="sm" variant="outline" onclick={() => revealAnswer(ex)}>
                  <Eye class="h-4 w-4" />
                  Reveal
                </AppButton>
              </div>
            </div>

            <!-- Mobile-First Quick Tap Tag Suggestions -->
            <div class="mt-2.5 flex snap-x gap-1.5 overflow-x-auto pb-1">
              {#each QUICK_TAGS as tag (tag)}
                <button
                  type="button"
                  onclick={() => applyQuickTag(ex, tag)}
                  class="min-h-8 shrink-0 snap-start cursor-pointer rounded-full border border-[var(--mc-border-subtle)] bg-[var(--mc-surface-elevated)]/70 px-2.5 py-1 text-xs font-medium text-[var(--mc-text-secondary)] hover:border-[var(--mc-accent-primary)] hover:text-[var(--mc-accent-primary)]"
                >
                  {tag}
                </button>
              {/each}
            </div>

            {#if getState(ex.id).status === 'correct'}
              <div
                class="mt-3 flex items-start gap-2 rounded-[var(--mc-radius-md)] bg-[var(--mc-success-bg)] px-3.5 py-2.5 text-sm text-[var(--mc-success-text)]"
              >
                <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <span class="font-bold">Correct!</span>
                  <span class="ml-1">{ex.explanation}</span>
                </div>
              </div>
            {:else if getState(ex.id).status === 'incorrect'}
              <div
                class="mt-3 flex items-start gap-2 rounded-[var(--mc-radius-md)] bg-[var(--mc-error-bg)] px-3.5 py-2.5 text-sm text-[var(--mc-error-text)]"
              >
                <XCircle class="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <span class="font-bold">Not quite.</span>
                  <span class="ml-1">
                    Accepted: <strong>{ex.answers.join(' / ')}</strong> — {ex.explanation}
                  </span>
                </div>
              </div>
            {:else if getState(ex.id).status === 'revealed'}
              <div
                class="mt-3 rounded-[var(--mc-radius-md)] bg-[var(--mc-surface-elevated)] px-3.5 py-2.5 text-sm text-[var(--mc-text-secondary)]"
              >
                <span class="font-bold text-[var(--mc-text-primary)]">
                  Answer: {ex.answers.join(' / ')}
                </span>
                <p class="mt-1">{ex.explanation}</p>
              </div>
            {/if}
          </AppCard>
        {/each}
      </div>
    {/if}
  {/if}
</div>
