import { matchRoute, type RouteDefinition, type RouteId } from './routes';

export interface ParsedHashLocation {
  path: string;
  query: Record<string, string>;
}

function parseHashLocation(): ParsedHashLocation {
  if (typeof window === 'undefined') {
    return { path: '/', query: {} };
  }

  const rawHash = window.location.hash.replace(/^#/, '');
  const [rawPath, rawQuery] = rawHash.split('?');
  const path = rawPath && rawPath.length > 0 ? rawPath : '/';

  const query: Record<string, string> = {};
  if (rawQuery) {
    const params = new URLSearchParams(rawQuery);
    for (const [key, value] of params.entries()) {
      query[key] = value;
    }
  }

  return { path, query };
}

class HashRouter {
  #location = $state<ParsedHashLocation>(parseHashLocation());
  #currentRoute = $derived<RouteDefinition>(matchRoute(this.#location.path));

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('hashchange', () => {
        this.#location = parseHashLocation();
      });
    }
  }

  get current(): RouteDefinition {
    return this.#currentRoute;
  }

  get routeId(): RouteId {
    return this.#currentRoute.id;
  }

  get query(): Readonly<Record<string, string>> {
    return this.#location.query;
  }

  navigate(path: string, params?: Record<string, string>): void {
    if (typeof window === 'undefined') {
      return;
    }
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const search = params ? new URLSearchParams(params).toString() : '';
    const nextHash = search.length > 0 ? `#${cleanPath}?${search}` : `#${cleanPath}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      this.#location = parseHashLocation();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export const router = new HashRouter();
