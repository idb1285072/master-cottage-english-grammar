<script lang="ts">
  import { Bookmark, BookOpen, BookOpenCheck, GraduationCap, Home, Library } from '@lucide/svelte';
  import { APP_ROUTES } from '@lib/router/routes';
  import { router } from '@lib/router/router.svelte';
  import { progress } from '@lib/state/progress.svelte';
  import { cn } from '@lib/utils/cn';
</script>

<aside
  aria-label="Desktop Navigation"
  class="hidden md:fixed md:inset-y-0 md:left-0 md:z-30 md:flex md:w-60 md:flex-col md:border-r md:border-[var(--mc-border-subtle)] md:bg-[var(--mc-surface-card)]"
>
  <div class="flex h-14 items-center gap-2.5 border-b border-[var(--mc-border-subtle)] px-5">
    <span
      class="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--mc-accent-primary)] text-white"
    >
      <BookOpenCheck class="h-4 w-4" />
    </span>
    <div class="leading-tight">
      <div class="text-sm font-bold text-[var(--mc-text-primary)]">Master Cottage</div>
      <div class="text-[11px] font-medium text-[var(--mc-text-muted)]">Tag Questions (SSC)</div>
    </div>
  </div>

  <nav class="flex-1 space-y-1 p-3">
    {#each APP_ROUTES as route (route.id)}
      <a
        href={`#${route.path}`}
        aria-current={router.routeId === route.id ? 'page' : undefined}
        onclick={(e) => {
          e.preventDefault();
          router.navigate(route.path);
        }}
        class={cn(
          'flex min-h-11 items-center gap-3 rounded-[var(--mc-radius-md)] px-3 py-2 text-sm font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mc-accent-primary)]',
          router.routeId === route.id
            ? 'bg-[var(--mc-accent-soft)] text-[var(--mc-accent-primary)]'
            : 'text-[var(--mc-text-secondary)] hover:bg-[var(--mc-surface-elevated)] hover:text-[var(--mc-text-primary)]',
        )}
      >
        {#if route.id === 'home'}
          <Home class="h-4 w-4 shrink-0" />
        {:else if route.id === 'rules'}
          <BookOpen class="h-4 w-4 shrink-0" />
        {:else if route.id === 'exercises'}
          <GraduationCap class="h-4 w-4 shrink-0" />
        {:else if route.id === 'board-bank'}
          <Library class="h-4 w-4 shrink-0" />
        {:else}
          <Bookmark class="h-4 w-4 shrink-0" />
        {/if}
        <span>{route.label}</span>
      </a>
    {/each}
  </nav>

  <div class="border-t border-[var(--mc-border-subtle)] p-4">
    <div class="rounded-[var(--mc-radius-md)] bg-[var(--mc-surface-elevated)] p-3 text-xs">
      <div class="font-semibold text-[var(--mc-text-primary)]">Your Progress</div>
      <div class="mt-1 flex items-center justify-between text-[var(--mc-text-secondary)]">
        <span>Rules mastered</span>
        <span class="font-bold text-[var(--mc-accent-primary)]">
          {progress.masteredRuleIds.length}/10
        </span>
      </div>
      <div class="mt-1 flex items-center justify-between text-[var(--mc-text-secondary)]">
        <span>Practiced</span>
        <span class="font-bold">{progress.totalPracticedCount}</span>
      </div>
    </div>
  </div>
</aside>
