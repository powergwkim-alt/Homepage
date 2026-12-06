import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ChurchHeroProps {
  exteriorImage: string;
  onVisitClick: () => void;
  onWorshipClick: () => void;
}

export function ChurchHero({
  exteriorImage,
  onVisitClick,
  onWorshipClick,
}: ChurchHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[88vh] md:min-h-[92vh] flex items-end md:items-center overflow-hidden bg-[#243C35]"
    >
      {/* Full-bleed Church Exterior Photograph (focused & zoomed on church building) */}
      <div className="absolute inset-0 overflow-hidden">
        <ArchitecturalImage
          src={exteriorImage}
          alt="춘천 순복음제일교회 전경"
          fallbackTitle="춘천 순복음제일교회"
          fallbackSubtitle="WELCOME HOME"
          dark
          className="w-full h-full object-cover object-[68%_50%] scale-[1.28] md:scale-[1.35] origin-[68%_50%]"
        />
        {/* Feathered blur over left apartment background while keeping the church sharp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 backdrop-blur-md bg-[#162722]/20 [mask-image:linear-gradient(to_right,black_0%,black_26%,transparent_50%)] [-webkit-mask-image:linear-gradient(to_right,black_0%,black_26%,transparent_50%)] pointer-events-none"
        />
      </div>

      {/* Warm Deep-Green Scrim for High-Contrast Korean Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#162722]/90 via-[#243C35]/45 to-[#162722]/30 pointer-events-none"
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-14 pt-32 pb-16 md:py-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl space-y-6 text-[#F7F5EF]"
        >
          <div className="space-y-2">
            <p className="editorial-en text-xs md:text-sm uppercase tracking-[0.26em] text-[#E9DCC5]">
              CHUNCHEON FULL GOSPEL FIRST CHURCH
            </p>
            <p className="text-sm md:text-base font-medium text-[#E9DCC5]/95">
              춘천 순복음제일교회
            </p>
          </div>

          <div className="space-y-4">
            <h1 className="editorial-en text-[clamp(3.15rem,7.2vw,5.75rem)] font-medium leading-[0.95] tracking-tight text-white">
              WELCOME HOME
            </h1>
            <h2 className="serif-kr text-3xl sm:text-4xl md:text-[2.65rem] font-semibold leading-[1.32] text-[#F7F5EF] [text-wrap:balance]">
              하나님의 사랑 안에서 함께 하는 믿음의 공동체
            </h2>
            <p className="text-lg md:text-xl text-[#E9DCC5]/95 leading-relaxed max-w-2xl">
              성경대로 믿고 성경대로 순종하는 공동체, 성경대로 믿고 성경대로 사는 성도
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                document.querySelector('#welcome')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#E9DCC5] text-[#243C35] hover:bg-[#F7F5EF] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              교회 방문하기
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onWorshipClick}
              className="inline-flex items-center justify-center min-w-[132px] px-5 py-3.5 rounded-full border border-[#E9DCC5]/50 bg-[#1B2F29]/45 text-[#F7F5EF] hover:bg-[#E9DCC5] hover:text-[#243C35] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              예배 안내 보기
            </button>

            <button
              type="button"
              onClick={onVisitClick}
              className="inline-flex items-center justify-center min-w-[132px] px-5 py-3.5 rounded-full border border-[#E9DCC5]/50 bg-[#1B2F29]/45 text-[#F7F5EF] hover:bg-[#E9DCC5] hover:text-[#243C35] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              새가족 문의
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
