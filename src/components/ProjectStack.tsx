import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArchitecturalImage } from './ArchitecturalImage';
import type { ArchitecturalProject } from '../data/projects';

interface ProjectStackProps {
  projects: ArchitecturalProject[];
  onSelectProject: (project: ArchitecturalProject) => void;
  onOpenArchive: () => void;
}

interface StackCardProps {
  project: ArchitecturalProject;
  totalCount: number;
  isLast: boolean;
  onSelect: (project: ArchitecturalProject) => void;
}

function StackCard({ project, totalCount, isLast, onSelect }: StackCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, isLast || prefersReducedMotion ? 1 : 0.94]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [1, isLast || prefersReducedMotion ? 1 : 0.72]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isLast || prefersReducedMotion ? 0 : -18]
  );

  return (
    <div
      ref={cardRef}
      className="sticky top-16 md:top-20 min-h-[76vh] lg:h-[78vh] w-full flex items-center justify-center mb-10 md:mb-14"
    >
      <motion.article
        style={{ scale, opacity, y }}
        className="w-full h-full bg-white border border-black/10 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.09)] will-change-transform"
      >
        {/* Left Content Column */}
        <div className="lg:col-span-5 p-7 md:p-11 flex flex-col justify-between border-t lg:border-t-0 lg:border-r border-black/10 order-2 lg:order-1">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="mono-font text-xs text-neutral-500">
                {project.index} / 0{totalCount}
              </span>
              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`Open case study for ${project.title}`}
                className="w-10 h-10 inline-flex items-center justify-center border border-black/10 rounded-full hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <h3 className="display-font text-2xl md:text-4xl font-semibold tracking-tight text-[#0A0A0A] mt-6">
              {project.title}
            </h3>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500 mt-2">
              {project.location}
            </p>
          </div>

          <div className="space-y-6 mt-8 lg:mt-0">
            <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
              {project.summary}
            </p>

            {/* Zero-pill typographic metadata + single action */}
            <div className="pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-neutral-500 mono-font">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.area}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0A0A0A] hover:opacity-65 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
              >
                Case Study
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Architectural Photography Column */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`View ${project.title} architectural photography and specs`}
          className="lg:col-span-7 relative w-full h-64 sm:h-80 lg:h-full overflow-hidden order-1 lg:order-2 group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-black"
        >
          <ArchitecturalImage
            src={project.image}
            alt={`${project.title} in ${project.location}`}
            fallbackTitle={project.title}
            fallbackSubtitle={project.location}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </button>
      </motion.article>
    </div>
  );
}

export function ProjectStack({ projects, onSelectProject, onOpenArchive }: ProjectStackProps) {
  return (
    <section
      id="work"
      className="py-16 md:py-24 px-6 md:px-16 max-w-[1440px] mx-auto bg-[var(--c-bg)]"
    >
      <div className="mb-14 md:mb-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500 mb-3">
            Selected Works
          </p>
          <h2 className="display-font text-3xl md:text-5xl font-semibold tracking-tight text-[#0A0A0A] leading-[1.05]">
            Featured Projects
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenArchive}
          className="group inline-flex items-center gap-2.5 px-5 py-2.5 border border-black/15 bg-white hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
        >
          View Full Archive
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </div>

      <div className="max-w-[1200px] mx-auto pb-8">
        {projects.map((project, index) => (
          <StackCard
            key={project.id}
            project={project}
            totalCount={projects.length}
            isLast={index === projects.length - 1}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
