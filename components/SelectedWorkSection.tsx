'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, ImageIcon, X } from 'lucide-react';
import {
  SELECTED_WORK,
  type ServiceDiscipline,
  type WorkProject,
} from '@/lib/studio-data';
import { Reveal } from '@/components/Reveal';

interface SelectedWorkSectionProps {
  onInquireService: (service: ServiceDiscipline) => void;
}

const FILTER_OPTIONS: Array<'All' | ServiceDiscipline> = [
  'All',
  'Brand Identity',
  'Web Design',
  'Motion',
  'Illustration',
];

function ProjectThumbnail({
  project,
  hasFailed,
  onError,
  sizes,
  interactive = false,
}: {
  project: WorkProject;
  hasFailed: boolean;
  onError: () => void;
  sizes: string;
  interactive?: boolean;
}) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0A0A0A]">
      {!hasFailed ? (
        <Image
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          fill
          sizes={sizes}
          referrerPolicy="no-referrer"
          onError={onError}
          className={`object-cover ${
            interactive
              ? 'transition-transform duration-300 ease-out group-hover:scale-[1.03]'
              : ''
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0A0A0A] p-6 text-center text-[#FFFFFF]">
          <ImageIcon className="h-8 w-8 text-[#2F5FFF]" aria-hidden="true" />
          <span className="font-display text-lg font-extrabold">
            {project.title}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Section 3: Compact Selected Work Showcase
 * Clean #FFFFFF canvas with functional discipline filter tabs, 4 generated
 * portfolio showcase thumbnails, and an accessible Case Study Detail modal.
 */
export function SelectedWorkSection({
  onInquireService,
}: SelectedWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ServiceDiscipline>('All');
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeFilter === 'All'
      ? SELECTED_WORK
      : SELECTED_WORK.filter((project) => project.discipline === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const markImageFailed = (projectId: string) => {
    setFailedImages((prev) => ({ ...prev, [projectId]: true }));
  };

  return (
    <section
      id="work"
      className="w-full bg-[#FFFFFF] text-[#0A0A0A] py-20 sm:py-28 md:py-32 scroll-mt-16"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display font-extrabold text-[clamp(2.15rem,5.6vw,3.9rem)] leading-[1.06] tracking-[-0.025em] text-balance text-[#0A0A0A]">
                Selected work
              </h2>
              <p className="mt-3 max-w-lg text-base sm:text-lg leading-[1.6] text-[#0A0A0A]/75">
                A quick peek at recent launches across identity, web, motion,
                and illustration.
              </p>
            </div>
          </div>

          {/* Interactive Discipline Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer ${
                    isActive
                      ? 'bg-[#0A0A0A] text-[#FFFFFF]'
                      : 'bg-[#F5F3EF] text-[#0A0A0A] hover:bg-[#D6E0FF]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group flex h-full w-full flex-col rounded-2xl bg-[#F5F3EF] p-5 sm:p-6 text-left transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F5FFF] cursor-pointer"
              >
                <ProjectThumbnail
                  project={project}
                  hasFailed={!!failedImages[project.id]}
                  onError={() => markImageFailed(project.id)}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  interactive
                />

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    {/* Unboxed clean metadata with typographic separator */}
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A0A0A]/65">
                      <span className="text-[#2F5FFF]">{project.discipline}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl sm:text-[1.65rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0A0A0A] transition-colors duration-150 group-hover:text-[#2F5FFF]">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm sm:text-base leading-[1.55] text-[#0A0A0A]/80">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#0A0A0A]/10 pt-4 text-sm font-bold text-[#0A0A0A]">
                    <span className="transition-colors duration-150 group-hover:text-[#2F5FFF]">
                      Read case study
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-[#2F5FFF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0A0A0A]/80 p-0 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FFFFFF] p-6 sm:p-8 text-[#0A0A0A]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A0A0A]/65">
                  <span className="text-[#2F5FFF]">{selectedProject.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.year}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F3EF] text-[#0A0A0A] transition-colors duration-150 hover:bg-[#0A0A0A] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <h3
                id="case-study-title"
                className="mt-3 font-display text-3xl sm:text-4xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0A0A0A]"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-6">
                <ProjectThumbnail
                  project={selectedProject}
                  hasFailed={!!failedImages[selectedProject.id]}
                  onError={() => markImageFailed(selectedProject.id)}
                  sizes="(max-width: 640px) 100vw, 672px"
                />
              </div>

              <p className="mt-6 text-base sm:text-lg leading-[1.65] text-[#0A0A0A]/85">
                {selectedProject.summary}
              </p>

              {/* Deliverables & Measured Outcome */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F5F3EF] p-5">
                  <h4 className="font-display text-sm font-extrabold text-[#0A0A0A]">
                    Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm font-medium text-[#0A0A0A]/85">
                    {selectedProject.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check
                          className="h-4 w-4 shrink-0 text-[#2F5FFF]"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#D6E0FF] p-5 flex flex-col justify-between">
                  <h4 className="font-display text-sm font-extrabold text-[#0A0A0A]">
                    Measured Result
                  </h4>
                  <p className="mt-3 font-display text-lg sm:text-xl font-extrabold leading-[1.25] text-[#0A0A0A]">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#0A0A0A]/10 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const service = selectedProject.discipline;
                    setSelectedProject(null);
                    onInquireService(service);
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#2F5FFF] px-6 py-3 font-display text-base font-bold text-[#FFFFFF] whitespace-nowrap transition-colors duration-150 hover:bg-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer"
                >
                  <span>Start a similar project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#F5F3EF] px-5 py-3 text-sm font-bold text-[#0A0A0A] whitespace-nowrap transition-colors duration-150 hover:bg-[#D6E0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F5FFF] cursor-pointer"
                >
                  Back to work
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
