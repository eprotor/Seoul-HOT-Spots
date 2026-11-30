import React, { useMemo, useState } from 'react';
import { Compass, MapPin, MessageSquarePlus, Search, Train } from 'lucide-react';
import {
  REGION_GROUPS,
  SEOUL_DISTRICTS,
  type SeoulDistrict,
  type SeoulRegionGroup,
} from '../data/seoulDistricts';
import {
  DISTRICT_LOCALIZED_NAMES,
  getDistrictHeadline,
  getDistrictLocalizedName,
  getRegionLabel,
  UI_TRANSLATIONS,
  type AppLanguage,
} from '../i18n/translations';
import DistrictVisual from './DistrictVisual';

interface DistrictDirectorySectionProps {
  lang: AppLanguage;
  selectedDistrictId: string;
  onSelectDistrict: (districtId: string) => void;
  onWriteReviewForDistrict: (district: SeoulDistrict) => void;
  onFilterReviewsByDistrict: (districtId: string) => void;
  reviewCountsByDistrict: Record<string, number>;
}

export default function DistrictDirectorySection({
  lang,
  selectedDistrictId,
  onSelectDistrict,
  onWriteReviewForDistrict,
  onFilterReviewsByDistrict,
  reviewCountsByDistrict,
}: DistrictDirectorySectionProps) {
  const [regionFilter, setRegionFilter] = useState<SeoulRegionGroup>('전체');
  const [searchTerm, setSearchTerm] = useState('');

  const t = UI_TRANSLATIONS[lang];

  const filteredDistricts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return SEOUL_DISTRICTS.filter((district) => {
      if (regionFilter !== '전체' && district.regionGroup !== regionFilter) {
        return false;
      }
      if (!q) return true;
      const localizedNames = DISTRICT_LOCALIZED_NAMES[district.id];
      const matchesLocalizedName = localizedNames
        ? Object.values(localizedNames).some((val) => val.toLowerCase().includes(q))
        : false;
      return (
        matchesLocalizedName ||
        district.nameKo.toLowerCase().includes(q) ||
        district.nameEn.toLowerCase().includes(q) ||
        district.headlinePlace.toLowerCase().includes(q) ||
        district.headlinePlaceEn.toLowerCase().includes(q) ||
        district.spots.some(
          (spot) =>
            spot.name.toLowerCase().includes(q) || spot.nameEn.toLowerCase().includes(q)
        )
      );
    });
  }, [regionFilter, searchTerm]);

  const selectedDistrict =
    SEOUL_DISTRICTS.find((d) => d.id === selectedDistrictId) || SEOUL_DISTRICTS[0];
  const selectedDistrictName = getDistrictLocalizedName(selectedDistrict, lang);
  const selectedRegionLabel = getRegionLabel(selectedDistrict.regionGroup, lang);

  return (
    <section
      id="district-guide"
      aria-label={t.dirTitle}
      className="bg-white border border-[#DDE3EC] rounded-3xl p-5 sm:p-8 shadow-xs space-y-6"
    >
      {/* 헤더 + 권역 필터 + 검색 */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide">
            {t.dirEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] text-balance">
            {t.dirTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            {t.dirDesc}
          </p>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] focus:border-[#1D4ED8] focus:bg-white focus:outline-none text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF]"
          />
        </div>
      </div>

      {/* 권역별 탭 */}
      <div
        role="tablist"
        aria-label={t.dirTitle}
        className="flex flex-wrap items-center gap-1.5 bg-[#F1F5F9] p-1.5 rounded-2xl border border-[#DDE3EC]"
      >
        {REGION_GROUPS.map((group) => {
          const isActive = regionFilter === group;
          const count =
            group === '전체'
              ? SEOUL_DISTRICTS.length
              : SEOUL_DISTRICTS.filter((d) => d.regionGroup === group).length;
          return (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setRegionFilter(group)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                isActive
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {getRegionLabel(group, lang)} ({count})
            </button>
          );
        })}
      </div>

      {/* 25개 자치구 선택 그리드 */}
      {filteredDistricts.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#F7F8FA] border border-dashed border-[#CBD5E1] text-center text-sm text-[#4B5563]">
          {t.emptySearch}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
          {filteredDistricts.map((district) => {
            const isSelected = district.id === selectedDistrict.id;
            const reviewCount = reviewCountsByDistrict[district.id] || 0;
            const localizedName = getDistrictLocalizedName(district, lang);
            const localizedHeadline = getDistrictHeadline(district, lang);
            const subLabel = lang === 'en' ? district.nameKo : district.nameEn;

            return (
              <button
                key={district.id}
                type="button"
                onClick={() => onSelectDistrict(district.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  isSelected
                    ? 'bg-[#111827] text-white border-[#111827] shadow-md'
                    : 'bg-[#F7F8FA] hover:bg-[#EEF2FF] text-[#111827] border-[#DDE3EC]'
                }`}
              >
                <div className="flex items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold truncate">
                      {localizedName}
                    </p>
                    <p
                      className={`text-[11px] font-medium truncate ${
                        isSelected ? 'text-[#93C5FD]' : 'text-[#6B7280]'
                      }`}
                    >
                      {subLabel}
                    </p>
                  </div>
                  <span
                    className={`text-[11px] font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                      isSelected ? 'text-[#FBBF24]' : 'text-[#1D4ED8]'
                    }`}
                  >
                    {reviewCount}{t.countSuffix}
                  </span>
                </div>

                <p
                  className={`text-xs line-clamp-1 font-medium ${
                    isSelected ? 'text-[#E5E7EB]' : 'text-[#4B5563]'
                  }`}
                >
                  {localizedHeadline}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* 선택된 구 상세 스포트라이트 */}
      <div className="rounded-2xl border border-[#DDE3EC] bg-[#F7F8FA] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-[#0F172A]">
          <DistrictVisual district={selectedDistrict} lang={lang} className="lg:h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
            <p className="text-xs font-medium text-[#E2E8F0]">
              {selectedRegionLabel} · {selectedDistrict.nameEn}
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {selectedDistrictName}
              {t.popularSuffix}
            </h3>
            <p className="text-xs sm:text-sm text-[#E2E8F0] inline-flex items-center gap-1.5">
              <Train className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
              <span>{selectedDistrict.subway}</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5 bg-white">
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#1D4ED8] inline-flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" />
                  <span>
                    {t.popularSpotsBadge} ({selectedDistrict.spots.length})
                  </span>
                </span>
                <span className="text-xs font-medium text-[#6B7280] tabular-nums">
                  {t.registeredReviewsLabel} {reviewCountsByDistrict[selectedDistrict.id] || 0}{t.countSuffix}
                </span>
              </div>
              <p className="text-sm sm:text-base font-medium text-[#374151] leading-relaxed">
                {lang === 'ko'
                  ? selectedDistrict.summary
                  : `${selectedDistrictName} (${selectedDistrict.nameKo}) — ${selectedDistrict.spots.map((s) => s.nameEn).join(', ')}`}
              </p>
            </div>

            <div className="divide-y divide-[#EEF1F5] border-y border-[#EEF1F5]">
              {selectedDistrict.spots.map((spot, idx) => (
                <div key={spot.name} className="py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
                      <span className="font-bold text-[#1D4ED8] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span className="text-sm sm:text-base font-bold text-[#111827]">
                        {lang === 'ko' ? spot.name : spot.nameEn}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium">
                        {lang === 'ko' ? spot.nameEn : spot.name}
                      </span>
                      {lang === 'ko' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#4B5563]">{spot.category}</span>
                        </>
                      )}
                    </div>
                    {lang === 'ko' && (
                      <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                        {spot.tip}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onWriteReviewForDistrict(selectedDistrict)}
              className="h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4 shrink-0" />
              <span>
                {selectedDistrictName}
                {t.writeForDistrictSuffix}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onFilterReviewsByDistrict(selectedDistrict.id)}
              className="h-11 px-4 rounded-xl bg-[#F7F8FA] hover:bg-[#EEF1F5] border border-[#DDE3EC] text-[#111827] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <MapPin className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span>
                {selectedDistrictName}
                {t.filterByDistrictSuffix}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
