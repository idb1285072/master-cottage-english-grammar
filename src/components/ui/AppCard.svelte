<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '@lib/utils/cn';

  type CardPadding = 'sm' | 'md' | 'lg';

  interface Props {
    id?: string;
    padding?: CardPadding;
    class?: string;
    children: Snippet;
  }

  let { id, padding = 'md', class: className = '', children }: Props = $props();

  const paddingClasses: Record<CardPadding, string> = {
    sm: 'p-3.5',
    md: 'p-4 sm:p-5',
    lg: 'p-5 sm:p-6',
  };
</script>

<div
  {id}
  class={cn(
    'rounded-[var(--mc-radius-lg)] border border-[var(--mc-border-subtle)] bg-[var(--mc-surface-card)] shadow-[var(--mc-shadow-card)]',
    paddingClasses[padding],
    className,
  )}
>
  {@render children()}
</div>
