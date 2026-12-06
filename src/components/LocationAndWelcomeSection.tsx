import { useState } from 'react';
import { ArrowRight, Check, Copy, MapPin, Phone } from 'lucide-react';

interface LocationAndWelcomeSectionProps {
  churchAddress: string;
  churchPhone: string;
  onOpenNewFamily: () => void;
  onOpenChecklist: () => void;
}

type LocationTab = 'map' | 'parking' | 'contact';

export function LocationAndWelcomeSection({
  churchAddress,
  churchPhone,
  onOpenNewFamily,
  onOpenChecklist,
}: LocationAndWelcomeSectionProps) {
  const [locationTab, setLocationTab] = useState<LocationTab>('map');
  const [copied, setCopied] = useState<'address' | 'phone' | null>(null);

  const handleCopy = async (text: string, type: 'address' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      onOpenChecklist();
    }
  };

  return (
    <section className="py-20 md:py-28 px-6 md:px-14 max-w-[1440px] mx-auto space-y-20 border-t border-[#243C35]/12">
      {/* 새가족 환영: 환영 인사 · 방문 안내 · 새가족 등록 */}
      <div
        id="welcome"
        className="rounded-2xl bg-[#243C35] text-[#F7F5EF] p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
      >
        <div className="lg:col-span-6 space-y-5">
          <p className="editorial-en text-xs md:text-sm uppercase tracking-[0.22em] text-[#E9DCC5]">
            NEW FAMILY WELCOME
          </p>
          <h2 className="serif-kr text-3xl md:text-4xl font-semibold leading-snug text-white [text-wrap:balance]">
            처음 교회를 찾으신 분을 따뜻하게 맞이합니다
          </h2>
          <p className="text-base text-[#E9DCC5]/90 leading-relaxed max-w-xl">
            낯선 문턱을 넘는 마음이 편안할 수 있도록, 주차 안내부터 예배 후 따뜻한 차 한 잔의 교제까지 새가족 안내팀이 정성껏 함께하겠습니다.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenNewFamily}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#E9DCC5] text-[#243C35] hover:bg-[#F7F5EF] text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              새가족 방문·등록 신청
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 divide-y divide-[#E9DCC5]/15 border-y border-[#E9DCC5]/15">
          {[
            {
              step: '01',
              title: '환영 인사 및 안내',
              desc: '1층 정문 안내 데스크에서 주보와 함께 좌석·유아실 위치를 친절히 안내해 드립니다.',
            },
            {
              step: '02',
              title: '편안한 예배 참여',
              desc: '복장이나 형식에 부담을 갖지 않으셔도 됩니다. 있는 모습 그대로 예배에 함께해 주세요.',
            },
            {
              step: '03',
              title: '새가족 등록 및 교제',
              desc: '예배 후 1층 교제실에서 담임목사님과 인사를 나누며 4주 새가족 양육을 안내받으실 수 있습니다.',
            },
          ].map((item) => (
            <div key={item.step} className="py-5 grid grid-cols-12 gap-4 items-baseline">
              <span className="col-span-2 mono-font text-xs text-[#E9DCC5]/70">{item.step}</span>
              <div className="col-span-10 space-y-1">
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-[#E9DCC5]/80 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 찾아오시는 길: 위치 · 교통 · 주차 · 연락처 */}
      <div id="location" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9B7855]">
              Location &amp; Contact
            </p>
            <h2 className="serif-kr text-2xl md:text-3xl font-semibold text-[#243C35] mt-1">
              찾아오시는 길
            </h2>
          </div>

          <div className="space-y-4 text-sm md:text-base">
            <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white/80 border border-[#243C35]/12">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9B7855] mt-1 shrink-0" />
                <div>
                  <span className="text-xs text-[#5A6560] block">교회 위치</span>
                  <span className="font-medium text-[#243C35]">{churchAddress}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(churchAddress, 'address')}
                aria-label="교회 주소 복사"
                className="p-2 rounded-lg text-[#5A6560] hover:text-[#243C35] hover:bg-[#E9DCC5]/40 transition-colors cursor-pointer"
              >
                {copied === 'address' ? (
                  <Check className="w-4 h-4 text-[#243C35]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white/80 border border-[#243C35]/12">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#9B7855] mt-1 shrink-0" />
                <div>
                  <span className="text-xs text-[#5A6560] block">대표 전화번호</span>
                  <span className="mono-font font-medium text-[#243C35]">{churchPhone}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(churchPhone, 'phone')}
                aria-label="대표 전화번호 복사"
                className="p-2 rounded-lg text-[#5A6560] hover:text-[#243C35] hover:bg-[#E9DCC5]/40 transition-colors cursor-pointer"
              >
                {copied === 'phone' ? (
                  <Check className="w-4 h-4 text-[#243C35]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenChecklist}
            className="text-xs text-[#9B7855] hover:text-[#243C35] underline underline-offset-4 cursor-pointer"
          >
            실제 교회 주소·연락처·사진 바로 수정하기 →
          </button>
        </div>

        <div className="lg:col-span-7 bg-white/85 rounded-2xl border border-[#243C35]/12 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#243C35]/12 pb-4">
            <h3 className="serif-kr text-lg font-semibold text-[#243C35]">
              교통 · 주차 · 방문 안내
            </h3>
            <div
              role="tablist"
              aria-label="교통 및 주차 안내"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#E9DCC5]/55"
            >
              {[
                { id: 'map' as const, label: '위치 · 교통' },
                { id: 'parking' as const, label: '주차 안내' },
                { id: 'contact' as const, label: '연락처 · 문의' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={locationTab === tab.id}
                  onClick={() => setLocationTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    locationTab === tab.id
                      ? 'bg-[#243C35] text-[#F7F5EF]'
                      : 'text-[#243C35]/75 hover:text-[#243C35]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {locationTab === 'map' && (
            <div className="space-y-4 text-sm md:text-base text-[#1C2623] leading-relaxed">
              <p>
                춘천 도심 주거 단지와 인접한 붉은 벽돌 예배당과 하얀 십자가 종탑이 보이는 곳에 자리하고 있습니다.
              </p>
              <dl className="divide-y divide-[#243C35]/10 border-y border-[#243C35]/10 text-sm">
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#5A6560]">시내버스 이용</dt>
                  <dd className="font-medium text-[#243C35]">인근 정류장 하차 후 도보 3~5분 거리</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#5A6560]">자차 내비게이션</dt>
                  <dd className="font-medium text-[#243C35]">“춘천 순복음제일교회” 검색</dd>
                </div>
              </dl>
            </div>
          )}

          {locationTab === 'parking' && (
            <div className="space-y-4 text-sm md:text-base text-[#1C2623] leading-relaxed">
              <p>
                교회 부지 내 전용 주차 구역과 주일 인근 공영·노상 주차 공간을 이용하실 수 있습니다.
              </p>
              <dl className="divide-y divide-[#243C35]/10 border-y border-[#243C35]/10 text-sm">
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#5A6560]">교회 주차장</dt>
                  <dd className="font-medium text-[#243C35]">교회 측면 주차 공간 (노약자·새가족 우선 배려)</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#5A6560]">주일 주차 봉사</dt>
                  <dd className="font-medium text-[#243C35]">예배 30분 전부터 주차 안내 봉사자 배치</dd>
                </div>
              </dl>
            </div>
          )}

          {locationTab === 'contact' && (
            <div className="space-y-4 text-sm md:text-base text-[#1C2623] leading-relaxed">
              <p>
                예배 시간, 신앙 상담, 심방 및 새가족 방문과 관련해 궁금한 점이 있으시면 언제든 편하게 연락해 주세요.
              </p>
              <dl className="divide-y divide-[#243C35]/10 border-y border-[#243C35]/10 text-sm">
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#5A6560]">사무실 운영</dt>
                  <dd className="font-medium text-[#243C35]">화요일–토요일 09:30–17:30 · 주일 종일</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#5A6560]">대표 연락처</dt>
                  <dd className="mono-font font-medium text-[#243C35]">{churchPhone}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
