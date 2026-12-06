import { useState } from 'react';
import { ArchitecturalImage } from './ArchitecturalImage';

interface PastorAndAboutSectionProps {
  pastorImage: string;
  onOpenNewFamily: () => void;
}

type PastorTab = 'greeting' | 'profile';
type AboutTab = 'intro' | 'history' | 'creed';

export function PastorAndAboutSection({
  pastorImage,
  onOpenNewFamily,
}: PastorAndAboutSectionProps) {
  const [pastorTab, setPastorTab] = useState<PastorTab>('greeting');
  const [aboutTab, setAboutTab] = useState<AboutTab>('intro');

  return (
    <section className="py-20 md:py-28 px-6 md:px-14 max-w-[1440px] mx-auto">
      {/* Welcome to our Church Intro Header */}
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center pt-2 pb-16 md:pt-4 md:pb-20 border-b border-[#243C35]/12">
        <p className="editorial-en text-sm md:text-base italic text-[#9B7855] tracking-wide">
          Welcome to our Church
        </p>
        <h2 className="mt-4 text-2xl sm:text-3xl md:text-[2.35rem] font-bold tracking-tight leading-[1.32] text-[#243C35] [text-wrap:balance]">
          춘천 순복음제일교회에 오신
          <br className="hidden sm:inline" /> 여러분을 환영합니다.
        </h2>
        <p className="mt-5 max-w-2xl text-base md:text-lg text-[#5A6560] leading-[1.7] [text-wrap:balance]">
          이곳은 누구나 따뜻한 미소로 환대받고,
          <br className="hidden sm:inline" /> 하나님의 말씀 안에서 쉼과 소망을 얻는 영적 가족 공동체입니다.
        </p>
      </div>

      {/* 담임목사 인사말 & 목회자 소개 */}
      <div
        id="pastor"
        className="my-12 md:my-16 rounded-2xl bg-white/75 border border-[#243C35]/12 p-6 sm:p-8 md:p-10 lg:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-center"
      >
        {/* Pastor Portrait Column (Left) */}
        <div className="md:col-span-5 lg:col-span-4 flex flex-col items-center md:items-start">
          <div className="relative w-full max-w-[300px] md:max-w-none aspect-[3/4] rounded-xl overflow-hidden bg-[#E9DCC5]/40 border border-[#243C35]/10">
            <ArchitecturalImage
              src={pastorImage}
              alt="춘천 순복음제일교회 김기운 담임목사 프로필 사진"
              fallbackTitle="담임목사 김기운"
              fallbackSubtitle="춘천 순복음제일교회"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="mt-3.5 max-w-[300px] md:max-w-none text-xs sm:text-sm text-[#5A6560] leading-relaxed break-keep text-center md:text-left">
            하나님께서 제일 기뻐하시는 순복음 제일교회 담임목사 김기운 - 진짜 예수 믿는 기쁨을 누리도록 돕겠습니다
          </p>
        </div>

        {/* Pastor Message & Profile Column (Right) */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#243C35]/12 pb-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9B7855]">
                  Senior Pastor
                </p>
                <h3 className="serif-kr text-2xl md:text-[28px] font-semibold text-[#243C35] mt-1">
                  {pastorTab === 'greeting' ? '담임목사 인사말' : '담임목사 소개'}
                </h3>
              </div>

              {/* Interactive Pastor Submenu Tabs */}
              <div
                role="tablist"
                aria-label="담임목사 안내"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#E9DCC5]/55"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={pastorTab === 'greeting'}
                  onClick={() => setPastorTab('greeting')}
                  className={`px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    pastorTab === 'greeting'
                      ? 'bg-[#243C35] text-[#F7F5EF]'
                      : 'text-[#243C35]/75 hover:text-[#243C35]'
                  }`}
                >
                  인사말
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={pastorTab === 'profile'}
                  onClick={() => setPastorTab('profile')}
                  className={`px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    pastorTab === 'profile'
                      ? 'bg-[#243C35] text-[#F7F5EF]'
                      : 'text-[#243C35]/75 hover:text-[#243C35]'
                  }`}
                >
                  목회자 소개
                </button>
              </div>
            </div>

            {pastorTab === 'greeting' ? (
              <div className="space-y-3.5 text-[15px] md:text-base leading-[1.78] break-keep text-[#1C2623]">
                <p className="serif-kr text-base md:text-lg font-medium text-[#cd5e11] leading-relaxed">
                  “집처럼 편안하고, 말씀처럼 단단한 믿음의 가족으로 여러분을 초대합니다.”
                </p>
                <p>
                  사랑하는 성도 여러분, 그리고 춘천 순복음제일교회 홈페이지를 찾아주신 귀한 발걸음을 주님의 이름으로 축복하며 환영합니다.
                </p>
                <p>
                  살아가다 보면 잠시 멈춰 서서 숨을 고르고, 있는 모습 그대로 품어주는 따뜻한 공동체가 간절해질 때가 있습니다. 우리 교회는 화려함보다 진실함을, 경쟁보다 서로를 세워주는 사랑을 소중히 여기는 교회입니다.
                </p>
                <p>
                  주일 예배의 자리에서 하나님의 임재를 깊이 경험하고, 한 주간의 삶 속에서도 말씀의 능력으로 당당히 걸어갈 수 있도록 기도로 동행하겠습니다. 언제든 편안한 마음으로 찾아와 주세요. 여러분의 자리가 늘 따뜻하게 준비되어 있습니다.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <p className="text-[15px] md:text-base leading-[1.78] break-keep text-[#1C2623]">
                  20년간 필리핀과 캄보디아에서 현지 목회자 리더들을 말씀과 기도 운동을 이끌고 훈련한 선교사의 삶을 살았습니다. 이제는 한국교회 성도들을 말씀과 기도로 섬기는 사명을 받아 다시 성경으로, 다시 기도로, 다시 선교로, 다시 가정회복으로 목회 비전을 가지고 나가는 목회자 입니다.
                </p>
                <dl className="divide-y divide-[#243C35]/12 border-y border-[#243C35]/12 text-sm md:text-[15px]">
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <dt className="sm:col-span-2 font-semibold text-[#5A6560]">학력</dt>
                    <dd className="sm:col-span-10 font-medium text-[#243C35] space-y-1 leading-relaxed">
                      <span className="block">한세대학교 신학과</span>
                      <span className="block">한세대 신학대학원(M. Div)</span>
                      <span className="block">서울신학대학 선교학(Th.M)</span>
                      <span className="block">Asia Pacific Theology Seminary (APTS) D. Min 수료</span>
                    </dd>
                  </div>
                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <dt className="sm:col-span-2 font-semibold text-[#5A6560]">약력</dt>
                    <dd className="sm:col-span-10 font-medium text-[#243C35] space-y-1 leading-relaxed">
                      <span className="block">춘천순복음 제일교회 담임목사</span>
                      <span className="block">Asia Mission Network(AMN) 대표</span>
                      <span className="block">캄보디아 아시아 성경신학교(Asia Bible Institute) 대표</span>
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#243C35]/12 flex flex-wrap items-center justify-end gap-4">
            <button
              type="button"
              onClick={onOpenNewFamily}
              className="text-sm font-semibold text-[#243C35] underline underline-offset-4 decoration-[#9B7855] hover:text-[#9B7855] transition-colors cursor-pointer"
            >
              담임목사님과 만남 신청하기 →
            </button>
          </div>
        </div>
      </div>

      {/* 교회소개: 교회 소개 · 교회 연혁 · 신앙고백 */}
      <div
        id="about"
        className="mt-8 rounded-2xl bg-[#E9DCC5]/35 border border-[#243C35]/12 p-6 sm:p-10 md:p-14"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#243C35]/12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9B7855]">
              About Our Church
            </p>
            <h3 className="serif-kr text-2xl md:text-3xl font-semibold text-[#243C35] mt-1">
              교회소개
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="교회소개 하위 메뉴"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F7F5EF] border border-[#243C35]/10"
          >
            {[
              { id: 'intro' as const, label: '교회 소개' },
              { id: 'history' as const, label: '교회 연혁' },
              { id: 'creed' as const, label: '신앙고백' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={aboutTab === tab.id}
                onClick={() => setAboutTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  aboutTab === tab.id
                    ? 'bg-[#243C35] text-[#F7F5EF]'
                    : 'text-[#243C35]/75 hover:text-[#243C35]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-8">
          {aboutTab === 'intro' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start md:items-center">
              <div className="md:col-span-5">
                <h4 className="text-xl md:text-[26px] font-bold tracking-tight text-[#5C4026] leading-[1.45] break-keep [text-wrap:balance]">
                  춘천의 이웃과 함께
                  <br className="hidden sm:inline" /> 숨 쉬는 복음의 공동체
                </h4>
              </div>
              <div className="md:col-span-7 space-y-4 text-[15px] md:text-base text-[#1C2623] leading-[1.85] break-keep">
                <p>
                  춘천 순복음제일교회는 성경적 복음 신앙과 성령의 은혜 위에 세워져, 춘천 지역사회와 다음세대를 품고 섬겨온 건강한 교회입니다.
                </p>
                <p>
                  이제는 다시 성경으로, 다시 기도로, 다시 선교로, 다시 가정회복으로 한 사람 한 사람이 다시 숨쉬며 살아나고 춘천과 나라를 하나님의 마음으로 섬기는 교회가 될 것입니다. 모든 그리스도인들이 하나님 아버지의 마음을 가지고 주님의 손과 발이 되어 섬기고 사랑하는 공동체 입니다.
                </p>
              </div>
            </div>
          )}

          {aboutTab === 'history' && (
            <div className="space-y-6">
              <div className="divide-y divide-[#243C35]/12 border-y border-[#243C35]/12">
                {[
                  {
                    era: '설립 및 개척기',
                    detail:
                      '1980년 7월 5일 기독교대한 하나님의 성회(순복음) 소속 송한영 목사에 의해 개척되었고 춘천 지역 복음화를 위한 순복음 신앙 공동체 설립 및 첫 예배 시작',
                  },
                  {
                    era: '성전 건축 및 성장기',
                    detail:
                      '현재 원로목사이신 하기철 목사에 의해 성전 부지가 구입되고 건축되어 현재에 이르렀으며 2024년 성전 리모델링을 통해 현재의 교회가 세워졌다.',
                  },
                  {
                    era: '도약 및 섬김기',
                    detail:
                      '하기철 목사의 영적 리더쉽과 성도들의 사랑과 헌신으로 춘천 복음화 운동에 앞장 섰으며 복음 전도의 사명과 지역을 돌보는 일을 지속적으로 감당해왔다. 이제 교회는 다시 성경과 기도, 선교와 가정회복 운동을 통해 춘천을 복되게 하는 일을 시작하고 있다.',
                  },
                ].map((item) => (
                  <div key={item.era} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <span className="sm:col-span-4 font-semibold text-[#243C35]">{item.era}</span>
                    <span className="sm:col-span-8 text-[#1C2623] leading-relaxed break-keep">
                      {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {aboutTab === 'creed' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  num: '01',
                  title: '오직 성경의 권위',
                  desc: '신구약 성경 66권이 하나님의 감동으로 기록된 정확무오한 말씀이며, 신앙과 삶의 유일한 기준임을 고백합니다.',
                },
                {
                  num: '02',
                  title: '삼위일체 하나님 신앙',
                  desc: '성부, 성자, 성령의 삼위일체 하나님을 믿고 예수 그리스도는 하나님의 아들이시며 완전한 하나님이시고 완전한 인간으로 이 땅에 오셨음을 우리는 믿습니다. 예수 그리스도의 십자가 대속의 구원, 성령세례와 충만, 하나님의 치유와 기적이 어제나 오늘이나 영원토록 동일함을 성경대로 믿으며 다시오실 주님의 재림의 소망을 온전히 믿고 전합니다.',
                },
                {
                  num: '03',
                  title: '전인격적 축복의 삶',
                  desc: '하나님의 형상대로 창조된 존귀한 우리지만 타락과 범죄함으로 영원한 지옥의 길이 예비되었지만 예수님의 대속의 은혜를 믿음으로 하나님의 자녀가 되어 영, 혼, 육이 이 땅에 사는 동안 복을 누리며 삽니다. 우리는 하나님께서 주신 이 은혜를 가지고 가정과 일터와 삶의 현장에서 하나님께 영광을 돌리며 살아갑니다.',
                },
                {
                  num: '04',
                  title: '사랑과 섬김의 사명',
                  desc: '교회는 세상을 향한 축복의 통로로서 연약한 이웃을 돌아보고 복음의 증인으로 살아갑니다.',
                },
              ].map((item) => (
                <div key={item.num} className="space-y-2 pb-4 border-b border-[#243C35]/10">
                  <span className="mono-font text-xs text-[#9B7855]">{item.num}</span>
                  <h4 className="serif-kr text-lg font-semibold text-[#243C35]">{item.title}</h4>
                  <p className="text-sm text-[#5A6560] leading-relaxed break-keep">{item.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
