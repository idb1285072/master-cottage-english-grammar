<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '@lib/utils/cn';

  type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
  type ButtonSize = 'sm' | 'md';

  interface Props {
    variant?: ButtonVariant;
    size?: ButtonSize;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    class?: string;
    ariaLabel?: string;
    onclick?: (event: MouseEvent) => void;
    children: Snippet;
  }

  let {
    variant = 'primary',
    size = 'md',
    type = 'button',
    disabled = false,
    class: className = '',
    ariaLabel,
    onclick,
    children,
  }: Props = $props();

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-[var(--mc-accent-primary)] text-white hover:bg-[var(--mc-accent-primary-hover)] shadow-xs',
    secondary: 'bg-[var(--mc-accent-soft)] text-[var(--mc-accent-primary)] hover:opacity-90',
    outline:
      'border border-[var(--mc-border-strong)] bg-[var(--mc-surface-card)] text-[var(--mc-text-primary)] hover:bg-[var(--mc-surface-elevated)]',
    ghost:
      'bg-transparent text-[var(--mc-text-secondary)] hover:bg-[var(--mc-surface-elevated)] hover:text-[var(--mc-text-primary)]',
  };

  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'min-h-9 px-3 py-1.5 text-sm',
    md: 'min-h-11 px-4 py-2.5 text-sm',
  };
</script>

<button
  {type}
  {disabled}
  aria-label={ariaLabel}
  {onclick}
  class={cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-[var(--mc-radius-md)] font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mc-accent-primary)] disabled:cursor-not-allowed disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )}
>
  {@render children()}
</button>
