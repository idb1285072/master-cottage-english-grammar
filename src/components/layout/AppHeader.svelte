<script lang="ts">
  import { BookOpenCheck, Moon, Sun } from '@lucide/svelte';
  import AppBadge from '@components/ui/AppBadge.svelte';
  import { router } from '@lib/router/router.svelte';
  import { preferences } from '@lib/state/preferences.svelte';
</script>

<header
  class="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--mc-border-subtle)] bg-[var(--mc-surface-card)]/95 px-4 backdrop-blur-sm md:px-6"
>
  <div class="flex items-center gap-2.5">
    <a
      href="#/"
      onclick={(e) => {
        e.preventDefault();
        router.navigate('/');
      }}
      class="flex items-center gap-2 text-[var(--mc-text-primary)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mc-accent-primary)] md:hidden"
    >
      <span
        class="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--mc-accent-primary)] text-white"
      >
        <BookOpenCheck class="h-4 w-4" />
      </span>
      <span class="text-base font-bold tracking-tight">Tag Master</span>
    </a>
    <h1 class="hidden text-base font-semibold text-[var(--mc-text-primary)] md:block">
      {router.current.title}
    </h1>
  </div>

  <div class="flex items-center gap-2">
    <AppBadge tone="accent">SSC</AppBadge>
    <button
      type="button"
      aria-label={preferences.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      onclick={() => preferences.toggleTheme()}
      class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--mc-radius-md)] border border-[var(--mc-border-subtle)] bg-[var(--mc-surface-card)] text-[var(--mc-text-secondary)] transition-colors hover:bg-[var(--mc-surface-elevated)] hover:text-[var(--mc-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mc-accent-primary)]"
    >
      {#if preferences.theme === 'dark'}
        <Sun class="h-4 w-4" />
      {:else}
        <Moon class="h-4 w-4" />
      {/if}
    </button>
  </div>
</header>
