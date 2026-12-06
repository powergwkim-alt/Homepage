import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_DISPATCHES, type StudioDispatch } from '../data/projects';

export function StudioIntro() {
  const [activeDispatch, setActiveDispatch] = useState<string | null>(STUDIO_DISPATCHES[0].id);

  return (
    <section
      id="studio"
      className="py-24 md:py-32 px-6 md:px-16 max-w-[1440px] mx-auto bg-[var(--c-bg)]"
    >
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left Editorial Statement */}
        <div className="lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500 mb-6">
            Architectural Practice
          </p>
          <h2 className="display-font text-[clamp(2.25rem,4.2vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[#0A0A0A] max-w-2xl [text-wrap:balance]">
            We define the <span className="text-neutral-500">invisible lines</span> between nature and structure.
          </h2>
        </div>

        {/* Right Studio Context & Metadata */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full pt-1">
          <p className="text-base md:text-lg font-normal text-neutral-700 leading-relaxed max-w-xl">
            Little Line Architect Studio believes that the most profound architecture is often the quietest. We strip away the unnecessary to reveal the essential truth of a space, crafting environments that breathe across residential, civic, and adaptive reuse commissions.
          </p>

          <div className="mt-12 md:mt-16 pt-6 border-t border-black/10 grid grid-cols-3 gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500">Founded</span>
              <span className="mono-font text-sm font-medium text-[#0A0A0A]">2024</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500">Studios</span>
              <span className="text-sm font-medium text-[#0A0A0A]">Oslo / New York</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-neutral-500">Built Works</span>
              <span className="mono-font text-sm font-medium text-[#0A0A0A]">14 Projects</span>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Dispatches / Journal */}
      <div className="mt-20 pt-10 border-t border-black/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
              Studio Dispatches
            </p>
            <h3 className="display-font text-2xl font-medium tracking-tight text-[#0A0A0A] mt-2">
              Exhibitions, lectures &amp; monographs
            </h3>
          </div>
          <span className="mono-font text-xs text-neutral-500">2026 Program</span>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {STUDIO_DISPATCHES.map((dispatch: StudioDispatch) => {
            const isOpen = activeDispatch === dispatch.id;
            return (
              <div key={dispatch.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setActiveDispatch(isOpen ? null : dispatch.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left grid grid-cols-1 md:grid-cols-12 items-baseline gap-2 md:gap-6 group cursor-pointer focus-visible:outline-2 focus-visible:outline-black"
                >
                  <span className="md:col-span-3 mono-font text-xs text-neutral-500">
                    {dispatch.date} · {dispatch.category}
                  </span>
                  <span className="md:col-span-6 display-font text-base md:text-lg font-medium text-[#0A0A0A] group-hover:text-neutral-600 transition-colors">
                    {dispatch.title}
                  </span>
                  <span className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 text-xs text-neutral-500">
                    <span>{dispatch.location}</span>
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-45 text-[#0A0A0A]' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                    />
                  </span>
                </button>
                {isOpen && (
                  <div className="mt-3 md:grid md:grid-cols-12 md:gap-6">
                    <p className="md:col-start-4 md:col-span-7 text-sm text-neutral-600 leading-relaxed">
                      {dispatch.excerpt}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
