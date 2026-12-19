'use client';

import { STUDIO_INFO } from '@/lib/studio-data';

/**
 * Section 8: Minimal Footer
 * Stark #0A0A0A canvas, quiet copyright notice, and social links in #2F5FFF.
 */
export function Footer() {
  return (
    <footer className="w-full bg-[#0A0A0A] text-[#FFFFFF] border-t border-[#FFFFFF]/10 py-10 sm:py-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 px-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p className="text-sm font-medium text-[#FFFFFF]/60">
          &copy; {STUDIO_INFO.copyrightYear} {STUDIO_INFO.name}. All rights
          reserved.
        </p>

        <nav aria-label="Social and contact links" className="flex flex-wrap items-center gap-6">
          <a
            href={STUDIO_INFO.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center font-display text-sm sm:text-base font-bold text-[#2F5FFF] whitespace-nowrap transition-colors duration-150 hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF]"
          >
            LinkedIn
          </a>
          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center font-display text-sm sm:text-base font-bold text-[#2F5FFF] whitespace-nowrap transition-colors duration-150 hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF]"
          >
            Instagram
          </a>
          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="inline-flex min-h-[44px] items-center font-display text-sm sm:text-base font-bold text-[#2F5FFF] whitespace-nowrap transition-colors duration-150 hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF]"
          >
            {STUDIO_INFO.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
