import { ArrowRight } from 'lucide-react';

interface ChurchFooterProps {
  churchAddress: string;
  churchPhone: string;
  completedCount: number;
  totalCount: number;
  onOpenNewFamily: () => void;
  onOpenChecklist: () => void;
}

export function ChurchFooter({
  churchAddress,
  churchPhone,
  completedCount,
  totalCount,
  onOpenNewFamily,
  onOpenChecklist,
}: ChurchFooterProps) {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#243C35] text-[#F7F5EF] pt-20 md:pt-28 pb-12 px-6 md:px-14">
      <div className="max-w-[1440px] mx-auto">
        {/* Main Call to Worship */}
        <div className="text-center max-w-2xl mx-auto pb-16 md:pb-24 border-b border-[#E9DCC5]/15 space-y-6">
          <p className="editorial-en text-xs md:text-sm uppercase tracking-[0.26em] text-[#E9DCC5]">
            WELCOME HOME
          </p>
          <h2 className="serif-kr text-3xl sm:text-4xl md:text-5xl font-semibold text-white">
            함께 예배드려요!
          </h2>
          <p className="text-base md:text-lg text-[#E9DCC5]/90">
            여러분의 방문을 기다립니다.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('#worship')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#E9DCC5] text-[#243C35] hover:bg-[#F7F5EF] text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              예배 안내 보기
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenNewFamily}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#E9DCC5]/40 text-[#F7F5EF] hover:bg-white/10 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              새가족 등록하기
            </button>
          </div>
        </div>

        {/* Institutional Directory */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
          <div className="space-y-3">
            <h3 className="serif-kr text-lg font-semibold text-white">
              춘천 순복음제일교회
            </h3>
            <p className="text-xs text-[#E9DCC5]/75 leading-relaxed">
              CHUNCHEON FULL GOSPEL FIRST CHURCH
              <br />
              하나님의 사랑 안에서 함께하는 믿음의 가족
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[#E9DCC5]/65">
              주일 및 주중 예배
            </h4>
            <ul className="space-y-1.5 text-xs text-[#E9DCC5]/90">
              <li>주일 1부 · 오전 09:00</li>
              <li>주일 2부 · 오전 11:00</li>
              <li>수요예배 · 수요일 오후 19:30</li>
              <li>금요기도회 · 금요일 오후 20:30</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[#E9DCC5]/65">
              교회 안내
            </h4>
            <ul className="space-y-1.5 text-xs text-[#E9DCC5]/90">
              <li>{churchAddress}</li>
              <li className="mono-font">{churchPhone}</li>
              <li>기독교대한하나님의성회</li>
            </ul>
          </div>

          <div className="space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <h4 className="text-xs font-medium uppercase tracking-[0.14em] text-[#E9DCC5]/65">
                빠른 이동
              </h4>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#E9DCC5]/90">
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#about');
                  }}
                  className="hover:text-white transition-colors"
                >
                  교회소개
                </a>
                <a
                  href="#pastor"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#pastor');
                  }}
                  className="hover:text-white transition-colors"
                >
                  담임목사
                </a>
                <a
                  href="#departments"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#departments');
                  }}
                  className="hover:text-white transition-colors"
                >
                  기관·부서
                </a>
                <a
                  href="#location"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#location');
                  }}
                  className="hover:text-white transition-colors"
                >
                  오시는길
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenChecklist}
              className="w-fit text-left text-xs text-[#E9DCC5] hover:text-white underline underline-offset-4 cursor-pointer"
            >
              제작 자료 체크리스트 ({completedCount}/{totalCount} 준비)
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E9DCC5]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9DCC5]/65">
          <span>© 2026 춘천 순복음제일교회. All rights reserved.</span>
          <span>Modern &amp; Warm · Chuncheon, Korea</span>
        </div>
      </div>
    </footer>
  );
}
