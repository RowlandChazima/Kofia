'use client';

import { ArrowRight, Check, Copy } from 'lucide-react';
import { STUDIO_INFO } from '@/lib/studio-data';
import { Reveal } from '@/components/Reveal';

interface ClosingCtaSectionProps {
  onOpenContact: () => void;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

/**
 * Section 7: Closing CTA
 * Bold #0A0A0A block with #2F5FFF highlighted invitation statement, primary
 * interactive contact modal trigger, and one-click email copy action.
 */
export function ClosingCtaSection({
  onOpenContact,
  copiedEmail,
  onCopyEmail,
}: ClosingCtaSectionProps) {
  return (
    <section
      id="contact"
      className="w-full bg-[#0A0A0A] text-[#FFFFFF] border-t border-[#FFFFFF]/10 py-20 sm:py-28 md:py-36 scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <Reveal>
          <h2 className="font-display font-extrabold text-[clamp(2.35rem,7vw,5rem)] leading-[1.06] tracking-[-0.03em] text-balance text-[#FFFFFF]">
            You&apos;ve got <span className="text-[#2F5FFF]">ideas</span> &amp;
            I&apos;ve got the <span className="text-[#2F5FFF]">skills</span>.
            Let&apos;s <span className="text-[#2F5FFF]">connect!</span>
          </h2>

          <div className="mt-10 sm:mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            {/* Primary Contact Button */}
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex min-h-[56px] items-center justify-center gap-3 rounded-2xl bg-[#FFFFFF] px-8 py-4 font-display text-lg sm:text-xl font-extrabold text-[#0A0A0A] whitespace-nowrap transition-colors duration-150 hover:bg-[#2F5FFF] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF] cursor-pointer"
            >
              <span>Start a project</span>
              <ArrowRight className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>

            {/* Quick Email Copy Action */}
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-2xl border border-[#FFFFFF]/20 px-5 py-3 text-base font-semibold text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:border-[#2F5FFF] hover:text-[#2F5FFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[#2F5FFF]" strokeWidth={2.5} aria-hidden="true" />
                  <span>Copied {STUDIO_INFO.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#2F5FFF]" aria-hidden="true" />
                  <span>{STUDIO_INFO.email}</span>
                </>
              )}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
