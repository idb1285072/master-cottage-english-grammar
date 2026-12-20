<script lang="ts">
  import { Bookmark, BookOpen, GraduationCap, Home, Library } from '@lucide/svelte';
  import { APP_ROUTES } from '@lib/router/routes';
  import { router } from '@lib/router/router.svelte';
  import { cn } from '@lib/utils/cn';
</script>

<nav
  aria-label="Mobile Navigation"
  class="fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--mc-border-subtle)] bg-[var(--mc-surface-card)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
>
  <ul class="m-0 grid list-none grid-cols-5 p-0">
    {#each APP_ROUTES as route (route.id)}
      <li>
        <a
          href={`#${route.path}`}
          aria-current={router.routeId === route.id ? 'page' : undefined}
          onclick={(e) => {
            e.preventDefault();
            router.navigate(route.path);
          }}
          class={cn(
            'flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-[11px] font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--mc-accent-primary)]',
            router.routeId === route.id
              ? 'text-[var(--mc-accent-primary)]'
              : 'text-[var(--mc-text-muted)] hover:text-[var(--mc-text-primary)]',
          )}
        >
          <span
            class={cn(
              'flex h-7 w-12 items-center justify-center rounded-full transition-colors motion-reduce:transition-none',
              router.routeId === route.id ? 'bg-[var(--mc-accent-soft)]' : 'bg-transparent',
            )}
          >
            {#if route.id === 'home'}
              <Home class="h-4.5 w-4.5" />
            {:else if route.id === 'rules'}
              <BookOpen class="h-4.5 w-4.5" />
            {:else if route.id === 'exercises'}
              <GraduationCap class="h-4.5 w-4.5" />
            {:else if route.id === 'board-bank'}
              <Library class="h-4.5 w-4.5" />
            {:else}
              <Bookmark class="h-4.5 w-4.5" />
            {/if}
          </span>
          <span>{route.label}</span>
        </a>
      </li>
    {/each}
  </ul>
</nav>
