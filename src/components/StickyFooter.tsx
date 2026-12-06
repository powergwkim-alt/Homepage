import { useState } from 'react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { ArchitecturalImage } from './ArchitecturalImage';
import { STUDIO_IMAGES } from '../data/projects';

interface StickyFooterProps {
  onOpenInquiry: () => void;
  onOpenArchive: () => void;
}

export function StickyFooter({ onOpenInquiry, onOpenArchive }: StickyFooterProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback: open inquiry modal if clipboard is unavailable
      onOpenInquiry();
    }
  };

  return (
    <footer className="footer-sticky flex flex-col justify-center items-center overflow-hidden px-6 py-20">
      {/* Background Architectural Study */}
      <div className="absolute inset-0 z-0">
        <ArchitecturalImage
          src={STUDIO_IMAGES.footer}
          alt="High-contrast monochrome architectural colonnade with light and shadow geometry"
          dark
          className="w-full h-full object-cover opacity-25 grayscale"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/50"
        />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 w-full max-w-[1100px] mx-auto text-center">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-400 mb-6">
          Accepting New Commissions · 2026–2027
        </p>

        <button
          type="button"
          onClick={onOpenInquiry}
          className="group inline-flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
        >
          <span className="display-font text-[clamp(3.25rem,10vw,8.5rem)] leading-[0.86] font-semibold tracking-tighter text-white group-hover:text-neutral-300 transition-colors duration-300">
            LET&apos;S BUILD
          </span>
          <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-neutral-300 group-hover:text-white transition-colors">
            Open Commission Brief
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </button>

        {/* Studio Directory */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 md:mt-24 text-left border-t border-white/15 pt-10">
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.16em] text-neutral-500 font-medium">
              Practice
            </span>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs text-neutral-300 hover:text-white transition-colors w-fit"
            >
              Selected Work
            </a>
            <button
              type="button"
              onClick={onOpenArchive}
              className="text-xs text-neutral-300 hover:text-white transition-colors text-left w-fit cursor-pointer"
            >
              Project Archive
            </button>
            <a
              href="#studio"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#studio')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs text-neutral-300 hover:text-white transition-colors w-fit"
            >
              Studio Profile
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.16em] text-neutral-500 font-medium">
              Oslo Studio
            </span>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Akersgata 12
              <br />
              0158 Oslo
              <br />
              Norway
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.16em] text-neutral-500 font-medium">
              Direct Contact
            </span>
            <button
              type="button"
              onClick={() => handleCopy('hello@littleline.studio', 'email')}
              className="inline-flex items-center gap-2 text-xs text-neutral-300 hover:text-white transition-colors text-left w-fit cursor-pointer"
            >
              <span>hello@littleline.studio</span>
              {copiedField === 'email' ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3 h-3 opacity-60" />
              )}
            </button>
            <button
              type="button"
              onClick={() => handleCopy('+47 22 33 44 55', 'phone')}
              className="mono-font inline-flex items-center gap-2 text-xs text-neutral-300 hover:text-white transition-colors text-left w-fit cursor-pointer"
            >
              <span>+47 22 33 44 55</span>
              {copiedField === 'phone' ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3 h-3 opacity-60" />
              )}
            </button>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <span className="mono-font text-xs uppercase tracking-[0.16em] text-neutral-500 font-medium">
              © 2026
            </span>
            <div className="text-xs text-neutral-400 uppercase tracking-[0.14em]">
              Little Line Architect Studio
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
