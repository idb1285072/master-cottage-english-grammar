<script lang="ts">
  import type { Component } from 'svelte';
  import AppHeader from '@components/layout/AppHeader.svelte';
  import DesktopSidebar from '@components/layout/DesktopSidebar.svelte';
  import MobileBottomNav from '@components/layout/MobileBottomNav.svelte';
  import PageContainer from '@components/layout/PageContainer.svelte';
  import AppSkeleton from '@components/ui/AppSkeleton.svelte';
  import { router } from '@lib/router/router.svelte';
  import type { RouteId } from '@lib/router/routes';

  const routeLoaders: Record<RouteId, () => Promise<{ default: Component }>> = {
    home: () => import('@features/home/HomePage.svelte'),
    rules: () => import('@features/rules/RulesPage.svelte'),
    exercises: () => import('@features/exercises/ExercisesPage.svelte'),
    'board-bank': () => import('@features/board-bank/BoardBankPage.svelte'),
    bookmarks: () => import('@features/bookmarks/BookmarksPage.svelte'),
  };

  let ActivePage = $state<Component | null>(null);

  $effect(() => {
    const loader = routeLoaders[router.routeId];
    let cancelled = false;
    loader().then((mod) => {
      if (!cancelled) {
        ActivePage = mod.default;
      }
    });
    return () => {
      cancelled = true;
    };
  });
</script>

<div class="min-h-dvh bg-[var(--mc-surface-canvas)] text-[var(--mc-text-primary)] md:pl-60">
  <DesktopSidebar />
  <AppHeader />

  <PageContainer>
    {#if ActivePage}
      <ActivePage />
    {:else}
      <div class="space-y-4">
        <AppSkeleton lines={4} />
        <AppSkeleton lines={3} />
      </div>
    {/if}
  </PageContainer>

  <MobileBottomNav />
</div>
