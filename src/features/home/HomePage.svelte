<script lang="ts">
  import {
    ArrowRight,
    Bookmark,
    BookOpen,
    CheckCircle2,
    GraduationCap,
    Library,
  } from '@lucide/svelte';
  import AppBadge from '@components/ui/AppBadge.svelte';
  import AppButton from '@components/ui/AppButton.svelte';
  import AppCard from '@components/ui/AppCard.svelte';
  import { router } from '@lib/router/router.svelte';
  import { progress } from '@lib/state/progress.svelte';
</script>

<div class="space-y-6">
  <AppCard
    padding="lg"
    class="border-[var(--mc-accent-soft)] bg-gradient-to-br from-[var(--mc-surface-card)] to-[var(--mc-surface-formula)]"
  >
    <div class="flex flex-wrap items-center gap-2">
      <AppBadge tone="accent">SSC English 2nd Paper</AppBadge>
      <AppBadge tone="success">2007–2026 Board Bank</AppBadge>
    </div>
    <h2 class="mt-3 text-2xl font-bold tracking-tight text-[var(--mc-text-primary)]">
      Master Tag Questions Step by Step
    </h2>
    <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--mc-text-secondary)]">
      Learn all 7 core rules and 3 exam traps with Bangla quick-notes, real SSC Board Question
      examples, interactive exercises, and 723 filterable Board Questions.
    </p>
    <div class="mt-5 flex flex-wrap gap-3">
      <AppButton onclick={() => router.navigate('/rules')}>
        <BookOpen class="h-4 w-4" />
        Start with Rules
      </AppButton>
      <AppButton variant="outline" onclick={() => router.navigate('/board-bank')}>
        <Library class="h-4 w-4" />
        Explore Board Bank
      </AppButton>
    </div>
  </AppCard>

  <section aria-label="Progress Summary" class="grid grid-cols-2 gap-3 sm:grid-cols-4">
    <AppCard padding="sm">
      <div class="flex items-center gap-2 text-xs font-semibold text-[var(--mc-text-muted)]">
        <CheckCircle2 class="h-4 w-4 text-[var(--mc-accent-secondary)]" />
        Rules Mastered
      </div>
      <div class="mt-1.5 text-2xl font-bold text-[var(--mc-text-primary)]">
        {progress.masteredRuleIds.length}<span
          class="text-sm font-medium text-[var(--mc-text-muted)]"
        >
          /10
        </span>
      </div>
    </AppCard>

    <AppCard padding="sm">
      <div class="flex items-center gap-2 text-xs font-semibold text-[var(--mc-text-muted)]">
        <GraduationCap class="h-4 w-4 text-[var(--mc-accent-primary)]" />
        Practiced
      </div>
      <div class="mt-1.5 text-2xl font-bold text-[var(--mc-text-primary)]">
        {progress.totalPracticedCount}
      </div>
    </AppCard>

    <AppCard padding="sm">
      <div class="flex items-center gap-2 text-xs font-semibold text-[var(--mc-text-muted)]">
        <Library class="h-4 w-4 text-[var(--mc-accent-primary)]" />
        Accuracy
      </div>
      <div class="mt-1.5 text-2xl font-bold text-[var(--mc-text-primary)]">
        {progress.accuracyPercent}%
      </div>
    </AppCard>

    <AppCard padding="sm">
      <div class="flex items-center gap-2 text-xs font-semibold text-[var(--mc-text-muted)]">
        <Bookmark class="h-4 w-4 text-[var(--mc-accent-secondary)]" />
        Saved Items
      </div>
      <div class="mt-1.5 text-2xl font-bold text-[var(--mc-text-primary)]">
        {progress.bookmarkedIds.length}
      </div>
    </AppCard>
  </section>

  <section aria-label="Study Modules" class="grid gap-4 sm:grid-cols-3">
    <AppCard class="flex flex-col justify-between">
      <div>
        <AppBadge tone="accent">Step 1</AppBadge>
        <h3 class="mt-3 text-base font-bold text-[var(--mc-text-primary)]">
          7 Rules &amp; 3 Exam Traps
        </h3>
        <p class="mt-1.5 text-sm text-[var(--mc-text-secondary)]">
          Clear formulas, short forms, Bangla tips, and real SSC board examples for every rule.
        </p>
      </div>
      <AppButton
        variant="ghost"
        size="sm"
        class="mt-4 w-full justify-between"
        onclick={() => router.navigate('/rules')}
      >
        Open Rules
        <ArrowRight class="h-4 w-4" />
      </AppButton>
    </AppCard>

    <AppCard class="flex flex-col justify-between">
      <div>
        <AppBadge tone="success">Step 2</AppBadge>
        <h3 class="mt-3 text-base font-bold text-[var(--mc-text-primary)]">Targeted Exercises</h3>
        <p class="mt-1.5 text-sm text-[var(--mc-text-secondary)]">
          Practice rule-by-rule or take a mixed drill with instant grading and explanations.
        </p>
      </div>
      <AppButton
        variant="ghost"
        size="sm"
        class="mt-4 w-full justify-between"
        onclick={() => router.navigate('/exercises')}
      >
        Start Exercises
        <ArrowRight class="h-4 w-4" />
      </AppButton>
    </AppCard>

    <AppCard class="flex flex-col justify-between">
      <div>
        <AppBadge tone="warning">Step 3</AppBadge>
        <h3 class="mt-3 text-base font-bold text-[var(--mc-text-primary)]">
          SSC Board Questions Bank
        </h3>
        <p class="mt-1.5 text-sm text-[var(--mc-text-secondary)]">
          Filter 723 real questions (2007–2026) across all boards in Study or Practice mode.
        </p>
      </div>
      <AppButton
        variant="ghost"
        size="sm"
        class="mt-4 w-full justify-between"
        onclick={() => router.navigate('/board-bank')}
      >
        Open Board Bank
        <ArrowRight class="h-4 w-4" />
      </AppButton>
    </AppCard>
  </section>
</div>
