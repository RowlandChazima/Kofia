'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { STUDIO_INFO } from '@/lib/studio-data';

interface HeaderMenuProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onOpenContact: () => void;
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

const PRIMARY_NAV_LINKS = [
  { label: 'WORK', href: '#work' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'FAQ', href: '#faq' },
] as const;

/**
 * Sticky black header bar with quiet 44px blue-fez signature icon on the left
 * and single "MENU" toggle on the right expanding a full-screen overlay menu.
 */
export function HeaderMenu({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onOpenContact,
  copiedEmail,
  onCopyEmail,
}: HeaderMenuProps) {
  // Close overlay on Escape and lock body scroll while open
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMenu();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, onCloseMenu]);

  const handleAnchorClick = (href: string) => {
    onCloseMenu();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 sm:h-[72px] w-full bg-[#0A0A0A] border-b border-[#FFFFFF]/10">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6 sm:px-10">
          {/* Quiet signature logo mark (44px, never oversized) */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('#top');
            }}
            aria-label="KOFiA Studio — Back to top"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF]"
          >
            <Image
              src={STUDIO_INFO.logoIconPath}
              alt="KOFiA"
              width={44}
              height={44}
              priority
              referrerPolicy="no-referrer"
              className="h-11 w-11 object-contain"
            />
          </a>

          {/* Single clean MENU toggle button */}
          <button
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="kofia-menu-overlay"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-end px-1 font-display text-sm sm:text-base font-bold tracking-[0.1em] text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:text-[#2F5FFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF] cursor-pointer"
          >
            MENU
          </button>
        </div>
      </header>

      {/* Full-Screen Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="kofia-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0A0A0A] text-[#FFFFFF]"
          >
            {/* Top bar mirrored inside overlay */}
            <div className="h-16 sm:h-[72px] w-full border-b border-[#FFFFFF]/10">
              <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6 sm:px-10">
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick('#top');
                  }}
                  aria-label="KOFiA Studio — Back to top"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF]"
                >
                  <Image
                    src={STUDIO_INFO.logoIconPath}
                    alt="KOFiA"
                    width={44}
                    height={44}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 object-contain"
                  />
                </a>

                <button
                  type="button"
                  onClick={onCloseMenu}
                  aria-label="Close navigation menu"
                  className="inline-flex min-h-[44px] items-center gap-2 px-1 font-display text-sm sm:text-base font-bold tracking-[0.1em] text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:text-[#2F5FFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF] cursor-pointer"
                >
                  <span>CLOSE</span>
                  <X className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Overlay Body */}
            <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between overflow-y-auto px-6 py-10 sm:px-10 sm:py-14">
              {/* Large Stacked Primary Links */}
              <nav aria-label="Primary sections" className="flex flex-col gap-3 sm:gap-4">
                {PRIMARY_NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleAnchorClick(item.href);
                    }}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: idx * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group inline-flex min-h-[52px] w-fit items-baseline gap-4 font-display text-5xl sm:text-7xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#FFFFFF] transition-transform duration-150 hover:translate-x-2 hover:text-[#2F5FFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF]"
                  >
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </nav>

              {/* Social Links & Direct Email Action */}
              <div className="mt-12 border-t border-[#FFFFFF]/15 pt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-wrap items-center gap-6 sm:gap-8">
                  <a
                    href={STUDIO_INFO.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-lg sm:text-xl font-bold tracking-[0.04em] text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:text-[#2F5FFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF]"
                  >
                    <span>LINKEDIN</span>
                    <ArrowUpRight className="h-5 w-5 text-[#2F5FFF]" aria-hidden="true" />
                  </a>
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-lg sm:text-xl font-bold tracking-[0.04em] text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:text-[#2F5FFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF]"
                  >
                    <span>INSTAGRAM</span>
                    <ArrowUpRight className="h-5 w-5 text-[#2F5FFF]" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="inline-flex min-h-[44px] items-center text-lg sm:text-xl font-semibold text-[#D6E0FF] transition-colors duration-150 hover:text-[#2F5FFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF]"
                    >
                      {STUDIO_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={onCopyEmail}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FFFFFF]/10 px-3.5 py-2 text-sm font-semibold text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#2F5FFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onCloseMenu();
                      onOpenContact();
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#2F5FFF] px-6 py-3 font-display text-base font-bold text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#FFFFFF] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF] cursor-pointer"
                  >
                    Start a project
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
