'use client';

import { AnimatePresence, motion } from 'motion/react';
import { EASE } from '@/lib/motion';
import { useMotionPrefs } from '@/hooks/useMotionPrefs';

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" width={14} height={14} aria-hidden className={className}>
      <path
        d="M2.92 7l2.33 2.33L11.08 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The check pops in when a tile becomes the selected one. */
export function Check({ className }: { className?: string }) {
  const { reduced } = useMotionPrefs();
  return (
    <AnimatePresence initial={false}>
      <motion.span
        key="check"
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={
          reduced ? { duration: 0.15 } : { type: 'spring', stiffness: 520, damping: 22 }
        }
        className={`inline-flex shrink-0 ${className ?? ''}`}
      >
        <CheckIcon />
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * The radio mark every tile carries: an empty ring, filled with a pink dot
 * once the tile is the chosen one.
 */
export function RadioMark({ selected, className = '' }: { selected: boolean; className?: string }) {
  const { reduced } = useMotionPrefs();
  return (
    <span
      aria-hidden
      className={`grid size-[18px] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors duration-200 ease-quint ${
        selected ? 'border-accent' : 'border-fg/30'
      } ${className}`}
    >
      <AnimatePresence initial={false}>
        {selected ? (
          <motion.span
            key="dot"
            initial={reduced ? { opacity: 0 } : { scale: 0 }}
            animate={reduced ? { opacity: 1 } : { scale: 1 }}
            exit={reduced ? { opacity: 0 } : { scale: 0 }}
            transition={reduced ? { duration: 0.15 } : { type: 'spring', stiffness: 520, damping: 26 }}
            className="size-2 rounded-full bg-primary"
          />
        ) : null}
      </AnimatePresence>
    </span>
  );
}

/**
 * A selectable tile in the purchase flow. `variant` switches between the
 * bottom-sheet styling (frames 463:936 / 463:157) and the desktop modal
 * styling (frames 463:247 / 467:449).
 */
export function OptionTile({
  selected,
  onSelect,
  children,
  label,
  className = '',
  variant = 'sheet',
  disabled = false,
  mark = 'corner',
}: {
  /**
   * Where the radio mark goes: `corner` pins it to the tile's top start
   * corner (compact grid tiles); `inline` puts it first in the row, i.e. on
   * the right in RTL (wide tiles).
   */
  mark?: 'corner' | 'inline';
  /** Shown but not selectable (e.g. an out-of-stock storage tier). */
  disabled?: boolean;
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
  label: string;
  className?: string;
  variant?: 'sheet' | 'modal';
}) {
  const { reduced } = useMotionPrefs();

  const base =
    variant === 'sheet'
      ? selected
        ? 'border-2 border-accent bg-accent/[0.08]'
        : 'border border-line-2 bg-card'
      : selected
        ? 'border-[1.5px] border-accent bg-modal-tile-on'
        : 'border border-modal-tile-line bg-modal-tile';

  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={label}
      onClick={disabled ? undefined : onSelect}
      disabled={disabled}
      whileTap={reduced || disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.2, ease: EASE }}
      className={`relative flex min-h-11 items-center justify-center rounded-2xl transition-colors duration-200 ease-quint ${base} ${
        disabled ? 'cursor-not-allowed opacity-45' : ''
      } ${className}`}
    >
      {mark === 'inline' ? (
        <RadioMark selected={selected} />
      ) : (
        <RadioMark selected={selected} className="absolute start-2 top-2 !size-4" />
      )}
      {children}
    </motion.button>
  );
}
