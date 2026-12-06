import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { motion } from 'motion/react';

interface NewFamilyModalProps {
  onClose: () => void;
}

export function NewFamilyModal({ onClose }: NewFamilyModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceChoice, setServiceChoice] = useState('주일 2부 예배 (오전 11:00)');
  const [familyCount, setFamilyCount] = useState('1명 (본인)');
  const [prayerNote, setPrayerNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#14221E]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-family-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#F7F5EF] text-[#1C2623] rounded-2xl border border-[#243C35]/15 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-5 bg-[#243C35] text-[#F7F5EF]">
          <div>
            <p className="editorial-en text-xs uppercase tracking-[0.2em] text-[#E9DCC5]">
              WELCOME HOME
            </p>
            <h2 id="new-family-title" className="serif-kr text-xl md:text-2xl font-semibold mt-0.5">
              새가족 환영 및 방문 신청
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="새가족 등록 창 닫기"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#E9DCC5]/30 text-[#F7F5EF] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 md:p-10 text-center space-y-5">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#243C35] text-[#E9DCC5] flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="serif-kr text-2xl font-semibold text-[#243C35]">
                진심으로 환영합니다, {name} 님
              </h3>
              <p className="text-sm md:text-base text-[#5A6560] leading-relaxed max-w-md mx-auto">
                방문 신청이 따뜻하게 접수되었습니다. 선택하신 <strong className="text-[#243C35]">{serviceChoice}</strong> 시간에 맞추어 1층 로비에서 새가족 안내팀이 반갑게 맞이해 드리겠습니다.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-full bg-[#243C35] text-[#F7F5EF] text-sm font-medium hover:bg-[#1a2c27] transition-colors cursor-pointer"
            >
              홈페이지로 돌아가기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
            <p className="text-sm text-[#5A6560] leading-relaxed">
              방문 전 간단한 정보를 남겨주시면 주차 안내와 새가족실 자리를 미리 준비해 두겠습니다.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#243C35]">성함 *</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#243C35]/15 rounded-xl focus:outline-none focus:border-[#243C35]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#243C35]">연락처 *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#243C35]/15 rounded-xl focus:outline-none focus:border-[#243C35]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#243C35]">참석 예정 예배</span>
                <select
                  value={serviceChoice}
                  onChange={(e) => setServiceChoice(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#243C35]/15 rounded-xl focus:outline-none focus:border-[#243C35]"
                >
                  <option value="주일 1부 예배 (오전 09:00)">주일 1부 예배 (오전 09:00)</option>
                  <option value="주일 2부 예배 (오전 11:00)">주일 2부 예배 (오전 11:00)</option>
                  <option value="주일 오후 찬양예배 (오후 14:00)">주일 오후 찬양예배 (오후 14:00)</option>
                  <option value="수요 말씀예배 (수요일 19:30)">수요 말씀예배 (수요일 19:30)</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#243C35]">동반 인원</span>
                <select
                  value={familyCount}
                  onChange={(e) => setFamilyCount(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#243C35]/15 rounded-xl focus:outline-none focus:border-[#243C35]"
                >
                  <option value="1명 (본인)">1명 (본인)</option>
                  <option value="2명 (부부·지인)">2명 (부부·지인)</option>
                  <option value="3명 이상 (자녀 동반 가족)">3명 이상 (자녀 동반 가족)</option>
                </select>
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#243C35]">기도 제목 또는 문의사항</span>
              <textarea
                rows={3}
                value={prayerNote}
                onChange={(e) => setPrayerNote(e.target.value)}
                placeholder="유아실 이용 여부, 주차 안내 요청, 기도 제목 등을 자유롭게 적어주세요."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#243C35]/15 rounded-xl focus:outline-none focus:border-[#243C35] resize-none"
              />
            </label>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm text-[#5A6560] hover:text-[#243C35] cursor-pointer"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#243C35] text-[#F7F5EF] text-sm font-semibold hover:bg-[#1a2c27] transition-colors cursor-pointer"
              >
                방문 신청 완료
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
