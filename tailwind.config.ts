import type { Config } from 'tailwindcss';

/**
 * Every colour is a theme token: an "R G B" triplet in a CSS variable, set for
 * dark (the default) and light in app/globals.css. Writing them as
 * `rgb(var(--c-x) / <alpha-value>)` keeps Tailwind's opacity modifiers
 * (`bg-fg/[0.06]`, `border-accent/40`) working in both themes.
 *
 * `white` and `black` stay literal on purpose: use them only for things that
 * must not follow the theme (e.g. the white chip behind a product photo).
 */
const token = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Surfaces
        bg: token('bg'),
        page: token('page'),
        surface: token('surface'),
        card: token('card'),
        line: token('line'),
        'line-2': token('line-2'),
        'line-3': token('line-3'),
        glass: token('glass'),
        // Modal backdrop; light theme scales the alpha down (see --scrim-k).
        scrim: 'rgb(var(--c-scrim) / calc(<alpha-value> * var(--scrim-k, 1)))',

        // Text
        fg: token('fg'),
        'fg-soft': token('fg-soft'),
        body: token('body'),
        muted: token('muted'),
        warm: token('warm'),
        'warm-2': token('warm-2'),
        cool: token('cool'),
        // Line icons (accessories): warm grey on dark, Ovfle teal on light.
        icon: token('icon'),

        // Brand. `primary` fills the main buttons (pink on dark, Ovfle navy on
        // light); `accent` is for text, outlines, tints and focus rings (pink on
        // dark, Ovfle teal on light, sky inside dark panels of the light theme).
        primary: token('primary'),
        'on-primary': token('on-primary'),
        accent: token('accent'),
        'accent-deep': token('accent-deep'),
        plum: token('plum'),
        'plum-2': token('plum-2'),
        'plum-mid': token('plum-mid'),
        'plum-deep': token('plum-deep'),
        'plum-line': token('plum-line'),

        // The high-contrast pill (white on dark, ink on light) and its label.
        contrast: token('contrast'),
        'on-contrast': token('on-contrast'),

        // Status
        danger: token('danger'),
        'danger-fg': token('danger-fg'),
        success: token('success'),
        // Form-field errors: brand pink on dark (as designed), red on light.
        invalid: token('invalid'),
        // The Ovfle wordmark: white on the dark page, navy on light, sky on dark panels.
        wordmark: token('wordmark'),

        // Modal / sheet surfaces taken from the purchase frames
        'modal-bg': token('modal-bg'),
        'modal-line': token('modal-line'),
        'modal-rail': token('modal-rail'),
        'modal-tile': token('modal-tile'),
        'modal-tile-line': token('modal-tile-line'),
        'modal-tile-on': token('modal-tile-on'),
        'modal-body': token('modal-body'),
        sheet: token('sheet'),
        'sheet-line': token('sheet-line'),
      },
      fontFamily: {
        sans: ['var(--font-cairo)', 'system-ui', 'sans-serif'],
        display: ['var(--font-changa)', 'var(--font-cairo)', 'sans-serif'],
        num: ['var(--font-anton)', 'Impact', 'sans-serif'],
        latin: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        pill: '999px',
        card: '18px',
        'card-lg': '20px',
        'card-xl': '24px',
        sheet: '28px',
      },
      transitionTimingFunction: {
        quint: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      spacing: {
        gutter: '20px',
        section: '56px',
      },
      boxShadow: {
        modal: 'var(--shadow-modal)',
        cta: 'var(--shadow-cta)',
        'price-card': 'var(--shadow-price-card)',
        popover: 'var(--shadow-popover)',
      },
      screens: {
        xs: '390px',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        sweep: {
          '0%': { transform: 'translateX(-120%)' },
          '55%, 100%': { transform: 'translateX(120%)' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        sweep: 'sweep 4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
