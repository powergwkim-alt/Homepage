import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ArchitecturalImage } from './ArchitecturalImage';
import { FloorPlanSchematic } from './FloorPlanSchematic';
import type { ArchitecturalProject, ProjectCategory } from '../data/projects';

interface ArchiveModalProps {
  projects: ArchitecturalProject[];
  onClose: () => void;
  onSelectProject: (project: ArchitecturalProject) => void;
}

const CATEGORIES: Array<'All' | ProjectCategory> = ['All', 'Residential', 'Public', 'Concept'];

export function ArchiveModal({ projects, onClose, onSelectProject }: ArchiveModalProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const filteredProjects =
    filter === 'All' ? projects : projects.filter((item) => item.category === filter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-[#F5F5F7] text-[#0A0A0A] rounded-2xl border border-black/10 shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 md:px-10 py-6 bg-[#F5F5F7]/95 backdrop-blur-sm border-b border-black/10">
          <div>
            <p className="mono-font text-xs text-neutral-500">Complete Index · 2023–2026</p>
            <h2
              id="archive-modal-title"
              className="display-font text-2xl md:text-3xl font-semibold tracking-tight mt-1"
            >
              Project Archive
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            {/* Functional Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter projects by typology"
              className="inline-flex items-center gap-1 p-1 bg-black/5 rounded-lg"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={filter === category}
                  onClick={() => setFilter(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === category
                      ? 'bg-white text-[#0A0A0A] shadow-sm'
                      : 'text-neutral-600 hover:text-[#0A0A0A]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project archive"
              className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-black/10 bg-white hover:bg-[#0A0A0A] hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Grid of Archive Works */}
        <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group text-left bg-white border border-black/10 rounded-xl overflow-hidden flex flex-col justify-between hover:border-black/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-black/10">
                {project.image ? (
                  <ArchitecturalImage
                    src={project.image}
                    alt={`${project.title} in ${project.location}`}
                    fallbackTitle={project.title}
                    fallbackSubtitle={project.location}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <FloorPlanSchematic
                    variant={project.planVariant}
                    className="w-full h-full border-0 transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 mono-font">
                    <span>{project.index}</span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#0A0A0A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3 className="display-font text-xl font-semibold tracking-tight text-[#0A0A0A] mt-2">
                    {project.title}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.14em] text-neutral-500 mt-1">
                    {project.location}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/10 flex items-center gap-2 text-xs text-neutral-500 mono-font">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.area}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
