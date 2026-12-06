import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ArchitecturalImage } from './ArchitecturalImage';
import { FloorPlanSchematic } from './FloorPlanSchematic';
import type { ArchitecturalProject } from '../data/projects';

interface CaseStudyModalProps {
  project: ArchitecturalProject;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onInquire: (projectTitle: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
  onInquire,
}: CaseStudyModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onNavigate]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white text-[#0A0A0A] rounded-2xl border border-black/10 shadow-2xl"
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 md:px-10 py-5 bg-white/95 backdrop-blur-sm border-b border-black/10">
          <div className="flex items-center gap-3 mono-font text-xs text-neutral-500">
            <span>Monograph {project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.coordinates}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-black/10 hover:bg-[#0A0A0A] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Media Plate */}
        <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-100 border-b border-black/10">
          {project.image ? (
            <ArchitecturalImage
              src={project.image}
              alt={`${project.title} in ${project.location}`}
              fallbackTitle={project.title}
              fallbackSubtitle={project.location}
              className="w-full h-full object-cover"
            />
          ) : (
            <FloorPlanSchematic variant={project.planVariant} className="w-full h-full border-0" />
          )}
        </div>

        {/* Case Study Body */}
        <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">
                {project.location}
              </p>
              <h2
                id="case-study-title"
                className="display-font text-3xl md:text-4xl font-semibold tracking-tight text-[#0A0A0A] mt-2"
              >
                {project.title}
              </h2>
            </div>

            <p className="text-base md:text-lg text-neutral-800 leading-relaxed font-medium">
              {project.summary}
            </p>

            <div className="space-y-4">
              {project.narrative.map((paragraph, idx) => (
                <p key={idx} className="text-sm md:text-base text-neutral-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Architectural Specs Sidebar */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:pl-8 lg:border-l border-black/10">
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500 mb-3">
                  Technical Index
                </h3>
                <dl className="divide-y divide-black/10 border-y border-black/10 text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-neutral-500">Typology</dt>
                    <dd className="font-medium text-[#0A0A0A]">{project.category}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-neutral-500">Year</dt>
                    <dd className="mono-font font-medium text-[#0A0A0A]">{project.year}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-neutral-500">Gross Area</dt>
                    <dd className="mono-font font-medium text-[#0A0A0A]">{project.area}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-neutral-500">Status</dt>
                    <dd className="font-medium text-[#0A0A0A]">{project.status}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-neutral-500">Partner in Charge</dt>
                    <dd className="font-medium text-[#0A0A0A]">{project.leadArchitect}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500 mb-2">
                  Primary Materials
                </h3>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  {project.materials.join(' · ')}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500 mb-2">
                  Sectional Schematic
                </h3>
                <FloorPlanSchematic variant={project.planVariant} className="h-32" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => onInquire(project.title)}
              className="w-full py-3 px-5 bg-[#0A0A0A] text-white hover:bg-neutral-800 text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
            >
              Inquire About Similar Commission
            </button>
          </div>
        </div>

        {/* Footer Pagination */}
        <div className="px-6 md:px-10 py-5 border-t border-black/10 flex items-center justify-between gap-4 bg-[#F9F9FB]">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-neutral-700 hover:text-[#0A0A0A] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous Project
          </button>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-neutral-700 hover:text-[#0A0A0A] cursor-pointer"
          >
            Next Project
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
