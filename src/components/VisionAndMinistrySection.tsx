import { useState, type ChangeEvent } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { ArchitecturalImage } from './ArchitecturalImage';
import {
  MINISTRY_DEPARTMENTS,
  VISION_PILLARS,
  type VisionPillar,
} from '../data/churchData';

interface VisionAndMinistrySectionProps {
  exteriorImage: string;
}

type PhilosophyTab = 'philosophy' | 'values' | 'vision';

type DeptPhotoSlots = [string | null, string | null, string | null];
const EMPTY_SLOTS: DeptPhotoSlots = [null, null, null];

export function VisionAndMinistrySection({ exteriorImage }: VisionAndMinistrySectionProps) {
  const [philosophyTab, setPhilosophyTab] = useState<PhilosophyTab>('philosophy');
  const [selectedDeptId, setSelectedDeptId] = useState(MINISTRY_DEPARTMENTS[0].id);
  const [deptPhotos, setDeptPhotos] = useState<Record<string, DeptPhotoSlots>>(() => {
    try {
      const saved = localStorage.getItem('chuncheon_dept_photos');
      if (!saved) return {};
      const parsed = JSON.parse(saved) as Record<string, string | (string | null)[]>;
      const normalized: Record<string, DeptPhotoSlots> = {};
      for (const [key, val] of Object.entries(parsed)) {
        if (Array.isArray(val)) {
          normalized[key] = [val[0] ?? null, val[1] ?? null, val[2] ?? null];
        } else if (typeof val === 'string') {
          normalized[key] = [val, null, null];
        }
      }
      return normalized;
    } catch {
      return {};
    }
  });

  const activeDepartment =
    MINISTRY_DEPARTMENTS.find((dept) => dept.id === selectedDeptId) ?? MINISTRY_DEPARTMENTS[0];
  const activeDeptPhotos: DeptPhotoSlots = deptPhotos[activeDepartment.id] ?? EMPTY_SLOTS;

  const handleDeptPhotoChange = (
    deptId: string,
    slotIndex: number,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const dataUrl = reader.result;
        setDeptPhotos((prev) => {
          const current: DeptPhotoSlots = [...(prev[deptId] ?? EMPTY_SLOTS)] as DeptPhotoSlots;
          current[slotIndex] = dataUrl;
          const next = { ...prev, [deptId]: current };
          try {
            localStorage.setItem('chuncheon_dept_photos', JSON.stringify(next));
          } catch {
            // Ignore storage quota errors
          }
          return next;
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemoveDeptPhoto = (deptId: string, slotIndex: number) => {
    setDeptPhotos((prev) => {
      const current: DeptPhotoSlots = [...(prev[deptId] ?? EMPTY_SLOTS)] as DeptPhotoSlots;
      current[slotIndex] = null;
      const next = { ...prev, [deptId]: current };
      try {
        localStorage.setItem('chuncheon_dept_photos', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const pillars: VisionPillar[] = VISION_PILLARS.map((pillar) =>
    pillar.id === 'mission' ? { ...pillar, image: exteriorImage } : pillar
  );

  return (
    <section id="vision" className="py-20 md:py-28 bg-[#E9DCC5]/28 border-y border-[#243C35]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-14 space-y-24">
        {/* Part 1: 우리가 꿈꾸는 교회 (4가지 핵심 모습) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9B7855] mb-2">
                Our Dream &amp; Calling
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#e69811] whitespace-nowrap">
                우리가 꿈꾸는 교회
              </h2>
            </div>
            <p className="text-sm md:text-base text-[#5A6560] max-w-md leading-relaxed">
              예배하고, 말씀으로 자라며, 서로 사랑하고, 세상을 향해 나아가는 춘천 순복음제일교회의 네 가지 약속입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, idx) => {
              const summaryColors = [
                'text-[#0b8762]',
                'text-[#118f69]',
                'text-[#05956a]',
                'text-[#06a273]',
              ];
              return (
                <article
                  key={pillar.id}
                  className="bg-[#F7F5EF] border border-[#243C35]/12 rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#243C35]/10">
                    <ArchitecturalImage
                      src={pillar.image}
                      alt={pillar.title}
                      fallbackTitle={pillar.title}
                      fallbackSubtitle={pillar.englishLabel}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7 md:p-9 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3.5">
                      <div className="flex flex-nowrap items-baseline justify-between gap-2 pb-3 border-b border-[#243C35]/10 text-[11px] sm:text-xs text-[#9B7855]">
                        <span className="font-medium tracking-[-0.03em] whitespace-nowrap shrink-0">
                          {pillar.headerLabel ?? `${pillar.index} · ${pillar.englishLabel}`}
                        </span>
                        <span className="font-medium tracking-[-0.03em] text-right whitespace-nowrap shrink-0">
                          {pillar.scripture}
                        </span>
                      </div>
                      <h3
                        className={`serif-kr font-semibold text-[1.12rem] sm:text-[1.25rem] xl:text-[1.42rem] tracking-[-0.03em] leading-snug whitespace-nowrap truncate ${
                          idx === 0 ? 'text-[#422801] border-[#833013]' : 'text-[#243C35]'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p className={`text-sm md:text-base font-medium ${summaryColors[idx] ?? 'text-[#1C2623]'}`}>
                        {pillar.summary}
                      </p>
                      <p className="text-sm text-[#5A6560] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Part 2: 목회철학과 비전 (목회철학 · 핵심가치 · 비전) */}
        <div className="bg-[#F7F5EF] rounded-2xl border border-[#243C35]/12 p-6 sm:p-10 md:p-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#243C35]/12">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9B7855]">
                Philosophy &amp; Vision
              </p>
              <h3 className="serif-kr text-2xl md:text-3xl font-semibold text-[#243C35] mt-1">
                목회철학과 비전
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="목회철학과 비전"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E9DCC5]/55"
            >
              {[
                { id: 'philosophy' as const, label: '목회철학' },
                { id: 'values' as const, label: '핵심가치' },
                { id: 'vision' as const, label: '비전' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={philosophyTab === tab.id}
                  onClick={() => setPhilosophyTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    philosophyTab === tab.id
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
            {philosophyTab === 'philosophy' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 flex items-center justify-center">
                  <h4 className="font-bold tracking-tight text-[#8A6542] leading-snug text-center space-y-1.5">
                    <span className="block whitespace-nowrap text-[17.5px] bg-[#f4eeee]">
                      성경대로 믿고 성경대로 하는 교회!
                    </span>
                    <span className="block whitespace-nowrap text-[15.5px] bg-[#f7f2f2]">
                      성경대로 믿고 성경대로 사는 성도!
                    </span>
                  </h4>
                </div>
                <div className="md:col-span-7 space-y-4 text-base text-[#1C2623] leading-relaxed">
                  <p>
                    그리스도인 신앙의 본질은 믿음의 근거인 성경대로 믿고 성경대로 사는 것입니다. 하나님의 말씀을 바로 알고 바르게 순종하며 살 때 삶의 모든 문제들이 하나님 중심으로 해석되고 믿음으로 고난도 견디게 됩니다.
                  </p>
                  <p>
                    춘천순복음 제일교회는 하나님께서 가장 기뻐하시는 교회가 되기 위해 예배와 말씀의 양육, 성도의 따듯한 공동체 교제와 복음 선교를 최우선으로 지향합니다.
                  </p>
                </div>
              </div>
            )}

            {philosophyTab === 'values' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    index: '01',
                    title: '다시 성경 (Re.Bible)',
                    body: '믿음은 들음에서 나고 들음은 그리스도의 말씀으로 말미암았다 (롬10:17) 그리스도의 말씀인 성경을 모르면 믿음이 생길 수 없다. 성경 66권 모든 장을 배워 가르치고 또 지키는 강력한 순종의 사람이 되도록 한다.',
                  },
                  {
                    index: '02',
                    title: '다시 기도 (Re.Pray)',
                    body: '예수님은 최소 한 시간 기도할 것을 말씀하셨다. 기도의 삶은 응답의 축복도 있지만 늘 성령의 충만을 받아 승리하는 삶을 살도록 하는 원동력이다. 하나님께 무릎 꿇지 않는 자는 사람에게 무릎 꿇는다.',
                  },
                  {
                    index: '03',
                    title: '다시 선교 (Re.Mission)',
                    body: '교회의 존재 목적이 땅 끝까지 복음의 증인이 되는 것이다. 이 사명은 모든 믿는 자라면 마땅히 순종해야 하는 것이다. 선교는 내 영혼을 살리며 교회를 움직이게 한다.',
                  },
                  {
                    index: '04',
                    title: '다시 가정 (Re.Family)',
                    body: '가정은 하나님께서 친히 만드신 조직이다. 가정이 깨지면 믿음도 사라지고 가족이 무너지면 나라도 무너진다. 우리는 가정을 회복하는 일이 교회에게 주신 사명임을 믿는다.',
                  },
                ].map((val) => (
                  <div
                    key={val.index}
                    className="p-6 md:p-7 rounded-2xl border border-[#243C35]/12 bg-white/60 space-y-2.5"
                  >
                    <span className="mono-font text-xs text-[#9B7855] block">{val.index}</span>
                    <h4 className="serif-kr text-lg md:text-xl font-semibold text-[#243C35]">
                      {val.title}
                    </h4>
                    <p className="text-sm md:text-[15px] text-[#5A6560] leading-relaxed">
                      {val.body}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {philosophyTab === 'vision' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <span className="text-xs font-medium text-[#9B7855]">지역 비전</span>
                  <h4 className="serif-kr text-xl font-semibold text-[#243C35]">
                    춘천을 품고 함께 걷는 교회
                  </h4>
                  <p className="text-sm text-[#5A6560] leading-relaxed">
                    지역의 주민들 뿐 아니라 춘천의 복음주의 교회들과 연합하고 함께 하나님 나라를 세워가는 지역 공동체 비전을 나눈다.
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-medium text-[#9B7855]">다음세대 &amp; 선교 비전</span>
                  <h4 className="serif-kr text-xl font-semibold text-[#243C35]">
                    믿음의 유산을 잇는 차세대 리더 양육
                  </h4>
                  <p className="text-sm text-[#5A6560] leading-relaxed">
                    교회는 주님이 다스리는 공동체이기에 투명성과 공정과 바른 상식을 가진 믿음의 사람들이 함께 이끌어 갑니다. 어린이와 청소년, 청년들이 성경의 진리 위에서 시대를 밝히는 신실한 그리스도인으로 세워지도록 전폭적으로 지원합니다.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Part 3: 기관 및 부서 (예배 · 교육 · 선교 · 가정 · 공동체) */}
        <div id="departments" className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9B7855] mb-2">
                Ministries &amp; Departments
              </p>
              <h3 className="serif-kr text-2xl md:text-3xl font-semibold text-[#243C35] whitespace-nowrap">
                기관 및 부서
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="기관 및 부서 선택"
              className="flex flex-nowrap items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 lg:pb-0"
            >
              {MINISTRY_DEPARTMENTS.map((dept) => {
                const isSelected = dept.id === activeDepartment.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedDeptId(dept.id)}
                    className={`px-3.5 py-2 rounded-full text-xs xl:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#243C35] text-[#F7F5EF] border-[#243C35]'
                        : 'bg-[#F7F5EF] text-[#243C35] border-[#243C35]/15 hover:border-[#243C35]/40'
                    }`}
                  >
                    {dept.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#F7F5EF] rounded-2xl border border-[#243C35]/12 p-7 md:p-10 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                {(activeDepartment.target || activeDepartment.schedule) && (
                  <div className="text-xs text-[#9B7855] font-medium">
                    {[
                      activeDepartment.target ? `대상: ${activeDepartment.target}` : null,
                      activeDepartment.schedule ?? null,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                )}
                <h4 className="serif-kr text-2xl font-semibold text-[#243C35]">
                  {activeDepartment.name}
                </h4>
                <p className="text-base text-[#1C2623] leading-relaxed break-keep">
                  {activeDepartment.summary}
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l border-[#243C35]/12 lg:pl-8 space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5A6560]">
                  주요 사역 안내
                </p>
                <ul className="divide-y divide-[#243C35]/10 border-y border-[#243C35]/10 text-sm text-[#243C35]">
                  {activeDepartment.activities.map((act) => (
                    <li key={act} className="py-3 font-medium">
                      {act}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-[#243C35]/10 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5A6560]">
                {activeDepartment.name} 활동 사진 (최대 3장)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeDeptPhotos.map((photoUrl, slotIndex) => (
                  <div
                    key={`${activeDepartment.id}-slot-${slotIndex}`}
                    className="relative aspect-[16/10] rounded-xl overflow-hidden border border-dashed border-[#243C35]/25 bg-[#E9DCC5]/25"
                  >
                    {photoUrl ? (
                      <>
                        <img
                          src={photoUrl}
                          alt={`${activeDepartment.name} 활동 사진 ${slotIndex + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/65 to-transparent flex items-center justify-between gap-2">
                          <label className="px-2.5 py-1 rounded-md bg-white/90 text-[#243C35] text-[11px] font-medium cursor-pointer hover:bg-white transition-colors">
                            사진 변경
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleDeptPhotoChange(activeDepartment.id, slotIndex, e)
                              }
                              className="sr-only"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => handleRemoveDeptPhoto(activeDepartment.id, slotIndex)}
                            aria-label={`${activeDepartment.name} 사진 ${slotIndex + 1} 삭제`}
                            className="w-6 h-6 inline-flex items-center justify-center rounded-md bg-black/55 text-white hover:bg-black/75 transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <label className="w-full h-full flex flex-col items-center justify-center gap-1 p-3 text-center cursor-pointer hover:bg-[#E9DCC5]/45 transition-colors">
                        <ImagePlus className="w-5 h-5 text-[#9B7855]" />
                        <span className="text-xs font-medium text-[#243C35]">
                          사진 {slotIndex + 1}
                        </span>
                        <span className="text-[11px] text-[#5A6560]">
                          클릭하여 사진 넣기
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleDeptPhotoChange(activeDepartment.id, slotIndex, e)
                          }
                          className="sr-only"
                        />
                      </label>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
