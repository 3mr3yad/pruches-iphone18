'use client';

import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { EASE } from '@/lib/motion';
import { NAV_ITEMS } from '@/lib/content';
import { usePurchaseFlow } from '@/hooks/usePurchaseFlow';
import { useHeaderState, useMediaQuery } from '@/hooks/useViewport';
import { useMotionPrefs } from '@/hooks/useMotionPrefs';
import { MobileMenu } from './MobileMenu';
import { OvfleWordmark } from '@/components/brand/OvfleWordmark';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openFlow, open: flowOpen } = usePurchaseFlow();
  const { solid, hidden } = useHeaderState(menuOpen || flowOpen);
  const { reduced } = useMotionPrefs();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Retracting on scroll down is mobile-only. It has to be gated here rather
  // than with an `lg:translate-y-0` class, because motion writes the inline
  // transform itself and would overwrite the class.
  const retract = hidden && !reduced && !isDesktop;

  return (
    <>
      <motion.header
        animate={{ y: retract ? '-100%' : '0%' }}
        transition={reduced ? { duration: 0.15 } : { duration: 0.3, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-40 h-[60px] lg:h-[84px] ${
          solid
            ? 'border-b border-line bg-glass/[0.86] backdrop-blur-[7px]'
            : 'border-b border-transparent bg-transparent'
        } transition-[background-color,border-color] duration-300 ease-quint`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between ps-gutter pe-3 lg:ps-20 lg:pe-20">
          {/* Logo sits at the start — the right in RTL. */}
          <a
            href="#top"
            className="-ms-2 inline-flex min-h-11 shrink-0 items-center px-2"
            aria-label="Ovfle — الصفحة الرئيسية"
          >
            <OvfleWordmark className="text-[1.6rem] lg:text-[1.9rem]" />
          </a>

          <nav aria-label="روابط الصفحة" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex h-11 items-center text-base text-fg-soft transition-colors duration-200 ease-quint hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* End of the bar (left in RTL): theme switch, then order / menu. */}
          <div className="flex items-center gap-2 lg:gap-3">
            <ThemeToggle />

            <button
              type="button"
              onClick={(event) => openFlow(event.currentTarget)}
              aria-haspopup="dialog"
              aria-expanded={flowOpen}
              className="hidden h-11 w-[140px] items-center justify-center rounded-pill border border-fg/60 text-base font-bold text-fg transition-colors duration-200 ease-quint hover:border-accent hover:text-accent lg:inline-flex"
            >
              اطلب الآن
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-label="القائمة"
              className="inline-flex size-11 items-center justify-center rounded-[12px] border border-fg/[0.08] bg-fg/[0.06] text-fg lg:hidden"
            >
              <svg viewBox="0 0 20 20" width={20} height={20} fill="none" aria-hidden>
                <path
                  d="M3.33 5.83h13.34M3.33 10h13.34M8.33 14.17h8.34"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          requestAnimationFrame(() => menuButtonRef.current?.focus());
        }}
      />
    </>
  );
}
