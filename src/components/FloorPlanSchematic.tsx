import type { ArchitecturalProject } from '../data/projects';

interface FloorPlanSchematicProps {
  variant: ArchitecturalProject['planVariant'];
  className?: string;
}

export function FloorPlanSchematic({ variant, className = '' }: FloorPlanSchematicProps) {
  return (
    <div
      className={`relative flex items-center justify-center bg-[#F9F9FB] border border-black/10 p-6 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-h-40 text-[#0A0A0A]"
      >
        {/* Subtle drafting axis lines */}
        <line x1="12" y1="80" x2="228" y2="80" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />
        <line x1="120" y1="12" x2="120" y2="148" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 3" />

        {variant === 'courtyard' && (
          <>
            <rect x="34" y="28" width="172" height="104" stroke="currentColor" strokeWidth="1.5" />
            <rect x="86" y="54" width="68" height="52" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="34" y1="54" x2="86" y2="54" stroke="currentColor" strokeWidth="1" />
            <line x1="154" y1="106" x2="206" y2="106" stroke="currentColor" strokeWidth="1" />
          </>
        )}

        {variant === 'tower' && (
          <>
            <rect x="64" y="20" width="112" height="120" stroke="currentColor" strokeWidth="1.5" />
            <rect x="88" y="42" width="64" height="76" stroke="currentColor" strokeWidth="1" />
            <line x1="64" y1="60" x2="176" y2="60" stroke="currentColor" strokeOpacity="0.4" />
            <line x1="64" y1="100" x2="176" y2="100" stroke="currentColor" strokeOpacity="0.4" />
          </>
        )}

        {variant === 'cantilever' && (
          <>
            <rect x="36" y="44" width="96" height="72" stroke="currentColor" strokeWidth="1.5" />
            <rect x="104" y="58" width="104" height="44" stroke="currentColor" strokeWidth="1.5" fill="#F9F9FB" />
            <line x1="36" y1="44" x2="104" y2="58" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="36" y1="116" x2="104" y2="102" stroke="currentColor" strokeOpacity="0.35" />
          </>
        )}

        {variant === 'pavilion' && (
          <>
            <line x1="28" y1="38" x2="212" y2="38" stroke="currentColor" strokeWidth="2" />
            <line x1="28" y1="122" x2="212" y2="122" stroke="currentColor" strokeWidth="2" />
            <rect x="66" y="52" width="108" height="56" stroke="currentColor" strokeWidth="1" />
            <circle cx="120" cy="80" r="14" stroke="currentColor" strokeWidth="1" />
          </>
        )}

        {variant === 'atrium' && (
          <>
            <rect x="44" y="28" width="152" height="104" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="120" cy="80" r="28" stroke="currentColor" strokeWidth="1.25" />
            <line x1="44" y1="80" x2="92" y2="80" stroke="currentColor" strokeOpacity="0.35" />
            <line x1="148" y1="80" x2="196" y2="80" stroke="currentColor" strokeOpacity="0.35" />
          </>
        )}

        {variant === 'monolith' && (
          <>
            <rect x="42" y="46" width="58" height="68" stroke="currentColor" strokeWidth="1.5" />
            <rect x="140" y="46" width="58" height="68" stroke="currentColor" strokeWidth="1.5" />
            <line x1="100" y1="68" x2="140" y2="68" stroke="currentColor" strokeWidth="1.25" />
            <line x1="100" y1="92" x2="140" y2="92" stroke="currentColor" strokeWidth="1.25" />
          </>
        )}
      </svg>
    </div>
  );
}
