<script lang="ts">
  import { Bookmark, BookOpen, GraduationCap, Home, Library } from '@lucide/svelte';
  import { APP_ROUTES, type RouteId } from '@lib/router/routes';
  import { router } from '@lib/router/router.svelte';
  import { cn } from '@lib/utils/cn';

  const iconMap: Record<RouteId, typeof Home> = {
    home: Home,
    rules: BookOpen,
    exercises: GraduationCap,
    'board-bank': Library,
    bookmarks: Bookmark,
  };
</script>

<nav
  aria-label="Mobile Navigation"
  class="fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--mc-border-subtle)] bg-[var(--mc-surface-card)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden"
>
  <ul class="m-0 grid list-none grid-cols-5 p-0">
    {#each APP_ROUTES as route (route.id)}
      {@const Icon = iconMap[route.id]}
      {@const isActive = router.routeId === route.id}
      <li>
        <a
          href={`#${route.path}`}
          aria-current={isActive ? 'page' : undefined}
          onclick={(e) => {
            e.preventDefault();
            router.navigate(route.path);
          }}
          class={cn(
            'flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[11px] font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--mc-accent-primary)]',
            isActive
              ? 'text-[var(--mc-accent-primary)]'
              : 'text-[var(--mc-text-muted)] hover:text-[var(--mc-text-primary)]',
          )}
        >
          <Icon class="h-5 w-5" />
          <span>{route.label}</span>
        </a>
      </li>
    {/each}
  </ul>
</nav>
