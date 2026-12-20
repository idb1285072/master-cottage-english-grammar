<script lang="ts">
  import {
    Bookmark,
    CheckCircle2,
    Eye,
    RotateCcw,
    SlidersHorizontal,
    XCircle,
  } from '@lucide/svelte';
  import AppBadge from '@components/ui/AppBadge.svelte';
  import AppButton from '@components/ui/AppButton.svelte';
  import AppCard from '@components/ui/AppCard.svelte';
  import AppChip from '@components/ui/AppChip.svelte';
  import AppInput from '@components/ui/AppInput.svelte';
  import AppSelect, { type SelectOption } from '@components/ui/AppSelect.svelte';
  import AppSkeleton from '@components/ui/AppSkeleton.svelte';
  import EmptyState from '@components/ui/EmptyState.svelte';
  import { router } from '@lib/router/router.svelte';
  import {
    filterTagBoardQuestions,
    getAvailableBoards,
    getAvailableYears,
    groupIntoBoardSets,
    loadSscTagQuestions,
  } from '@lib/services/board-bank.service';
  import { loadTagLesson } from '@lib/services/tag-lesson.service';
  import { preferences } from '@lib/state/preferences.svelte';
  import { progress } from '@lib/state/progress.svelte';
  import type { EducationBoard } from '@lib/types/common.types';
  import type { TagBoardItem, TagRule } from '@lib/types/tag-question.types';
  import { isTagAnswerCorrect } from '@lib/utils/answer-matcher';
  import { debounce } from '@lib/utils/debounce';

  type ViewMode = 'sets' | 'items';

  interface PracticeItemState {
    input: string;
    status: 'idle' | 'correct' | 'incorrect';
  }

  const QUICK_YEARS = ['all', '2026', '2025', '2024', '2023', '2022'] as const;

  let loading = $state(true);
  let allQuestions = $state<readonly TagBoardItem[]>([]);
  let rules = $state<TagRule[]>([]);

  let selectedYear = $state<string>('all');
  let selectedBoard = $state<string>('all');
  let selectedRule = $state<string>(router.query['rule'] ?? 'all');
  let searchInput = $state<string>('');
  let debouncedSearch = $state<string>('');
  let viewMode = $state<ViewMode>('sets');
  let pageLimit = $state<number>(15);
  let filtersExpandedMobile = $state<boolean>(false);

  let revealedIds = $state<Record<string, boolean>>({});
  let practiceStates = $state<Record<string, PracticeItemState>>({});

  $effect(() => {
    const queryRule = router.query['rule'];
    if (queryRule) {
      selectedRule = queryRule;
    }
  });

  $effect(() => {
    let cancelled = false;
    Promise.all([loadSscTagQuestions(), loadTagLesson()]).then(([questions, lesson]) => {
      if (!cancelled) {
        allQuestions = questions;
        rules = lesson.rules;
        loading = false;
      }
    });
    return () => {
      cancelled = true;
    };
  });

  const applySearch = debounce((val: string) => {
    debouncedSearch = val;
    pageLimit = 15;
  }, 250);

  const activeFilterCount = $derived(
    (selectedYear !== 'all' ? 1 : 0) +
      (selectedBoard !== 'all' ? 1 : 0) +
      (selectedRule !== 'all' ? 1 : 0) +
      (debouncedSearch.trim().length > 0 ? 1 : 0),
  );

  const yearOptions = $derived<SelectOption[]>([
    { value: 'all', label: 'All Years (2007–2026)' },
    ...getAvailableYears(allQuestions).map((y) => ({ value: String(y), label: String(y) })),
  ]);

  const boardOptions = $derived<SelectOption[]>([
    { value: 'all', label: 'All Boards' },
    ...getAvailableBoards(allQuestions).map((b) => ({ value: b, label: b })),
  ]);

  const ruleOptions = $derived<SelectOption[]>([
    { value: 'all', label: 'All Rules & Traps' },
    ...rules.map((r) => ({
      value: r.id,
      label: `${r.kind === 'trap' ? 'Trap' : 'Rule'} ${r.number}`,
    })),
  ]);

  const ruleLookup = $derived.by(() => {
    const map = new Map<string, TagRule>();
    for (const r of rules) {
      map.set(r.id, r);
    }
    return map;
  });

  const filteredQuestions = $derived(
    filterTagBoardQuestions(allQuestions, {
      year: selectedYear === 'all' ? 'all' : Number(selectedYear),
      board: selectedBoard === 'all' ? 'all' : (selectedBoard as EducationBoard),
      ruleId: selectedRule,
      searchQuery: debouncedSearch,
    }),
  );

  const groupedSets = $derived(groupIntoBoardSets(filteredQuestions));
  const visibleSets = $derived(groupedSets.slice(0, pageLimit));
  const visibleItems = $derived(filteredQuestions.slice(0, pageLimit * 2));

  function resetFilters(): void {
    selectedYear = 'all';
    selectedBoard = 'all';
    selectedRule = 'all';
    searchInput = '';
    debouncedSearch = '';
    pageLimit = 15;
  }

  function getPracticeState(id: string): PracticeItemState {
    return practiceStates[id] ?? { input: '', status: 'idle' };
  }

  function isSetAllRevealed(items: readonly TagBoardItem[]): boolean {
    return items.every((i) => revealedIds[i.id]);
  }

  function getSetPracticeSummary(items: readonly TagBoardItem[]): {
    checked: number;
    correct: number;
  } {
    let checked = 0;
    let correct = 0;
    for (const item of items) {
      const st = practiceStates[item.id];
      if (st && st.status !== 'idle') {
        checked += 1;
        if (st.status === 'correct') {
          correct += 1;
        }
      }
    }
    return { checked, correct };
  }

  function toggleReveal(id: string): void {
    revealedIds = { ...revealedIds, [id]: !revealedIds[id] };
  }

  function revealSet(items: readonly TagBoardItem[], show: boolean): void {
    const next = { ...revealedIds };
    for (const item of items) {
      next[item.id] = show;
    }
    revealedIds = next;
  }

  function updatePracticeInput(id: string, value: string): void {
    practiceStates = {
      ...practiceStates,
      [id]: { input: value, status: 'idle' },
    };
  }

  function checkPracticeItem(item: TagBoardItem): void {
    const st = practiceStates[item.id];
    if (!st || !st.input.trim()) {
      return;
    }
    const ok = isTagAnswerCorrect(st.input, item.answers);
    practiceStates = {
      ...practiceStates,
      [item.id]: { input: st.input, status: ok ? 'correct' : 'incorrect' },
    };
    progress.recordAttempt(item.id, ok);
  }
