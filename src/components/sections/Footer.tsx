'use client';

import { FOOTER, FOOTER_LINKS } from '@/lib/content';
import { Reveal, RevealItem } from '../ui/Reveal';
import { OvfleWordmark } from '@/components/brand/OvfleWordmark';

export function Footer() {
  return (
    // In the light theme the footer is a navy panel, as on ovfle.wafi.sa.
    <footer data-theme="dark" className="border-t border-line bg-page px-gutter pb-10 pt-7 lg:border-line-2 lg:px-20 lg:py-6">
      <Reveal
        as="div"
        className="mobile-col flex flex-col items-start gap-3.5 lg:max-w-[1280px] lg:flex-row lg:items-center lg:justify-between lg:gap-8"
      >
        <RevealItem className="shrink-0">
          <OvfleWordmark className="text-[1.75rem] lg:text-[2rem]" />
        </RevealItem>

        <RevealItem as="div" className="w-full lg:w-auto">
          <nav aria-label="روابط التذييل">
            <ul className="flex flex-wrap items-start gap-x-[18px] gap-y-2 text-[13px] text-body lg:gap-x-8 lg:text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center transition-colors duration-200 ease-quint hover:text-fg lg:min-h-0 lg:min-w-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </RevealItem>

        <RevealItem
          as="p"
          className="min-w-full text-[12.5px] leading-[1.7] text-muted lg:min-w-0 lg:shrink-0 lg:text-sm lg:text-warm"
        >
          {FOOTER.copyright}
        </RevealItem>
      </Reveal>
    </footer>
  );
}
