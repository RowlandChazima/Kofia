'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/studio-data';
import { Reveal } from '@/components/Reveal';

/**
 * Section 5: Testimonial
 * Stacked layered-paper card visual effect:
 * - Top card:    #F5F3EF cream
 * - Middle card: #2F5FFF brand blue peeking behind
 * - Back card:   #0A0A0A black peeking behind
 * Includes interactive deck navigation across attributable client testimonials.
 */
export function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const current = TESTIMONIALS[activeIndex];
  const total = TESTIMONIALS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="testimonial"
      aria-label="Client testimonials"
      className="w-full bg-[#FFFFFF] text-[#0A0A0A] py-20 sm:py-28 md:py-32 scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <Reveal>
          {/* Layered Paper Card Stack */}
          <div className="relative mx-auto pt-4 pb-8 sm:pb-10">
            {/* Back Layer — Black Card Peeking Out */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-6 bottom-2 sm:inset-x-5 sm:top-8 sm:bottom-2 rounded-3xl bg-[#0A0A0A] -rotate-2 transition-transform duration-200"
            />

            {/* Middle Layer — Brand Blue Card Peeking Out */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1.5 top-5 bottom-4 sm:inset-x-2.5 sm:top-6 sm:bottom-4 rounded-3xl bg-[#2F5FFF] rotate-[1.5deg] transition-transform duration-200"
            />

            {/* Front Foreground Card — Cream Paper */}
            <div className="relative rounded-3xl border-2 border-[#0A0A0A] bg-[#F5F3EF] p-7 sm:p-12 md:p-14">
              <div className="flex items-center justify-between gap-4">
                <Quote
                  className="h-9 w-9 sm:h-11 sm:w-11 text-[#2F5FFF]"
                  strokeWidth={2}
                  aria-hidden="true"
                />

                {/* Clean numeric counter + deck controls */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <span
                    aria-live="polite"
                    className="font-display text-sm font-bold tabular-nums text-[#0A0A0A]/65 mr-1"
                  >
                    0{activeIndex + 1} / 0{total}
                  </span>

                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFFFFF] border border-[#0A0A0A]/15 text-[#0A0A0A] transition-colors duration-150 hover:bg-[#2F5FFF] hover:border-[#2F5FFF] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer"
                  >
                    <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2F5FFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer"
                  >
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-7 sm:mt-8"
                >
                  <blockquote className="font-display text-xl sm:text-3xl font-bold leading-[1.35] tracking-[-0.015em] text-[#0A0A0A]">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>

                  {/* Attributable Client Author Row */}
                  <div className="mt-8 sm:mt-10 flex items-center gap-4 border-t border-[#0A0A0A]/10 pt-6">
                    <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#0A0A0A] bg-[#2F5FFF] font-display text-lg font-extrabold text-[#FFFFFF]">
                      {!failedImages[current.id] ? (
                        <Image
                          src={current.photo}
                          alt={`${current.name}, ${current.title} at ${current.company}`}
                          fill
                          sizes="64px"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [current.id]: true,
                            }))
                          }
                          className="object-cover grayscale"
                        />
                      ) : (
                        <span>{current.initials}</span>
                      )}
                    </div>

                    <div>
                      <p className="font-display text-lg sm:text-xl font-extrabold leading-tight text-[#0A0A0A]">
                        {current.name}
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-medium text-[#0A0A0A]/70">
                        <span>{current.title}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{current.company}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
