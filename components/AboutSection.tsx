'use client';

import { ABOUT_STATS } from '@/lib/studio-data';
import { Reveal } from '@/components/Reveal';

/**
 * Section 2: About
 * Full-bleed #2F5FFF brand-blue block with crisp #FFFFFF solo-founder copy
 * followed by two oversized tabular stat callouts.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full bg-[#2F5FFF] text-[#FFFFFF] py-20 sm:py-28 md:py-32 scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <Reveal>
          <h2 className="font-display font-extrabold text-[clamp(2.15rem,5.8vw,4.15rem)] leading-[1.06] tracking-[-0.025em] text-balance text-[#FFFFFF]">
            A little about me
          </h2>

          <p className="mt-6 sm:mt-8 max-w-2xl text-lg sm:text-xl md:text-2xl font-medium leading-[1.6] text-[#FFFFFF]/95">
            I&apos;m the independent designer behind KOFiA. No bloated agency
            layers, no templated playbooks—just bold typography, flat fearless
            color, and hands-on craft built directly with you from rough sketch
            to launch day.
          </p>
        </Reveal>

        {/* Two Large Tabular Stat Callouts */}
        <Reveal delay={0.08}>
          <div className="mt-14 sm:mt-16 grid grid-cols-1 gap-10 border-t border-[#FFFFFF]/25 pt-10 sm:grid-cols-2 sm:gap-12">
            {ABOUT_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display font-extrabold tabular-nums text-[clamp(3.75rem,11vw,6rem)] leading-none tracking-[-0.03em] text-[#FFFFFF]">
                  {stat.value}
                </span>
                <span className="mt-3 text-base sm:text-lg font-medium text-[#FFFFFF]/90">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
