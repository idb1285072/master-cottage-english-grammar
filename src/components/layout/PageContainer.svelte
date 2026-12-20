<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '@lib/utils/cn';

  interface Props {
    class?: string;
    children: Snippet;
  }

  let { class: className = '', children }: Props = $props();
</script>

<main class={cn('mx-auto w-full max-w-4xl px-4 pt-5 pb-24 md:px-6 md:pt-6 md:pb-10', className)}>
  {@render children()}
</main>
