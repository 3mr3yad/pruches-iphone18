/**
 * Light / dark theme. Dark is the default (the page was designed dark); the
 * visitor's choice is remembered in localStorage.
 *
 * The theme is the `data-theme` attribute on <html>, which selects the colour
 * tokens in globals.css. THEME_INIT_SCRIPT runs in <head> before first paint,
 * so a returning light-mode visitor never sees a dark flash.
 */

export type Theme = 'dark' | 'light';

export const DEFAULT_THEME: Theme = 'dark';
export const THEME_STORAGE_KEY = 'ovfle-theme';

/** Browser UI colour (address bar on mobile) per theme = the page colour. */
export const THEME_COLOR: Record<Theme, string> = {
  dark: '#0B0B0D',
  light: '#F4F8FA',
};

/** Inline, blocking, before paint. Kept tiny and dependency-free on purpose. */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark')t='${DEFAULT_THEME}';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export function readTheme(): Theme {
  if (typeof document === 'undefined') return DEFAULT_THEME;
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function syncThemeColor(theme: Theme) {
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', THEME_COLOR[theme]));
}

/** Applies and remembers a theme, cross-fading where View Transitions exist. */
export function setTheme(theme: Theme) {
  const apply = () => {
    document.documentElement.setAttribute('data-theme', theme);
    syncThemeColor(theme);
  };

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode / storage blocked: the switch still works for this visit.
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !reduced) {
    doc.startViewTransition(apply);
  } else {
    apply();
  }
}

/** Keeps the browser UI colour in step with a theme set by the init script. */
export function syncThemeColorOnLoad() {
  syncThemeColor(readTheme());
}
