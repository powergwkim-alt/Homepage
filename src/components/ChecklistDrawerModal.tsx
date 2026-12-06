import { useEffect, type ChangeEvent } from 'react';
import { Check, ImagePlus, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { PreparationCheckItem } from '../data/churchData';

interface ChecklistDrawerModalProps {
  checklist: PreparationCheckItem[];
  churchAddress: string;
  churchPhone: string;
  onToggleItem: (id: string) => void;
  onUploadPhoto: (slot: 'exterior' | 'sanctuary' | 'pastor', url: string) => void;
  onUpdateAddress: (val: string) => void;
  onUpdatePhone: (val: string) => void;
  onClose: () => void;
}

export function ChecklistDrawerModal({
  checklist,
  churchAddress,
  churchPhone,
  onToggleItem,
  onUploadPhoto,
  onUpdateAddress,
  onUpdatePhone,
  onClose,
}: ChecklistDrawerModalProps) {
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

  const completedCount = checklist.filter((item) => item.done).length;

  const handleFileChange = (
    slot: 'exterior' | 'sanctuary' | 'pastor',
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPhoto(slot, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#14221E]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-modal-title"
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
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-5 bg-[#243C35] text-[#F7F5EF]">
          <div>
            <p className="mono-font text-xs text-[#E9DCC5]">
              진행 현황 · {completedCount} / {checklist.length} 준비
            </p>
            <h2 id="checklist-modal-title" className="serif-kr text-xl md:text-2xl font-semibold mt-0.5">
              홈페이지 제작 자료 체크리스트
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="체크리스트 닫기"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#E9DCC5]/30 text-[#F7F5EF] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          {/* Quick Address / Phone Preview Editor */}
          <div className="p-5 rounded-xl bg-white border border-[#243C35]/12 space-y-4">
            <h3 className="text-sm font-semibold text-[#243C35]">
              실제 교회 정보 바로 반영하기
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs text-[#5A6560]">교회 도로명 주소</span>
                <input
                  type="text"
                  value={churchAddress}
                  onChange={(e) => onUpdateAddress(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F7F5EF] border border-[#243C35]/15 rounded-lg focus:outline-none focus:border-[#243C35]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-[#5A6560]">대표 전화번호</span>
                <input
                  type="text"
                  value={churchPhone}
                  onChange={(e) => onUpdatePhone(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F7F5EF] border border-[#243C35]/15 rounded-lg focus:outline-none focus:border-[#243C35]"
                />
              </label>
            </div>
          </div>

          {/* 7-Item Checklist */}
          <div className="divide-y divide-[#243C35]/12 border-y border-[#243C35]/12">
            {checklist.map((item) => (
              <div key={item.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onToggleItem(item.id)}
                  className="flex items-start gap-3 text-left cursor-pointer"
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      item.done
                        ? 'bg-[#243C35] border-[#243C35] text-[#F7F5EF]'
                        : 'bg-white border-[#243C35]/30'
                    }`}
                  >
                    {item.done && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span>
                    <span
                      className={`block text-sm font-semibold ${
                        item.done ? 'text-[#243C35]' : 'text-[#1C2623]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="block text-xs text-[#5A6560] mt-0.5">{item.detail}</span>
                  </span>
                </button>

                {item.photoSlot && (
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E9DCC5]/65 hover:bg-[#E9DCC5] text-xs font-medium text-[#243C35] cursor-pointer shrink-0 self-start sm:self-center">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>원본 사진 교체</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(item.photoSlot!, e)}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
