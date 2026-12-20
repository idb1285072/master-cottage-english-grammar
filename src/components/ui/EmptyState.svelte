<script lang="ts">
  import { SearchX } from '@lucide/svelte';
  import AppButton from './AppButton.svelte';

  interface Props {
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
  }

  let { title, description, actionLabel, onAction }: Props = $props();
</script>

<div
  class="flex flex-col items-center justify-center rounded-[var(--mc-radius-lg)] border border-dashed border-[var(--mc-border-strong)] bg-[var(--mc-surface-card)] px-6 py-12 text-center"
>
  <div
    class="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--mc-surface-elevated)] text-[var(--mc-text-muted)]"
  >
    <SearchX class="h-6 w-6" />
  </div>
  <h2 class="mt-4 text-lg font-semibold text-[var(--mc-text-primary)]">{title}</h2>
  <p class="mt-1.5 max-w-md text-sm text-[var(--mc-text-secondary)]">{description}</p>
  {#if actionLabel && onAction}
    <AppButton variant="outline" size="sm" class="mt-5" onclick={onAction}>
      {actionLabel}
    </AppButton>
  {/if}
</div>
