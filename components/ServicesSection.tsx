'use client';

import {
  ArrowRight,
  Clapperboard,
  LayoutGrid,
  Palette,
  PenTool,
} from 'lucide-react';
import {
  SERVICES,
  type ServiceDiscipline,
  type ServiceItem,
} from '@/lib/studio-data';
import { Reveal } from '@/components/Reveal';

interface ServicesSectionProps {
  onSelectService: (service: ServiceDiscipline) => void;
}

function ServiceIcon({
  iconKey,
  className,
}: {
  iconKey: ServiceItem['iconKey'];
  className: string;
}) {
  switch (iconKey) {
    case 'palette':
      return <Palette className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'play':
      return <Clapperboard className={className} strokeWidth={1.85} aria-hidden="true" />;
    case 'pen':
      return <PenTool className={className} strokeWidth={1.85} aria-hidden="true" />;
  }
}

const BAND_THEME_CLASSES: Record<
  ServiceItem['theme'],
  {
    bg: string;
    heading: string;
    body: string;
    icon: string;
    link: string;
  }
> = {
  black: {
    bg: 'bg-[#0A0A0A]',
    heading: 'text-[#FFFFFF]',
    body: 'text-[#FFFFFF]/80',
    icon: 'text-[#FFFFFF]',
    link: 'text-[#2F5FFF] hover:text-[#FFFFFF]',
  },
  blue: {
    bg: 'bg-[#2F5FFF]',
    heading: 'text-[#FFFFFF]',
    body: 'text-[#FFFFFF]/90',
    icon: 'text-[#FFFFFF]',
    link: 'text-[#FFFFFF] hover:text-[#D6E0FF]',
  },
  cream: {
    bg: 'bg-[#F5F3EF]',
    heading: 'text-[#0A0A0A]',
    body: 'text-[#0A0A0A]/80',
    icon: 'text-[#0A0A0A]',
    link: 'text-[#2F5FFF] hover:text-[#0A0A0A]',
  },
};

/**
 * Section 4: Services
 * Four individual full-bleed edge-to-edge color-block bands alternating across
 * #0A0A0A (black), #2F5FFF (brand blue), #F5F3EF (cream), and #0A0A0A (black).
 */
export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-label="Studio services"
      className="w-full scroll-mt-16"
    >
      {SERVICES.map((service, index) => {
        const theme = BAND_THEME_CLASSES[service.theme];
        return (
          <div
            key={service.id}
            className={`w-full ${theme.bg} py-16 sm:py-24 md:py-28`}
          >
            <div className="mx-auto max-w-5xl px-6 sm:px-10">
              <Reveal delay={index * 0.04}>
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
                  {/* Left: Oversized headline + punchy 1-sentence description */}
                  <div className="max-w-2xl">
                    <h2
                      className={`font-display font-extrabold text-[clamp(2.25rem,6.5vw,4.5rem)] leading-[1.04] tracking-[-0.03em] text-balance ${theme.heading}`}
                    >
                      {service.title}
                    </h2>

                    <p
                      className={`mt-4 sm:mt-5 text-base sm:text-xl leading-[1.6] ${theme.body}`}
                    >
                      {service.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className={`mt-6 inline-flex min-h-[44px] items-center gap-2 font-display text-base font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF] cursor-pointer ${theme.link}`}
                    >
                      <span>Inquire about {service.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Right: Single crisp flat line icon illustration */}
                  <div className="shrink-0 self-start sm:self-center">
                    <ServiceIcon
                      iconKey={service.iconKey}
                      className={`h-12 w-12 sm:h-16 sm:w-16 ${theme.icon}`}
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        );
      })}
    </section>
  );
}
