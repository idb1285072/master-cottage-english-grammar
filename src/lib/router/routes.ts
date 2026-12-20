export type RouteId = 'home' | 'rules' | 'exercises' | 'board-bank' | 'bookmarks';

export interface RouteDefinition {
  id: RouteId;
  path: string;
  label: string;
  title: string;
}

export const APP_ROUTES: readonly RouteDefinition[] = [
  { id: 'home', path: '/', label: 'Home', title: 'Home — Tag Questions' },
  { id: 'rules', path: '/rules', label: 'Rules', title: 'Rules & Traps — Tag Questions' },
  {
    id: 'exercises',
    path: '/exercises',
    label: 'Exercises',
    title: 'Exercises — Tag Questions',
  },
  {
    id: 'board-bank',
    path: '/board-bank',
    label: 'Board Bank',
    title: 'SSC Board Bank — Tag Questions',
  },
  {
    id: 'bookmarks',
    path: '/bookmarks',
    label: 'Saved',
    title: 'Saved Items — Tag Questions',
  },
] as const;

export function matchRoute(pathname: string): RouteDefinition {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const found = APP_ROUTES.find((r) => r.path === clean);
  return found ?? APP_ROUTES[0]!;
}
