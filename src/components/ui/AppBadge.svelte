<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '@lib/utils/cn';

  type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'error';

  interface Props {
    tone?: BadgeTone;
    class?: string;
    children: Snippet;
  }

  let { tone = 'neutral', class: className = '', children }: Props = $props();

  const toneClasses: Record<BadgeTone, string> = {
    neutral:
      'bg-[var(--mc-surface-elevated)] text-[var(--mc-text-secondary)] border-[var(--mc-border-subtle)]',
    accent: 'bg-[var(--mc-accent-soft)] text-[var(--mc-accent-primary)] border-transparent',
    success: 'bg-[var(--mc-success-bg)] text-[var(--mc-success-text)] border-transparent',
    warning: 'bg-[var(--mc-warning-bg)] text-[var(--mc-warning-text)] border-transparent',
    error: 'bg-[var(--mc-error-bg)] text-[var(--mc-error-text)] border-transparent',
  };
</script>

<span
  class={cn(
    'inline-flex items-center gap-1 rounded-[var(--mc-radius-full)] border px-2.5 py-0.5 text-xs font-semibold tracking-wide',
    toneClasses[tone],
    className,
  )}
>
  {@render children()}
</span>
