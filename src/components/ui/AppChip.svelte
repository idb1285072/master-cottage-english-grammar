<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '@lib/utils/cn';

  interface Props {
    active?: boolean;
    class?: string;
    onclick?: (event: MouseEvent) => void;
    children: Snippet;
  }

  let { active = false, class: className = '', onclick, children }: Props = $props();
</script>

<button
  type="button"
  aria-pressed={active}
  {onclick}
  class={cn(
    'inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--mc-radius-full)] border px-3.5 py-1.5 text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mc-accent-primary)]',
    active
      ? 'border-[var(--mc-accent-primary)] bg-[var(--mc-accent-primary)] text-white'
      : 'border-[var(--mc-border-subtle)] bg-[var(--mc-surface-card)] text-[var(--mc-text-secondary)] hover:bg-[var(--mc-surface-elevated)] hover:text-[var(--mc-text-primary)]',
    className,
  )}
>
  {@render children()}
</button>
