import type { CSSProperties } from 'react';

/**
 * The Ovfle logo: the Latin wordmark «Ovfle» (kit: C:\xampp\htdocs\ovfle-brand).
 * Poppins 500, −0.02em tracking, line-height 1, never wrapped, LTR and never
 * machine-translated. Size it with font-size (className). Its colour follows
 * the theme (`text-wordmark`: white on the dark page, navy on light, sky on
 * dark panels, as the kit specifies); pass `color` to fix it instead.
 */
export function OvfleWordmark({
  className = '',
  color,
}: {
  className?: string;
  color?: CSSProperties['color'];
}) {
  return (
    <span
      dir="ltr"
      lang="en"
      translate="no"
      className={`inline-block whitespace-nowrap font-latin font-medium leading-none tracking-[-0.02em] text-wordmark ${className}`}
      style={{ color }}
    >
      Ovfle
    </span>
  );
}
