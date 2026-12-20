<script lang="ts">
  import AppHeader from '@components/layout/AppHeader.svelte';
  import DesktopSidebar from '@components/layout/DesktopSidebar.svelte';
  import MobileBottomNav from '@components/layout/MobileBottomNav.svelte';
  import PageContainer from '@components/layout/PageContainer.svelte';
  import AppButton from '@components/ui/AppButton.svelte';
  import AppCard from '@components/ui/AppCard.svelte';
  import { router } from '@lib/router/router.svelte';
</script>

<div class="min-h-dvh bg-[var(--mc-surface-canvas)] text-[var(--mc-text-primary)] md:pl-60">
  <DesktopSidebar />
  <AppHeader />

  <PageContainer>
    <AppCard padding="lg">
      <h2 class="text-xl font-bold">{router.current.title}</h2>
      <p class="mt-2 text-sm text-[var(--mc-text-secondary)]">
        Phase 4 responsive UI shell and Design System components are wired and ready for Phase 5
        interactive Tag Questions pages.
      </p>
      <div class="mt-4 flex flex-wrap gap-2">
        <AppButton onclick={() => router.navigate('/rules')}>Rules &amp; Traps</AppButton>
        <AppButton variant="secondary" onclick={() => router.navigate('/board-bank')}>
          SSC Board Bank
        </AppButton>
        <AppButton variant="outline" onclick={() => router.navigate('/exercises')}>
          Exercises
        </AppButton>
      </div>
    </AppCard>
  </PageContainer>

  <MobileBottomNav />
</div>
