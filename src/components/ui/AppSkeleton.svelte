<script lang="ts">
  import { cn } from '@lib/utils/cn';

  interface Props {
    lines?: number;
    class?: string;
  }

  let { lines = 3, class: className = '' }: Props = $props();
</script>

<div
  aria-hidden="true"
  class={cn(
    'animate-pulse rounded-[var(--mc-radius-lg)] border border-[var(--mc-border-subtle)] bg-[var(--mc-surface-card)] p-4 sm:p-5',
    className,
  )}
>
  <div class="h-5 w-1/3 rounded bg-[var(--mc-surface-elevated)]"></div>
  <div class="mt-3 space-y-2.5">
    {#each Array.from({ length: lines }, (_, i) => i) as idx (idx)}
      <div
        class={cn(
          'h-4 rounded bg-[var(--mc-surface-elevated)]',
          idx === lines - 1 ? 'w-2/3' : 'w-full',
        )}
      ></div>
    {/each}
  </div>
</div>
