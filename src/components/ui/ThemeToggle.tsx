'use client';

import { useEffect } from 'react';
import { setTheme, syncThemeColorOnLoad, type Theme } from '@/lib/theme';
import { useTheme } from '@/hooks/useTheme';

const LABEL: Record<Theme, string> = {
  // Describes what pressing does, not the current state.
  dark: 'التبديل إلى الوضع الفاتح',
  light: 'التبديل إلى الوضع الداكن',
};

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="none" aria-hidden>
    <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M12 2.75v2M12 19.25v2M4.46 4.46l1.41 1.41M18.13 18.13l1.41 1.41M2.75 12h2M19.25 12h2M4.46 19.54l1.41-1.41M18.13 5.87l1.41-1.41"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="none" aria-hidden>
    <path
      d="M20.25 14.36A8.25 8.25 0 0 1 9.64 3.75a8.25 8.25 0 1 0 10.61 10.61Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Light / dark switch. Shows the theme you'd switch *to* (a sun while dark).
 * The icons are swapped by CSS on [data-theme], so the first paint is right
 * even before React hydrates.
 */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useTheme();

  useEffect(() => {
    syncThemeColorOnLoad();
  }, []);

  return (
    <button
      type="button"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={LABEL[theme]}
      title={LABEL[theme]}
      className={`group relative inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-fg/[0.08] bg-fg/[0.06] text-fg transition-colors duration-200 ease-quint hover:border-accent/50 hover:text-accent ${className}`}
    >
      <span className="theme-icon theme-icon--sun absolute">
        <SunIcon />
      </span>
      <span className="theme-icon theme-icon--moon absolute">
        <MoonIcon />
      </span>
    </button>
  );
}
