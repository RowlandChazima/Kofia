'use client';

import { ArrowRight } from 'lucide-react';
import { CLIENT_MARKS } from '@/lib/studio-data';

interface HeroSectionProps {
  onOpenContact: () => void;
}

/**
 * Section 1: Hero
 * Stark #0A0A0A canvas dominated by oversized chunky display typography,
 * with the four core services highlighted in #2F5FFF brand blue and a clean
 * row of client brand marks below.
 */
export function HeroSection({ onOpenContact }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="w-full bg-[#0A0A0A] text-[#FFFFFF] pt-14 pb-20 sm:pt-20 sm:pb-24 md:pt-24 md:pb-28"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        {/* Dominant Typographic Statement — zero-latency above-the-fold availability */}
        <h1 className="font-display font-extrabold text-[clamp(2.35rem,7.4vw,5.25rem)] leading-[1.06] tracking-[-0.03em] text-balance text-[#FFFFFF]">
          An independent studio specializing in{' '}
          <span className="text-[#2F5FFF]">Brand Identity</span>,{' '}
          <span className="text-[#2F5FFF]">Web Design</span>,{' '}
          <span className="text-[#2F5FFF]">Motion</span> &amp;{' '}
          <span className="text-[#2F5FFF]">Illustration</span>.
        </h1>

        {/* Concise Subheading + Single Primary Action */}
        <div className="mt-8 sm:mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-base sm:text-lg leading-[1.65] text-[#FFFFFF]/80">
            Sharp, playful visual systems crafted solo at KOFiA for ambitious
            founders and culture-forward brands.
          </p>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex min-h-[52px] shrink-0 items-center gap-2.5 rounded-xl bg-[#2F5FFF] px-7 py-3.5 font-display text-base sm:text-lg font-bold text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#FFFFFF] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF] cursor-pointer"
          >
            <span>Start a project</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Client Brand Logos Row */}
        <div className="mt-16 sm:mt-20 border-t border-[#FFFFFF]/15 pt-10">
          <p className="text-xs sm:text-sm font-medium text-[#FFFFFF]/60">
            Selected founders &amp; teams I have worked with
          </p>
          <ul
            aria-label="Client brands"
            className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:flex-wrap sm:items-center sm:justify-between"
          >
            {CLIENT_MARKS.map((client) => (
              <li
                key={client.name}
                className={`font-display text-lg sm:text-xl text-[#FFFFFF]/75 transition-colors duration-150 hover:text-[#FFFFFF] select-none ${client.style}`}
              >
                {client.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
