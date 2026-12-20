<script lang="ts">
  import { cn } from '@lib/utils/cn';

  interface Props {
    id?: string;
    label?: string;
    value?: string;
    placeholder?: string;
    type?: 'text' | 'search';
    disabled?: boolean;
    class?: string;
    oninput?: (event: Event) => void;
    onkeydown?: (event: KeyboardEvent) => void;
  }

  let {
    id,
    label,
    value = $bindable(''),
    placeholder = '',
    type = 'text',
    disabled = false,
    class: className = '',
    oninput,
    onkeydown,
  }: Props = $props();
</script>

<div class="flex flex-col gap-1.5">
  {#if label}
    <label for={id} class="text-xs font-semibold text-[var(--mc-text-secondary)]">
      {label}
    </label>
  {/if}
  <input
    {id}
    {type}
    {placeholder}
    {disabled}
    bind:value
    {oninput}
    {onkeydown}
    class={cn(
      'min-h-11 w-full rounded-[var(--mc-radius-md)] border border-[var(--mc-border-strong)] bg-[var(--mc-surface-card)] px-3.5 py-2 text-base text-[var(--mc-text-primary)] placeholder:text-[var(--mc-text-muted)] focus:border-[var(--mc-accent-primary)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--mc-accent-primary)] disabled:cursor-not-allowed disabled:opacity-60',
      className,
    )}
  />
</div>
