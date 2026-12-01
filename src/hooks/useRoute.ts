import { useCallback, useEffect, useState } from 'react';

export type PageRoute = 'home' | 'journey' | 'portfolio' | 'qa';

export const PAGE_ROUTES: readonly PageRoute[] = [
  'home',
  'journey',
  'portfolio',
  'qa',
];

function parseHashToRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned === 'journey' || cleaned === 'timeline') return 'journey';
  if (cleaned === 'portfolio' || cleaned === 'courses' || cleaned === 'plans') {
    return 'portfolio';
  }
  if (cleaned === 'qa' || cleaned === 'ask-bekzat' || cleaned === 'privacy') {
    return 'qa';
  }
  return 'home';
}

export function routeToHash(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function useRoute(): {
  route: PageRoute;
  navigate: (next: PageRoute) => void;
} {
  const [route, setRoute] = useState<PageRoute>(() =>
    parseHashToRoute(window.location.hash),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: PageRoute) => {
    setRoute(next);
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    if (typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } catch {
        // jsdom does not implement scrollTo options cleanly
      }
    }
  }, []);

  return { route, navigate };
}
