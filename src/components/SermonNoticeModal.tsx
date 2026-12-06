import { useEffect } from 'react';
import { X } from 'lucide-react';
import { motion } from 'motion/react';
import type { ChurchNotice } from '../data/churchData';

interface SermonNoticeModalProps {
  notice: ChurchNotice;
  onClose: () => void;
}

export function SermonNoticeModal({ notice, onClose }: SermonNoticeModalProps) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#14221E]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#F7F5EF] text-[#1C2623] rounded-2xl border border-[#243C35]/15 shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-5 bg-[#F7F5EF]/95 backdrop-blur-sm border-b border-[#243C35]/12">
          <span className="text-xs font-medium text-[#9B7855]">
            {notice.category} · {notice.date}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="글 닫기"
            className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-[#243C35]/15 hover:bg-[#243C35] hover:text-[#F7F5EF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 md:p-10 space-y-6">
          <div className="space-y-2 border-b border-[#243C35]/12 pb-6">
            <h2 id="notice-modal-title" className="serif-kr text-2xl md:text-3xl font-semibold text-[#243C35]">
              {notice.title}
            </h2>
            <p className="text-sm text-[#5A6560]">
              {notice.speakerOrAuthor}
              {notice.scripture ? ` · ${notice.scripture}` : ''}
            </p>
          </div>

          <div className="space-y-4 text-base leading-[1.85] text-[#1C2623]">
            {notice.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
