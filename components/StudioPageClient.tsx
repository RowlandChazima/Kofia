'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { STUDIO_INFO, type ServiceDiscipline } from '@/lib/studio-data';
import { HeaderMenu } from '@/components/HeaderMenu';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { ServicesSection } from '@/components/ServicesSection';
import { TestimonialSection } from '@/components/TestimonialSection';
import { FaqSection } from '@/components/FaqSection';
import { ClosingCtaSection } from '@/components/ClosingCtaSection';
import { Footer } from '@/components/Footer';
import { ContactModal } from '@/components/ContactModal';

/**
 * Interactive single-page shell for KOFiA Studio.
 * Coordinates overlay menu, project contact modal pre-selection, and
 * clipboard copy feedback across all alternating color-block sections.
 */
export function StudioPageClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [preselectedService, setPreselectedService] =
    useState<ServiceDiscipline | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleOpenContact = useCallback((service: ServiceDiscipline | null = null) => {
    setPreselectedService(service);
    setContactOpen(true);
  }, []);

  const handleCloseContact = useCallback(() => {
    setContactOpen(false);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(STUDIO_INFO.email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = STUDIO_INFO.email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      setCopiedEmail(true);
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = setTimeout(() => {
        setCopiedEmail(false);
      }, 2200);
    } catch {
      // Fallback safely without breaking UI if clipboard is restricted
      window.location.href = `mailto:${STUDIO_INFO.email}`;
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#0A0A0A] text-[#FFFFFF]">
        {/* Sticky Black Navigation Header + Full-Screen Overlay Menu */}
        <HeaderMenu
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((prev) => !prev)}
          onCloseMenu={() => setMenuOpen(false)}
          onOpenContact={() => handleOpenContact(null)}
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
        />

        {/* Alternating Full-Bleed Color-Block Sections */}
        <main>
          {/* 1. Hero — Black (#0A0A0A) + Brand Blue highlights (#2F5FFF) */}
          <HeroSection onOpenContact={() => handleOpenContact(null)} />

          {/* 2. About — Brand Blue (#2F5FFF) */}
          <AboutSection />

          {/* 3. Selected Work — Pure White (#FFFFFF) */}
          <SelectedWorkSection
            onInquireService={(service) => handleOpenContact(service)}
          />

          {/* 4. Services — Alternating Black / Brand Blue / Cream / Black */}
          <ServicesSection
            onSelectService={(service) => handleOpenContact(service)}
          />

          {/* 5. Testimonial — White stage + Cream/Blue/Black stacked cards */}
          <TestimonialSection />

          {/* 6. FAQ — Black outer frame + Cream accordion cards */}
          <FaqSection />

          {/* 7. Closing CTA — Black (#0A0A0A) + Brand Blue highlights */}
          <ClosingCtaSection
            onOpenContact={() => handleOpenContact(null)}
            copiedEmail={copiedEmail}
            onCopyEmail={handleCopyEmail}
          />
        </main>

        {/* 8. Minimal Footer — Black (#0A0A0A) */}
        <Footer />

        {/* Interactive Contact Modal */}
        <ContactModal
          open={contactOpen}
          preselectedService={preselectedService}
          onClose={handleCloseContact}
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
        />
      </div>
    </MotionConfig>
  );
}
