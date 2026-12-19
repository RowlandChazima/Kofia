'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/lib/studio-data';
import { Reveal } from '@/components/Reveal';

/**
 * Section 6: FAQ
 * Black #0A0A0A outer section framing #F5F3EF cream accordion cards with bold
 * black questions and smoothly rotating #2F5FFF brand-blue chevron icons.
 */
export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#0A0A0A] text-[#FFFFFF] py-20 sm:py-28 md:py-32 scroll-mt-16"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <Reveal>
          <h2 className="font-display font-extrabold text-[clamp(2.15rem,5.6vw,3.9rem)] leading-[1.06] tracking-[-0.025em] text-balance text-[#FFFFFF]">
            Questions, <span className="text-[#2F5FFF]">answered</span>
          </h2>
          <p className="mt-4 max-w-xl text-base sm:text-lg leading-[1.6] text-[#FFFFFF]/75">
            Everything you need to know about timelines, working solo with me,
            and getting started.
          </p>
        </Reveal>

        <div className="mt-10 sm:mt-12 space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <div className="overflow-hidden rounded-2xl bg-[#F5F3EF] text-[#0A0A0A]">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-[68px] w-full items-center justify-between gap-4 px-6 py-5 sm:px-8 sm:py-6 text-left transition-colors duration-150 hover:bg-[#D6E0FF]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2F5FFF] cursor-pointer"
                    >
                      <span className="font-display text-lg sm:text-2xl font-extrabold leading-[1.25] tracking-[-0.015em] text-[#0A0A0A]">
                        {item.question}
                      </span>

                      <span
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF]"
                        aria-hidden="true"
                      >
                        <ChevronDown
                          className={`h-6 w-6 text-[#2F5FFF] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                          strokeWidth={2.5}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#0A0A0A]/10 px-6 pb-6 pt-4 sm:px-8 sm:pb-7 sm:pt-5">
                          <p className="max-w-2xl text-base sm:text-lg leading-[1.65] text-[#0A0A0A]/80">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
