import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Pause, Play, RotateCcw, RotateCw } from 'lucide-react';
import { SEOUL_DISTRICTS, type SeoulDistrict } from '../data/seoulDistricts';
import {
  getDistrictHeadline,
  getDistrictLocalizedName,
  getRegionLabel,
  UI_TRANSLATIONS,
  type AppLanguage,
} from '../i18n/translations';
import DistrictVisual from './DistrictVisual';

interface DistrictRotatingShowcaseProps {
  lang: AppLanguage;
  selectedDistrictId: string;
  onSelectDistrict: (districtId: string) => void;
  reviewCountsByDistrict: Record<string, number>;
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function DistrictRotatingShowcase({
  lang,
  selectedDistrictId,
  onSelectDistrict,
  reviewCountsByDistrict,
}: DistrictRotatingShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    const found = SEOUL_DISTRICTS.findIndex((d) => d.id === selectedDistrictId);
    return found >= 0 ? found : 0;
  });
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [rotateDirection, setRotateDirection] = useState<'right' | 'left'>('right');
  const [isHovered, setIsHovered] = useState(false);

  const t = UI_TRANSLATIONS[lang];
  const total = SEOUL_DISTRICTS.length;

  useEffect(() => {
    const found = SEOUL_DISTRICTS.findIndex((d) => d.id === selectedDistrictId);
    if (found >= 0) {
      setActiveIndex(found);
    }
  }, [selectedDistrictId]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        rotateDirection === 'right' ? (prev + 1) % total : (prev - 1 + total) % total
      );
    }, 3200);

    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, rotateDirection, total]);

  const handleStep = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const activeDistrict: SeoulDistrict = SEOUL_DISTRICTS[activeIndex];
  const activeDistrictName = getDistrictLocalizedName(activeDistrict, lang);
  const activeHeadline = getDistrictHeadline(activeDistrict, lang);
  const topMarqueeDistricts = SEOUL_DISTRICTS.slice(0, 13);
  const bottomMarqueeDistricts = SEOUL_DISTRICTS.slice(13);

  return (
    <section
      id="rotating-showcase"
      aria-label={t.showcaseTitle}
      className="bg-white border border-[#DDE3EC] rounded-3xl p-5 sm:p-8 shadow-xs space-y-6 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 상단 컨트롤 헤더 */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide">
            {t.showcaseEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] text-balance">
            {t.showcaseTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            {t.showcaseDesc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={t.showcaseTitle}
            className="inline-flex items-center gap-1 bg-[#F1F5F9] p-1 rounded-xl border border-[#DDE3EC]"
          >
            <button
              type="button"
              onClick={() => setRotateDirection('left')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                rotateDirection === 'left'
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.rotateLeft}</span>
            </button>
            <button
              type="button"
              onClick={() => setRotateDirection('right')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                rotateDirection === 'right'
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{t.rotateRight}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            className="h-9 px-3.5 rounded-xl bg-[#111827] hover:bg-[#1F2937] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isAutoPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>{t.pause}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>{t.autoRotate}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 중앙 3D 좌우 회전 스테이지 */}
      <div className="relative h-[370px] sm:h-[400px] flex items-center justify-center [perspective:1200px]">
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label={t.rotateLeft}
          className="absolute left-1 sm:left-3 z-30 w-11 h-11 rounded-full bg-white/95 hover:bg-white border border-[#DDE3EC] shadow-md text-[#111827] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label={t.rotateRight}
          className="absolute right-1 sm:right-3 z-30 w-11 h-11 rounded-full bg-white/95 hover:bg-white border border-[#DDE3EC] shadow-md text-[#111827] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          {SEOUL_DISTRICTS.map((district, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const absOffset = Math.abs(offset);
            if (absOffset > 2) return null;

            const isCenter = offset === 0;
            const translateXPercent =
              offset === 0 ? 0 : offset > 0 ? (absOffset === 1 ? 96 : 178) : absOffset === 1 ? -96 : -178;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : 0.72;
            const rotateY = offset * -10;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.9 : 0.5;
            const zIndex = isCenter ? 20 : absOffset === 1 ? 12 : 5;
            const reviewCount = reviewCountsByDistrict[district.id] || 0;
            const districtName = getDistrictLocalizedName(district, lang);
            const regionLabel = getRegionLabel(district.regionGroup, lang);
            const headline = getDistrictHeadline(district, lang);

            return (
              <div
                key={district.id}
                style={{
                  transform: `translateX(${translateXPercent}%) scale(${scale}) rotateY(${rotateY}deg)`,
                  opacity,
                  zIndex,
                }}
                className={`absolute w-[275px] sm:w-[340px] transition-all duration-500 ease-out ${
                  absOffset === 2 ? 'hidden md:block' : absOffset === 1 ? 'hidden sm:block' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (isCenter) {
                      onSelectDistrict(district.id);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                  className={`w-full text-left rounded-2xl overflow-hidden bg-white border transition-shadow cursor-pointer ${
                    isCenter
                      ? 'border-[#1D4ED8] shadow-xl ring-4 ring-[#1D4ED8]/10'
                      : 'border-[#DDE3EC] shadow-md hover:border-[#94A3B8]'
                  }`}
                >
                  <div className="relative h-44 sm:h-48 overflow-hidden bg-[#0F172A]">
                    <DistrictVisual district={district} lang={lang} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="text-xs font-medium text-[#E2E8F0] truncate">
                        {district.nameEn} · {regionLabel}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight truncate">
                        {districtName}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 space-y-2 bg-white">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm sm:text-base font-bold text-[#111827] truncate">
                        {headline}
                      </p>
                      <span className="text-xs font-semibold text-[#1D4ED8] tabular-nums whitespace-nowrap shrink-0">
                        {t.reviewsLabel} {reviewCount}{t.countSuffix}
                      </span>
                    </div>
                    <p className="text-xs text-[#4B5563] line-clamp-2 leading-relaxed min-h-[2.25rem]">
                      {lang === 'ko'
                        ? district.summary
                        : `${district.spots.map((s) => s.nameEn).join(' · ')}`}
                    </p>
                    <div className="pt-1 flex items-center justify-between text-xs text-[#6B7280] border-t border-[#F1F5F9]">
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                        <span className="truncate">{district.subway}</span>
                      </span>
                      <span className="font-semibold text-[#1D4ED8] whitespace-nowrap shrink-0">
                        {isCenter ? t.viewDetail : t.moveCenter}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 현재 포커스 구 인디케이터 + 바로 이동 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC]">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#374151]">
          <span className="font-bold text-[#111827] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {total}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-bold text-[#1D4ED8]">{activeDistrictName}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium truncate">{activeHeadline}</span>
        </div>
        <button
          type="button"
          onClick={() => onSelectDistrict(activeDistrict.id)}
          className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          {activeDistrictName}
          {t.viewDistrictActionSuffix}
        </button>
      </div>

      {/* 하단 2줄 좌/우 반대 방향 연속 회전 마퀴 스트립 (25개 구 전체 순환) */}
      <div className="space-y-2.5 pt-1 hover-pause">
        <div className="relative overflow-hidden">
          <div className="flex w-max gap-3 animate-marquee-left">
            {[...topMarqueeDistricts, ...topMarqueeDistricts].map((d, i) => (
              <button
                key={`top-${d.id}-${i}`}
                type="button"
                onClick={() => onSelectDistrict(d.id)}
                className={`px-3.5 py-2 rounded-xl border text-left transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 text-xs ${
                  selectedDistrictId === d.id
                    ? 'bg-[#111827] text-white border-[#111827]'
                    : 'bg-[#F7F8FA] hover:bg-[#EEF2FF] text-[#111827] border-[#DDE3EC]'
                }`}
              >
                <span className="font-bold">{getDistrictLocalizedName(d, lang)}</span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span className={selectedDistrictId === d.id ? 'text-[#CBD5E1]' : 'text-[#4B5563]'}>
                  {getDistrictHeadline(d, lang)}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex w-max gap-3 animate-marquee-right">
            {[...bottomMarqueeDistricts, ...bottomMarqueeDistricts].map((d, i) => (
              <button
                key={`bottom-${d.id}-${i}`}
                type="button"
                onClick={() => onSelectDistrict(d.id)}
                className={`px-3.5 py-2 rounded-xl border text-left transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 text-xs ${
                  selectedDistrictId === d.id
                    ? 'bg-[#111827] text-white border-[#111827]'
                    : 'bg-[#F7F8FA] hover:bg-[#EEF2FF] text-[#111827] border-[#DDE3EC]'
                }`}
              >
                <span className="font-bold">{getDistrictLocalizedName(d, lang)}</span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span className={selectedDistrictId === d.id ? 'text-[#CBD5E1]' : 'text-[#4B5563]'}>
                  {getDistrictHeadline(d, lang)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
