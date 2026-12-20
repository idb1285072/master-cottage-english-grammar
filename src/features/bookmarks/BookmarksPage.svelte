<script lang="ts">
  import { Bookmark } from '@lucide/svelte';
  import AppBadge from '@components/ui/AppBadge.svelte';
  import AppCard from '@components/ui/AppCard.svelte';
  import AppSkeleton from '@components/ui/AppSkeleton.svelte';
  import EmptyState from '@components/ui/EmptyState.svelte';
  import { router } from '@lib/router/router.svelte';
  import { loadSscTagQuestions } from '@lib/services/board-bank.service';
  import { loadTagLesson } from '@lib/services/tag-lesson.service';
  import { progress } from '@lib/state/progress.svelte';
  import type { TagBoardItem, TagRule } from '@lib/types/tag-question.types';

  let loading = $state(true);
  let allRules = $state<TagRule[]>([]);
  let allQuestions = $state<readonly TagBoardItem[]>([]);
  let revealedIds = $state<Record<string, boolean>>({});

  $effect(() => {
    let cancelled = false;
    Promise.all([loadTagLesson(), loadSscTagQuestions()]).then(([lesson, questions]) => {
      if (!cancelled) {
        allRules = lesson.rules;
        allQuestions = questions;
        loading = false;
      }
    });
    return () => {
      cancelled = true;
    };
  });

  const savedRules = $derived(allRules.filter((r) => progress.isBookmarked(r.id)));
  const savedQuestions = $derived(allQuestions.filter((q) => progress.isBookmarked(q.id)));

  function toggleReveal(id: string): void {
    revealedIds = { ...revealedIds, [id]: !revealedIds[id] };
  }
</script>

<div class="space-y-5">
  <div>
    <h2 class="text-xl font-bold text-[var(--mc-text-primary)]">Saved Rules &amp; Questions</h2>
    <p class="mt-0.5 text-sm text-[var(--mc-text-secondary)]">
      Quick revision list stored locally on your device.
    </p>
  </div>

  {#if loading}
    <AppSkeleton lines={4} />
  {:else if savedRules.length === 0 && savedQuestions.length === 0}
    <EmptyState
      title="Nothing saved yet"
      description="Tap the bookmark icon on any Rule, Trap, or SSC Board Question to save it here for exam revision."
      actionLabel="Browse Board Bank"
      onAction={() => router.navigate('/board-bank')}
    />
  {:else}
    {#if savedRules.length > 0}
      <section class="space-y-3">
        <h3 class="text-sm font-bold tracking-wide text-[var(--mc-text-muted)] uppercase">
          Saved Rules &amp; Traps ({savedRules.length})
        </h3>
        {#each savedRules as rule (rule.id)}
          <AppCard padding="sm">
            <div class="flex items-start justify-between gap-2">
              <div>
                <AppBadge tone={rule.kind === 'trap' ? 'warning' : 'accent'}>
                  {rule.kind === 'trap' ? `Trap ${rule.number}` : `Rule ${rule.number}`}
                </AppBadge>
                <div class="mt-1.5 font-bold text-[var(--mc-text-primary)]">{rule.title}</div>
                <p class="mt-1 text-sm text-[var(--mc-text-secondary)]">{rule.summary}</p>
              </div>
              <button
                type="button"
                aria-label="Remove bookmark"
                onclick={() => progress.toggleBookmark(rule.id)}
                class="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-[var(--mc-surface-elevated)]"
              >
                <Bookmark
                  class="h-4 w-4 fill-[var(--mc-accent-primary)] text-[var(--mc-accent-primary)]"
                />
              </button>
            </div>
          </AppCard>
        {/each}
      </section>
    {/if}

    {#if savedQuestions.length > 0}
      <section class="space-y-3">
        <h3 class="text-sm font-bold tracking-wide text-[var(--mc-text-muted)] uppercase">
          Saved Board Questions ({savedQuestions.length})
        </h3>
        {#each savedQuestions as item (item.id)}
          <AppCard padding="sm">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <AppBadge tone="accent">{item.board} {item.year}</AppBadge>
                <AppBadge tone="neutral">({item.label})</AppBadge>
              </div>
              <button
                type="button"
                aria-label="Remove bookmark"
                onclick={() => progress.toggleBookmark(item.id)}
                class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md hover:bg-[var(--mc-surface-elevated)]"
              >
                <Bookmark
                  class="h-4 w-4 fill-[var(--mc-accent-primary)] text-[var(--mc-accent-primary)]"
                />
              </button>
            </div>
            <p class="mt-2 text-sm text-[var(--mc-text-primary)] sm:text-base">
              {item.statement}
              <button
                type="button"
                onclick={() => toggleReveal(item.id)}
                class="ml-1 cursor-pointer rounded bg-[var(--mc-surface-elevated)] px-2 py-0.5 font-semibold text-[var(--mc-accent-primary)]"
              >
                {revealedIds[item.id] ? item.answer : '______?'}
              </button>
            </p>
          </AppCard>
        {/each}
      </section>
    {/if}
  {/if}
</div>
