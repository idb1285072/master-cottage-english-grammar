<script lang="ts">
  import { Bookmark, CheckCircle2, Eye, GraduationCap, Lightbulb } from '@lucide/svelte';
  import AppBadge from '@components/ui/AppBadge.svelte';
  import AppButton from '@components/ui/AppButton.svelte';
  import AppCard from '@components/ui/AppCard.svelte';
  import AppChip from '@components/ui/AppChip.svelte';
  import AppSkeleton from '@components/ui/AppSkeleton.svelte';
  import { router } from '@lib/router/router.svelte';
  import { getRulesWithBoardExamples } from '@lib/services/tag-lesson.service';
  import { progress } from '@lib/state/progress.svelte';
  import type { TagBoardItem, TagRule } from '@lib/types/tag-question.types';

  type RuleFilter = 'all' | 'rule' | 'trap';

  let filter = $state<RuleFilter>('all');
  let revealedExamples = $state<Record<string, boolean>>({});
  let loading = $state(true);
  let ruleGroups = $state<Array<{ rule: TagRule; examples: TagBoardItem[] }>>([]);
  let highlightedRuleId = $state<string | null>(router.query['rule'] ?? null);

  $effect(() => {
    let cancelled = false;
    getRulesWithBoardExamples().then((data) => {
      if (!cancelled) {
        ruleGroups = data;
        loading = false;
      }
    });
    return () => {
      cancelled = true;
    };
  });

  $effect(() => {
    const targetId = router.query['rule'];
    if (!loading && targetId) {
      highlightedRuleId = targetId;
      filter = 'all';
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });

  const filteredGroups = $derived(
    filter === 'all' ? ruleGroups : ruleGroups.filter((g) => g.rule.kind === filter),
  );

  function jumpToRule(ruleId: string): void {
    highlightedRuleId = ruleId;
    document.getElementById(ruleId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function toggleExample(id: string): void {
    revealedExamples = {
      ...revealedExamples,
      [id]: !revealedExamples[id],
    };
  }

  function toggleAllRuleExamples(examples: readonly TagBoardItem[], show: boolean): void {
    const next = { ...revealedExamples };
    for (const ex of examples) {
      next[ex.id] = show;
    }
    revealedExamples = next;
  }

  function areAllExamplesShown(examples: readonly TagBoardItem[]): boolean {
    return examples.length > 0 && examples.every((ex) => Boolean(revealedExamples[ex.id]));
  }
</script>

<div class="space-y-4">
  <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h2 class="text-xl font-bold text-[var(--mc-text-primary)]">
        Tag Questions: Rules &amp; Traps
      </h2>
      <p class="mt-0.5 text-sm text-[var(--mc-text-secondary)]">
        7 core rules and 3 SSC exam traps with real Board Question examples.
      </p>
    </div>

    <div class="flex gap-2 overflow-x-auto pb-1">
      <AppChip active={filter === 'all'} onclick={() => (filter = 'all')}>
        All ({ruleGroups.length})
      </AppChip>
      <AppChip active={filter === 'rule'} onclick={() => (filter = 'rule')}>Rules (7)</AppChip>
      <AppChip active={filter === 'trap'} onclick={() => (filter = 'trap')}>Traps (3)</AppChip>
    </div>
  </div>

  {#if loading}
    <div class="space-y-4">
      <AppSkeleton lines={4} />
      <AppSkeleton lines={4} />
    </div>
  {:else}
    <!-- Sticky Mobile-First Quick Jump Bar -->
    <div
      class="sticky top-14 z-20 -mx-4 border-y border-[var(--mc-border-subtle)] bg-[var(--mc-surface-canvas)]/95 px-4 py-2 backdrop-blur-sm md:mx-0 md:rounded-[var(--mc-radius-md)] md:border"
    >
      <div class="flex snap-x gap-1.5 overflow-x-auto">
        {#each filteredGroups as { rule } (rule.id)}
          <button
            type="button"
            onclick={() => jumpToRule(rule.id)}
            class={`min-h-8 shrink-0 snap-start cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
              highlightedRuleId === rule.id
                ? 'bg-[var(--mc-accent-primary)] text-white'
                : 'bg-[var(--mc-surface-card)] text-[var(--mc-text-secondary)] ring-1 ring-[var(--mc-border-subtle)] hover:text-[var(--mc-text-primary)]'
            }`}
          >
            {rule.kind === 'trap' ? `Trap ${rule.number}` : `Rule ${rule.number}`}
          </button>
        {/each}
      </div>
    </div>

    <div class="space-y-5">
      {#each filteredGroups as { rule, examples } (rule.id)}
        <AppCard
          id={rule.id}
          class={`scroll-mt-28 transition-shadow ${
            highlightedRuleId === rule.id ? 'ring-2 ring-[var(--mc-accent-primary)]' : ''
          }`}
        >
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <AppBadge tone={rule.kind === 'trap' ? 'warning' : 'accent'}>
                {rule.kind === 'trap' ? `Trap ${rule.number}` : `Rule ${rule.number}`}
              </AppBadge>
              {#if progress.isRuleMastered(rule.id)}
                <AppBadge tone="success">Mastered</AppBadge>
              {/if}
            </div>

            <div class="flex items-center gap-1.5">
              <AppButton
                variant={progress.isRuleMastered(rule.id) ? 'secondary' : 'outline'}
                size="sm"
                onclick={() => progress.toggleRuleMastered(rule.id)}
              >
                <CheckCircle2 class="h-4 w-4" />
                {progress.isRuleMastered(rule.id) ? 'Mastered' : 'Mark Mastered'}
              </AppButton>
              <button
                type="button"
                aria-label={progress.isBookmarked(rule.id) ? 'Remove bookmark' : 'Bookmark rule'}
                onclick={() => progress.toggleBookmark(rule.id)}
                class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--mc-radius-md)] border border-[var(--mc-border-subtle)] text-[var(--mc-text-secondary)] hover:bg-[var(--mc-surface-elevated)]"
              >
                <Bookmark
                  class={progress.isBookmarked(rule.id)
                    ? 'h-4 w-4 fill-[var(--mc-accent-primary)] text-[var(--mc-accent-primary)]'
                    : 'h-4 w-4'}
                />
              </button>
            </div>
          </div>

          <h3 class="mt-3 text-lg font-bold text-[var(--mc-text-primary)]">{rule.title}</h3>
          <p class="mt-1.5 text-sm leading-relaxed text-[var(--mc-text-secondary)]">
            {rule.summary}
          </p>

          {#if rule.formula}
            <div
              class="mt-3 rounded-[var(--mc-radius-md)] bg-[var(--mc-surface-formula)] px-3.5 py-2.5 font-mono text-xs font-semibold text-[var(--mc-accent-primary)] sm:text-sm"
            >
              {rule.formula}
            </div>
          {/if}

          {#if rule.highlights && rule.highlights.length > 0}
            <ul class="mt-3 space-y-1.5 pl-4 text-sm text-[var(--mc-text-primary)]">
              {#each rule.highlights as item (item)}
                <li class="leading-relaxed">{item}</li>
              {/each}
            </ul>
          {/if}

          {#if rule.banglaNote}
            <div
              class="mt-3 flex items-start gap-2 rounded-[var(--mc-radius-md)] bg-[var(--mc-warning-bg)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--mc-warning-text)]"
            >
              <Lightbulb class="mt-0.5 h-4 w-4 shrink-0" />
              <span>{rule.banglaNote}</span>
            </div>
          {/if}

          {#if examples.length > 0}
            <div class="mt-4 border-t border-[var(--mc-border-subtle)] pt-3.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-xs font-bold tracking-wide text-[var(--mc-text-muted)] uppercase">
                  Examples from SSC Board Questions ({examples.length})
                </div>
                <button
                  type="button"
                  onclick={() => toggleAllRuleExamples(examples, !areAllExamplesShown(examples))}
                  class="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--mc-accent-primary)] hover:underline"
                >
                  <Eye class="h-3.5 w-3.5" />
                  {areAllExamplesShown(examples) ? 'Hide All' : 'Reveal All'}
                </button>
              </div>
              <div class="mt-2.5 space-y-2">
                {#each examples as ex (ex.id)}
                  <button
                    type="button"
                    onclick={() => toggleExample(ex.id)}
                    class="flex w-full cursor-pointer flex-col items-start justify-between gap-2 rounded-[var(--mc-radius-md)] border border-[var(--mc-border-subtle)] bg-[var(--mc-surface-elevated)]/60 px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--mc-surface-elevated)] sm:flex-row sm:items-center"
                  >
                    <div class="text-sm leading-relaxed text-[var(--mc-text-primary)]">
                      <span class="mr-2 font-semibold text-[var(--mc-accent-primary)]">
                        [{ex.board}
                        {ex.year}]
                      </span>
                      {ex.statement}
                      <span class="font-semibold underline decoration-dotted underline-offset-4">
                        {revealedExamples[ex.id] ? ex.answer : '______?'}
                      </span>
                    </div>
                    <AppBadge
                      tone={revealedExamples[ex.id] ? 'success' : 'neutral'}
                      class="shrink-0"
                    >
                      {revealedExamples[ex.id] ? 'Hide' : 'Show Tag'}
                    </AppBadge>
                  </button>
                {/each}
              </div>
            </div>
          {/if}

          <div class="mt-4 flex flex-wrap gap-2">
            <AppButton
              size="sm"
              variant="secondary"
              onclick={() => router.navigate('/exercises', { rule: rule.id })}
            >
              <GraduationCap class="h-4 w-4" />
              Practice This {rule.kind === 'trap' ? 'Trap' : 'Rule'}
            </AppButton>
            <AppButton
              size="sm"
              variant="ghost"
              onclick={() => router.navigate('/board-bank', { rule: rule.id })}
            >
              View Board Questions →
            </AppButton>
          </div>
        </AppCard>
      {/each}
    </div>
  {/if}
</div>
