'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { EASE, fadeUpHero, flat, flatParent, lineMask, staggerParent } from '@/lib/motion';
import { HERO, PRODUCT_NAME_AR, PRODUCT_NAME_LATIN } from '@/lib/content';
import { useMotionPrefs } from '@/hooks/useMotionPrefs';
import { usePurchaseFlow } from '@/hooks/usePurchaseFlow';
import { Button } from '../ui/Button';

/** Trust-row glyphs, drawn in the theme accent (pink on dark, sky in the light theme's dark stage). */
function TrustIcon({ name }: { name: 'store' | 'delivery' }) {
  const stroke = { stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} fill="none" aria-hidden className="shrink-0 text-accent">
      {name === 'store' ? (
        <path d="M2 6L3 2.67h10L14 6M2.67 6v7.33H6m0 0h4m-4 0V9.33h4v4m0 0h3.33V6" {...stroke} />
      ) : (
        <>
          <path d="M8.67 6V4H1.33v6.67h7.34M8.67 6v4.67M8.67 6h2.66L14 8.67v2H8.67" {...stroke} />
          <circle cx="4" cy="12" r="1.33" {...stroke} />
          <circle cx="11.33" cy="12" r="1.33" {...stroke} />
        </>
      )}
    </svg>
  );
}

export function Hero({ ctaRef }: { ctaRef?: React.RefObject<HTMLButtonElement> }) {
  const { reduced } = useMotionPrefs();
  const { openFlow, open } = usePurchaseFlow();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const itemVariants = reduced ? flat : fadeUpHero;

  return (
    <section
      ref={sectionRef}
      id="top"
      // The hero is studio photography on a dark plum backdrop, so it stays a
      // dark stage in both themes; in light mode .hero-stage insets it as a
      // rounded tile on the light page (globals.css).
      data-theme="dark"
      aria-labelledby="hero-title"
      className="hero-stage relative isolate overflow-hidden bg-bg pb-10 lg:min-h-[960px] lg:pb-0"
    >
      {/* Plum glow behind the product, pulsing slowly. */}
      <div
        aria-hidden
        className="glow-hero animate-glow-pulse pointer-events-none absolute left-1/2 top-[320px] -z-10 h-[880px] w-[700px] -translate-x-1/2 lg:hidden"
      />
      <div
        aria-hidden
        className="glow-hero-desktop animate-glow-pulse pointer-events-none absolute inset-0 -z-10 hidden lg:block"
      />

      {/* Product photography */}
      <motion.div
        aria-hidden={false}
        style={reduced ? undefined : { y: parallaxY }}
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduced ? 0.15 : 0.9, ease: EASE }}
        className="relative h-[468px] w-full overflow-hidden lg:h-[960px]"
      >
        {/*
          Mobile crops the 1440×960 hero to the phones (Figma: left −44.62%,
          right −44.8%); desktop shows it full-bleed.
        */}
        <div className="theme-dark-only absolute inset-y-0 -left-[44.8%] -right-[44.62%] -top-[6px] lg:inset-0">
          <Image
            src="/images/hero.webp"
            alt={`${PRODUCT_NAME_AR} باللون العنابي`}
            width={1440}
            height={960}
            priority
            sizes="(max-width: 1023px) 190vw, 100vw"
            className="h-full w-full object-cover object-top"
          />
        </div>
        {/*
          Light theme: the glacier-blue shot instead, whose blue light matches
          the theme's navy and sky. Swapped by CSS on <html data-theme>, so the
          right photo is there on first paint (globals.css .theme-*-only).
          The photo is on black, so its edges fade into the dark hero.
        */}
        <div className="theme-light-only edge-fade absolute inset-x-0 top-0 mx-auto h-full w-[78%] max-w-[360px] lg:top-6 lg:h-[760px] lg:w-[585px] lg:max-w-none">
          <Image
            src="/images/iphone-glacier-new.webp"
            alt={`${PRODUCT_NAME_AR} باللون الأزرق الجليدي`}
            width={531}
            height={690}
            priority
            sizes="(max-width: 1023px) 360px, 585px"
            className="h-full w-full object-contain object-top"
          />
        </div>
        {/*
          The glacier phone is light, so on desktop (where the copy sits over
          its lower half) it fades out further into the dark than the
          burgundy shot needs to, keeping the headline readable.
        */}
        <div
          aria-hidden
          className="theme-light-only absolute inset-x-0 bottom-0 hidden h-[600px] bg-gradient-to-b from-transparent via-bg/80 to-bg lg:block"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-[318px] h-[150px] bg-gradient-to-b from-transparent to-bg lg:top-auto lg:bottom-0 lg:h-[420px]"
        />
      </motion.div>

      {/* Copy */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={reduced ? flatParent : staggerParent(0.08, 0.15)}
        className="mobile-col relative z-10 -mt-[34px] flex flex-col items-center px-gutter text-center lg:absolute lg:inset-x-0 lg:bottom-[156px] lg:mt-0 lg:px-20"
      >
        <motion.div
          variants={itemVariants}
          className="inline-flex h-7 items-center gap-1.5 rounded-pill border border-accent/25 bg-accent/[0.12] px-3 lg:h-auto lg:border-modal-line lg:bg-plum lg:px-3.5 lg:py-1.5"
        >
          <span className="text-xs font-bold text-accent lg:text-[13px] lg:font-semibold">
            {HERO.chip}
          </span>
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-accent" />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mt-3.5 font-latin text-xl text-accent lg:mt-6 lg:text-[clamp(1.3125rem,2.22vw,2rem)] lg:tracking-[-0.8px]"
        >
          {PRODUCT_NAME_LATIN}
        </motion.p>

        <motion.h1
          id="hero-title"
          variants={reduced ? flat : lineMask}
          className="text-[46px] font-extrabold leading-[1.25] text-fg lg:text-[clamp(2.625rem,4.58vw,4.125rem)] lg:leading-[1.45]"
        >
          {HERO.title}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-2 max-w-[320px] text-[15px] leading-[1.8] text-body lg:mt-2 lg:max-w-[760px] lg:text-[17px] lg:leading-[1.9] lg:text-modal-body"
        >
          {HERO.copyLead}
          <strong className="font-bold text-fg lg:text-accent">{HERO.copyStrong}</strong>
        </motion.p>

        <motion.div variants={itemVariants} className="mt-[22px] w-full lg:mt-8 lg:w-[443px]">
          <Button
            ref={ctaRef}
            size="lg"
            className="w-full"
            onClick={(event) => openFlow(event.currentTarget)}
            aria-haspopup="dialog"
            aria-expanded={open}
          >
            {HERO.cta}
          </Button>
        </motion.div>

        <motion.p variants={itemVariants} className="mt-3 text-[12.5px] text-muted lg:mt-4 lg:text-xs">
          {HERO.note}
        </motion.p>

        {/* Mobile-only trust row */}
        <motion.ul
          variants={itemVariants}
          className="mt-[22px] flex items-center gap-[18px] lg:hidden"
        >
          {HERO.trust.map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              <TrustIcon name={item.icon} />
              <span className="text-[12.5px] font-semibold text-body">{item.label}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      {/* Desktop-only footer row of the hero */}
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0.15 : 0.5, ease: EASE, delay: 0.6 }}
        className="absolute inset-x-[76px] bottom-[46px] z-10 hidden items-center justify-between lg:flex"
      >
        {/* RTL: the model text leads so it sits on the right, the arrow on the left. */}
        <div className="flex flex-col items-start text-start">
          <p className="text-[23px] text-body">{HERO.modelLabel}</p>
          <p className="text-[clamp(1.3125rem,2.22vw,2rem)] text-fg">{PRODUCT_NAME_AR}</p>
        </div>
        <a
          href="#pickup"
          aria-label="انتقل إلى الأسفل"
          className="inline-flex size-14 items-center justify-center rounded-[28px] border-2 border-muted text-muted transition-colors duration-200 ease-quint hover:border-fg hover:text-fg"
        >
          <svg viewBox="0 0 30 30" width={30} height={30} aria-hidden>
            <path
              d="M15 7v16M15 23l-6-6M15 23l6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </motion.div>
    </section>
  );
}
