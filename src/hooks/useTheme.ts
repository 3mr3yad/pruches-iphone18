'use client';

import { useSyncExternalStore } from 'react';
import { DEFAULT_THEME, readTheme, type Theme } from '@/lib/theme';

/** Re-renders whenever <html data-theme> changes (toggle, or the init script). */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

/** The active theme. The server render (and first client pass) assume the default. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
}