</script>

<div class="space-y-4">
  <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h2 class="text-xl font-bold text-[var(--mc-text-primary)]">SSC Board Questions Bank</h2>
      <p class="mt-0.5 text-sm text-[var(--mc-text-secondary)]">
        {filteredQuestions.length} matching questions across {groupedSets.length} board sets
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-2">
      <AppChip
        active={preferences.studyMode === 'study'}
        onclick={() => preferences.setStudyMode('study')}
      >
        Study Mode
      </AppChip>
      <AppChip
        active={preferences.studyMode === 'practice'}
        onclick={() => preferences.setStudyMode('practice')}
      >
        Practice Mode
      </AppChip>
    </div>
  </div>

  {#if loading}
    <div class="space-y-4">
      <AppSkeleton lines={4} />
      <AppSkeleton lines={4} />
    </div>
  {:else}
    <!-- Mobile Quick Year Chips + Filter Toggle -->
    <div class="flex items-center justify-between gap-2 md:hidden">
      <div class="flex snap-x gap-1.5 overflow-x-auto pb-1">
        {#each QUICK_YEARS as yr (yr)}
          <AppChip
            active={selectedYear === yr}
            onclick={() => {
              selectedYear = yr;
              pageLimit = 15;
            }}
          >
            {yr === 'all' ? 'All Years' : yr}
          </AppChip>
        {/each}
      </div>
      <AppButton
        variant="outline"
        size="sm"
        class="shrink-0"
        onclick={() => (filtersExpandedMobile = !filtersExpandedMobile)}
      >
        <SlidersHorizontal class="h-3.5 w-3.5" />
        Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
      </AppButton>
    </div>

    <AppCard
      padding="sm"
      class={`${filtersExpandedMobile ? 'block' : 'hidden'} space-y-3 md:block`}
    >
      <div class="grid gap-3 sm:grid-cols-3">
        <AppSelect
          id="filter-year"
          label="Year"
          bind:value={selectedYear}
          options={yearOptions}
          onchange={() => (pageLimit = 15)}
        />
        <AppSelect
          id="filter-board"
          label="Education Board"
          bind:value={selectedBoard}
          options={boardOptions}
          onchange={() => (pageLimit = 15)}
        />
        <AppSelect
          id="filter-rule"
          label="Rule / Trap"
          bind:value={selectedRule}
          options={ruleOptions}
          onchange={() => (pageLimit = 15)}
        />
      </div>

      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div class="flex-1">
          <AppInput
            id="board-search"
            type="search"
            label="Search statements or answers"
            placeholder="e.g. hardly, let's, mother rose, Dhaka..."
            value={searchInput}
            oninput={(e) => {
              const val = (e.currentTarget as HTMLInputElement).value;
              searchInput = val;
              applySearch(val);
            }}
          />
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <AppChip active={viewMode === 'sets'} onclick={() => (viewMode = 'sets')}>
            Board Sets
          </AppChip>
          <AppChip active={viewMode === 'items'} onclick={() => (viewMode = 'items')}>
            Individual
          </AppChip>
          {#if activeFilterCount > 0}
            <AppButton variant="ghost" size="sm" onclick={resetFilters}>
              <RotateCcw class="h-3.5 w-3.5" />
              Reset
            </AppButton>
          {/if}
        </div>
      </div>
    </AppCard>

    {#if filteredQuestions.length === 0}
      <EmptyState
        title="No Board Questions found"
        description="Try clearing your search or selecting All Years / All Boards."
        actionLabel="Reset All Filters"
        onAction={resetFilters}
      />
    {:else if viewMode === 'sets'}
      <div class="space-y-4">
        {#each visibleSets as set (set.key)}
          <AppCard>
            <div
              class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--mc-border-subtle)] pb-3"
            >
              <div class="flex items-center gap-2">
                <AppBadge tone="accent">{set.board} Board</AppBadge>
                <AppBadge tone="neutral">{set.year}</AppBadge>
                <span class="text-xs font-medium text-[var(--mc-text-muted)]">
                  {set.items.length} items
                </span>
              </div>

              {#if preferences.studyMode === 'study'}
                <AppButton
                  variant="outline"
                  size="sm"
                  onclick={() => revealSet(set.items, !isSetAllRevealed(set.items))}
                >
                  <Eye class="h-3.5 w-3.5" />
                  {isSetAllRevealed(set.items) ? 'Hide All' : 'Show All'}
                </AppButton>
              {:else if getSetPracticeSummary(set.items).checked > 0}
                <AppBadge tone="success">
                  Score: {getSetPracticeSummary(set.items).correct}/{set.items.length}
                </AppBadge>
              {/if}
            </div>

            <div class="mt-3 divide-y divide-[var(--mc-border-subtle)]">
              {#each set.items as item (item.id)}
                <div class="py-3 first:pt-1 last:pb-1">
                  <div class="flex items-start justify-between gap-2">
                    <p class="text-sm leading-relaxed text-[var(--mc-text-primary)] sm:text-base">
                      <span class="mr-1.5 font-bold text-[var(--mc-accent-primary)]">
                        ({item.label})
                      </span>
                      {item.statement}
                      {#if preferences.studyMode === 'study'}
                        <button
                          type="button"
                          onclick={() => toggleReveal(item.id)}
                          class="ml-1 inline cursor-pointer rounded bg-[var(--mc-surface-elevated)] px-2 py-0.5 font-semibold text-[var(--mc-accent-primary)] hover:bg-[var(--mc-accent-soft)]"
                        >
                          {revealedIds[item.id] ? item.answer : '______?'}
                        </button>
                      {/if}
                    </p>

                    <button
                      type="button"
                      aria-label={progress.isBookmarked(item.id)
                        ? 'Remove bookmark'
                        : 'Bookmark question'}
                      onclick={() => progress.toggleBookmark(item.id)}
                      class="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--mc-text-muted)] hover:bg-[var(--mc-surface-elevated)]"
                    >
                      <Bookmark
                        class={progress.isBookmarked(item.id)
                          ? 'h-4 w-4 fill-[var(--mc-accent-primary)] text-[var(--mc-accent-primary)]'
                          : 'h-4 w-4'}
                      />
                    </button>
                  </div>

                  {#if preferences.studyMode === 'practice'}
                    <div class="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
                      <div class="flex-1">
                        <AppInput
                          id={`bb-${item.id}`}
                          value={getPracticeState(item.id).input}
                          placeholder="Type tag answer..."
                          oninput={(e) =>
                            updatePracticeInput(
                              item.id,
                              (e.currentTarget as HTMLInputElement).value,
                            )}
                          onkeydown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              checkPracticeItem(item);
                            }
                          }}
                        />
                      </div>
                      <div class="flex items-center gap-2">
                        <AppButton size="sm" onclick={() => checkPracticeItem(item)}>
                          Check
                        </AppButton>
                        {#if getPracticeState(item.id).status === 'correct'}
                          <span
                            class="inline-flex items-center gap-1 text-xs font-bold text-[var(--mc-success-text)]"
                          >
                            <CheckCircle2 class="h-4 w-4" />
                            Correct
                          </span>
                        {:else if getPracticeState(item.id).status === 'incorrect'}
                          <span
                            class="inline-flex items-center gap-1 text-xs font-bold text-[var(--mc-error-text)]"
                          >
                            <XCircle class="h-4 w-4" />
                            {item.answer}
                          </span>
                        {/if}
                      </div>
                    </div>
                  {/if}

                  <div class="mt-1.5 flex flex-wrap gap-1.5">
                    {#each item.ruleIds as rId (rId)}
                      {#if ruleLookup.get(rId)}
                        <button
                          type="button"
                          onclick={() => router.navigate('/rules', { rule: rId })}
                          class="cursor-pointer rounded-[var(--mc-radius-full)] bg-[var(--mc-surface-elevated)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--mc-text-secondary)] hover:text-[var(--mc-accent-primary)]"
                        >
                          {ruleLookup.get(rId)?.kind === 'trap'
                            ? `Trap ${ruleLookup.get(rId)?.number}`
                            : `Rule ${ruleLookup.get(rId)?.number}`}
                        </button>
                      {/if}
                    {/each}
                  </div>
                </div>
              {/each}
            </div>
          </AppCard>
        {/each}
      </div>

      {#if visibleSets.length < groupedSets.length}
        <div class="flex justify-center pt-2">
          <AppButton variant="outline" onclick={() => (pageLimit += 15)}>
            Load More Board Sets ({groupedSets.length - visibleSets.length} remaining)
          </AppButton>
        </div>
      {/if}
    {:else}
      <div class="space-y-3">
        {#each visibleItems as item (item.id)}
          <AppCard padding="sm">
            <div class="flex items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <AppBadge tone="accent">{item.board} {item.year}</AppBadge>
                <AppBadge tone="neutral">({item.label})</AppBadge>
              </div>
              <button
                type="button"
                aria-label={progress.isBookmarked(item.id)
                  ? 'Remove bookmark'
                  : 'Bookmark question'}
                onclick={() => progress.toggleBookmark(item.id)}
                class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--mc-text-muted)] hover:bg-[var(--mc-surface-elevated)]"
              >
                <Bookmark
                  class={progress.isBookmarked(item.id)
                    ? 'h-4 w-4 fill-[var(--mc-accent-primary)] text-[var(--mc-accent-primary)]'
                    : 'h-4 w-4'}
                />
              </button>
            </div>

            <p class="mt-2 text-sm leading-relaxed text-[var(--mc-text-primary)] sm:text-base">
              {item.statement}
              {#if preferences.studyMode === 'study'}
                <button
                  type="button"
                  onclick={() => toggleReveal(item.id)}
                  class="ml-1 cursor-pointer rounded bg-[var(--mc-surface-elevated)] px-2 py-0.5 font-semibold text-[var(--mc-accent-primary)]"
                >
                  {revealedIds[item.id] ? item.answer : '______?'}
                </button>
              {/if}
            </p>

            {#if preferences.studyMode === 'practice'}
              <div class="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                <div class="flex-1">
                  <AppInput
                    id={`flat-${item.id}`}
                    value={getPracticeState(item.id).input}
                    placeholder="Type tag answer..."
                    oninput={(e) =>
                      updatePracticeInput(item.id, (e.currentTarget as HTMLInputElement).value)}
                    onkeydown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        checkPracticeItem(item);
                      }
                    }}
                  />
                </div>
                <div class="flex items-center gap-2">
                  <AppButton size="sm" onclick={() => checkPracticeItem(item)}>Check</AppButton>
                  {#if getPracticeState(item.id).status === 'correct'}
                    <AppBadge tone="success">Correct</AppBadge>
                  {:else if getPracticeState(item.id).status === 'incorrect'}
                    <AppBadge tone="error">{item.answer}</AppBadge>
                  {/if}
                </div>
              </div>
            {/if}

            <div class="mt-2 flex flex-wrap gap-1.5">
              {#each item.ruleIds as rId (rId)}
                {#if ruleLookup.get(rId)}
                  <button
                    type="button"
                    onclick={() => router.navigate('/rules', { rule: rId })}
                    class="cursor-pointer rounded-[var(--mc-radius-full)] bg-[var(--mc-surface-elevated)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--mc-text-secondary)] hover:text-[var(--mc-accent-primary)]"
                  >
                    {ruleLookup.get(rId)?.kind === 'trap'
                      ? `Trap ${ruleLookup.get(rId)?.number}`
                      : `Rule ${ruleLookup.get(rId)?.number}`}
                  </button>
                {/if}
              {/each}
            </div>
          </AppCard>
        {/each}
      </div>

      {#if visibleItems.length < filteredQuestions.length}
        <div class="flex justify-center pt-2">
          <AppButton variant="outline" onclick={() => (pageLimit += 15)}>
            Load More Questions ({filteredQuestions.length - visibleItems.length} remaining)
          </AppButton>
        </div>
      {/if}
    {/if}
  {/if}
</div>
