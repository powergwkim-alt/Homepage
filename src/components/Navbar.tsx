import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface NavbarProps {
  onOpenArchive: () => void;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Studio', href: '#studio' },
  { label: 'Philosophy', href: '#philosophy' },
] as const;

export function Navbar({ onOpenArchive, onOpenInquiry }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-5 md:px-12 md:py-6 flex items-center justify-between gap-8 mix-blend-difference text-white">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="display-font text-base md:text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          LITTLE LINE
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-xs font-medium tracking-[0.14em] uppercase"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 opacity-85 hover:opacity-100 transition-opacity after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenArchive}
            className="relative py-1 whitespace-nowrap shrink-0 uppercase tracking-[0.14em] opacity-85 hover:opacity-100 transition-opacity after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Archive
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase border border-white/40 hover:bg-white hover:text-black transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Inquire
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0A0A] text-white flex flex-col justify-between px-6 pt-28 pb-10 md:hidden"
          >
            <div className="flex flex-col gap-6 border-t border-white/15 pt-8">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="display-font text-3xl font-medium tracking-tight flex items-baseline justify-between py-2 border-b border-white/10"
                >
                  <span>{item.label}</span>
                  <span className="mono-font text-xs text-neutral-500">0{idx + 1}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenArchive();
                }}
                className="display-font text-3xl font-medium tracking-tight flex items-baseline justify-between py-2 border-b border-white/10 text-left cursor-pointer"
              >
                <span>Archive</span>
                <span className="mono-font text-xs text-neutral-500">04</span>
              </button>
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3.5 px-6 bg-white text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                Start a Commission Inquiry
              </button>
              <p className="text-xs text-neutral-400">Oslo · New York — Est. 2024</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
