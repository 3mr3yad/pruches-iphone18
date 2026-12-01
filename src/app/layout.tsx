import type { Metadata, Viewport } from 'next';
/* Fonts are bundled from @fontsource (served from our own domain) rather than
   fetched from Google at build time: next/font/google fails the whole build
   whenever that request flakes, which broke Cloudflare deploys. Each weight
   file carries unicode-range, so browsers download only the Arabic/Latin
   subsets a page actually uses. The CSS variables are set in globals.css. */
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/800.css';
import '@fontsource/changa/800.css';
import '@fontsource/anton/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import './globals.css';
import { DEFAULT_THEME, THEME_COLOR, THEME_INIT_SCRIPT } from '@/lib/theme';

export const metadata: Metadata = {
  title: 'iPhone 18 Pro Max — استلام فوري من أوفل',
  description:
    'آيفون 18 برو ماكس من أوفل ابتداءً من ٥٬٤٩٩ ريال، مع استلام فوري من فروع عالم وافي (شريك النجاح) في الرياض، أو توصيل لباب البيت.',
  other: { 'format-detection': 'telephone=no' },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR[DEFAULT_THEME],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme is rewritten before paint by THEME_INIT_SCRIPT (saved choice),
    // hence suppressHydrationWarning on this one attribute.
    <html lang="ar" dir="rtl" data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans text-fg antialiased">{children}</body>
    </html>
  );
}
