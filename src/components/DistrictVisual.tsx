import React, { useState } from 'react';
import { Compass, MapPin } from 'lucide-react';
import type { SeoulDistrict } from '../data/seoulDistricts';
import {
  getDistrictHeadline,
  getDistrictLocalizedName,
  getRegionLabel,
  type AppLanguage,
} from '../i18n/translations';

interface DistrictVisualProps {
  district: SeoulDistrict;
  lang?: AppLanguage;
  className?: string;
}

export default function DistrictVisual({
  district,
  lang = 'ko',
  className = '',
}: DistrictVisualProps) {
  const [hasError, setHasError] = useState(false);
  const localizedName = getDistrictLocalizedName(district, lang);
  const localizedRegion = getRegionLabel(district.regionGroup, lang);
  const localizedHeadline = getDistrictHeadline(district, lang);

  if (district.image && !hasError) {
    return (
      <img
        src={district.image}
        alt={`${localizedName} ${localizedHeadline}`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1D4ED8]/85 text-white flex flex-col justify-between p-4 select-none ${className}`}
    >
      <svg
        viewBox="0 0 320 180"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
      >
        <path
          d="M0 140 Q 60 110 120 135 T 240 120 T 320 138 L 320 180 L 0 180 Z"
          fill="currentColor"
        />
        <rect x="36" y="68" width="24" height="72" rx="2" fill="currentColor" opacity="0.55" />
        <rect x="70" y="48" width="32" height="92" rx="2" fill="currentColor" opacity="0.7" />
        <rect x="114" y="82" width="22" height="58" rx="2" fill="currentColor" opacity="0.45" />
        <rect x="195" y="60" width="28" height="80" rx="2" fill="currentColor" opacity="0.6" />
        <rect x="234" y="42" width="18" height="98" rx="2" fill="currentColor" opacity="0.5" />
        <circle cx="272" cy="38" r="16" fill="currentColor" opacity="0.35" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs font-semibold text-[#CBD5E1]">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#FBBF24]" />
          <span>{localizedRegion}</span>
        </span>
        <Compass className="w-4 h-4 text-[#93C5FD]" />
      </div>
    </div>
  );
}
