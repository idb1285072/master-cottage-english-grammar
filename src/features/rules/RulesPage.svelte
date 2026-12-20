<script lang="ts">
  import { Bookmark, CheckCircle2, GraduationCap, Lightbulb } from '@lucide/svelte';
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

  const filteredGroups = $derived(
    filter === 'all' ? ruleGroups : ruleGroups.filter((g) => g.rule.kind === filter),
  );

  function toggleExample(id: string): void {
    revealedExamples = {
      ...revealedExamples,
      [id]: !revealedExamples[id],
    };
  }
</script>

<div class="space-y-5">
  <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h2 class="text-xl font-bold text-[var(--mc-text-primary)]">
        Tag Questions: Rules &amp; Traps
      </h2>
      <p class="mt-0.5 text-sm text-[var(--mc-text-secondary)]">
        Every rule includes real SSC Board Question examples and direct practice drills.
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
    <div class="space-y-5">
      {#each filteredGroups as { rule, examples } (rule.id)}
        <AppCard id={rule.id}>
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
              class="mt-3 flex items-start gap-2 rounded-[var(--mc-radius-md)] bg-[var(--mc-warning-bg)] px-3.5 py-2.5 text-sm text-[var(--mc-warning-text)]"
            >
              <Lightbulb class="mt-0.5 h-4 w-4 shrink-0" />
              <span>{rule.banglaNote}</span>
            </div>
          {/if}

          {#if examples.length > 0}
            <div class="mt-4 border-t border-[var(--mc-border-subtle)] pt-3.5">
              <div class="text-xs font-bold tracking-wide text-[var(--mc-text-muted)] uppercase">
                Examples from SSC Board Questions (Tap to reveal)
              </div>
              <div class="mt-2.5 space-y-2">
                {#each examples as ex (ex.id)}
                  <button
                    type="button"
                    onclick={() => toggleExample(ex.id)}
                    class="flex w-full cursor-pointer flex-col items-start justify-between gap-2 rounded-[var(--mc-radius-md)] border border-[var(--mc-border-subtle)] bg-[var(--mc-surface-elevated)]/60 px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--mc-surface-elevated)] sm:flex-row sm:items-center"
                  >
                    <div class="text-sm text-[var(--mc-text-primary)]">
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
