<script lang="ts">
  import { cn } from '@lib/utils/cn';

  export interface SelectOption {
    value: string;
    label: string;
  }

  interface Props {
    id?: string;
    label?: string;
    value?: string;
    options: readonly SelectOption[];
    class?: string;
    onchange?: (event: Event) => void;
  }

  let {
    id,
    label,
    value = $bindable(''),
    options,
    class: className = '',
    onchange,
  }: Props = $props();
</script>

<div class="flex flex-col gap-1.5">
  {#if label}
    <label for={id} class="text-xs font-semibold text-[var(--mc-text-secondary)]">
      {label}
    </label>
  {/if}
  <select
    {id}
    bind:value
    {onchange}
    class={cn(
      'min-h-11 w-full cursor-pointer rounded-[var(--mc-radius-md)] border border-[var(--mc-border-strong)] bg-[var(--mc-surface-card)] px-3 py-2 text-sm font-medium text-[var(--mc-text-primary)] focus:border-[var(--mc-accent-primary)] focus:outline-2 focus:outline-offset-0 focus:outline-[var(--mc-accent-primary)]',
      className,
    )}
  >
    {#each options as opt (opt.value)}
      <option value={opt.value}>{opt.label}</option>
    {/each}
  </select>
</div>
