import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MENU_STRUCTURE } from '../data/churchData';

interface ChurchNavbarProps {
  onOpenNewFamily: () => void;
}

export function ChurchNavbar({ onOpenNewFamily }: ChurchNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#F7F5EF]/95 backdrop-blur-md border-b border-[#243C35]/10 text-[#243C35]'
            : 'bg-gradient-to-b from-black/55 to-transparent text-[#F7F5EF]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-sm sm:text-base md:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 truncate max-w-[calc(100vw-5.5rem)] lg:max-w-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B7855]"
          >
            춘천에서 하나님이 제일 기뻐하시는 교회
          </a>

          {/* Zone 2: Clean Single-Line Korean Navigation Links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium"
          >
            {MENU_STRUCTURE.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:transition-all after:duration-200 hover:after:w-full ${
                  scrolled
                    ? 'text-[#243C35]/85 hover:text-[#243C35] after:bg-[#9B7855]'
                    : 'text-[#F7F5EF]/90 hover:text-white after:bg-[#E9DCC5]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0 lg:hidden">
            <button
              type="button"
              aria-label={mobileMenuOpen ? '메뉴 닫기' : '전체 메뉴 열기'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-11 h-11 -mr-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9B7855]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#243C35] text-[#F7F5EF] flex flex-col justify-between px-6 pt-24 pb-8 overflow-y-auto lg:hidden"
          >
            <div className="divide-y divide-[#E9DCC5]/15 border-t border-[#E9DCC5]/15">
              {MENU_STRUCTURE.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  className="block py-4 group"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="serif-kr text-xl font-medium text-[#F7F5EF]">
                      {item.label}
                    </span>
                    <span className="text-xs text-[#E9DCC5]/75">
                      {item.subItems.join(' · ')}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="pt-8 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenNewFamily();
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-[#E9DCC5] text-[#243C35] text-sm font-semibold cursor-pointer"
              >
                새가족 환영 및 방문 신청
              </button>
              <p className="text-xs text-center text-[#E9DCC5]/70">
                WELCOME HOME · 춘천 순복음제일교회
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
