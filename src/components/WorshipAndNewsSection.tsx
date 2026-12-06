import { useState } from 'react';
import { ArchitecturalImage } from './ArchitecturalImage';
import {
  WORSHIP_SERVICES,
  type WorshipServiceItem,
} from '../data/churchData';

interface WorshipAndNewsSectionProps {
  sanctuaryImage: string;
}

type WorshipFilter = '전체' | WorshipServiceItem['category'];

export function WorshipAndNewsSection({
  sanctuaryImage,
}: WorshipAndNewsSectionProps) {
  const [filter, setFilter] = useState<WorshipFilter>('전체');

  const filteredServices =
    filter === '전체'
      ? WORSHIP_SERVICES
      : WORSHIP_SERVICES.filter((item) => item.category === filter);

  return (
    <section id="worship" className="py-20 md:py-28 px-6 md:px-14 max-w-[1440px] mx-auto">
      {/* 예배 안내 + 본당 예배실 전경 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Left: Sanctuary Photo */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="relative w-full aspect-[4/3] lg:h-full lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#243C35]/12 bg-[#E9DCC5]/40">
            <ArchitecturalImage
              src={sanctuaryImage}
              alt="춘천 순복음제일교회 본당 대 예배실 강단"
              fallbackTitle="본당 대 예배실"
              fallbackSubtitle="춘천 순복음제일교회"
              className="w-full h-full object-cover object-[50%_46%] scale-[1.85] origin-[50%_46%]"
            />
          </div>
          <p className="mt-3 text-xs text-[#5A6560]">
            본당 대 예배실
          </p>
        </div>

        {/* Right: Worship Times Table */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#243C35]/12 pb-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9B7855]">
                  Worship Schedule
                </p>
                <h2 className="serif-kr text-2xl md:text-3xl font-semibold text-[#243C35] mt-1">
                  예배 안내
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="예배 구분 필터"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E9DCC5]/55"
              >
                {(['전체', '주일예배', '주중예배', '기도회'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab}
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filter === tab
                        ? 'bg-[#243C35] text-[#F7F5EF]'
                        : 'text-[#243C35]/75 hover:text-[#243C35]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#243C35]/12 border-b border-[#243C35]/12">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 items-baseline gap-2 sm:gap-4"
                >
                  <div className="sm:col-span-4">
                    <span className="font-semibold text-[#243C35] block">{service.name}</span>
                    <span className="text-xs text-[#9B7855]">{service.category}</span>
                  </div>
                  <div className="sm:col-span-3 mono-font text-sm font-medium text-[#243C35]">
                    {service.time}
                  </div>
                  <div className="sm:col-span-5 text-sm text-[#5A6560]">
                    <span className="text-[#1C2623] font-medium block">{service.place}</span>
                    <span className="text-xs">{service.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-[#5A6560]">
            예배 시작 15분 전부터 찬양과 기도로 예배를 준비합니다. 영유아를 동반한 가정을 위해 유아실이 상시 열려 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
}
