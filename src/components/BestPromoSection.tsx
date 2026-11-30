import React, { useState } from 'react';
import { Award, Check, Copy, Loader2, LogIn, Sparkles, Ticket } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  ATTRACTION_VOUCHER_OFFERS,
  type AttractionVoucherOffer,
} from '../data/seoulDistricts';
import {
  ATTRACTION_LOCALIZED,
  getDistrictNameById,
  UI_TRANSLATIONS,
  type AppLanguage,
} from '../i18n/translations';
import type { AttractionVoucher, VisitorReview } from '../types/seoul';

interface BestPromoSectionProps {
  lang: AppLanguage;
  bestReviews: VisitorReview[];
  myVouchers: AttractionVoucher[];
  allVouchersAdmin: AttractionVoucher[];
  currentUser: User | null;
  isCurrentUserAdmin: boolean;
  isLoggingIn: boolean;
  redeemingVoucherId: string | null;
  onGoogleSignIn: () => void;
  onOpenWriteModal: () => void;
  onSelectDistrict: (districtId: string) => void;
  onRedeemVoucher: (voucherId: string) => void;
  onOpenAdminVoucherDrawer: () => void;
}

function AttractionOfferImage({
  offer,
  altText,
}: {
  offer: AttractionVoucherOffer;
  altText: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0F172A] to-[#1D4ED8] flex items-center justify-center text-white p-4">
        <Ticket className="w-8 h-8 text-[#FBBF24]" />
      </div>
    );
  }

  return (
    <img
      src={offer.image}
      alt={altText}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover"
    />
  );
}

export default function BestPromoSection({
  lang,
  bestReviews,
  myVouchers,
  allVouchersAdmin,
  currentUser,
  isCurrentUserAdmin,
  isLoggingIn,
  redeemingVoucherId,
  onGoogleSignIn,
  onOpenWriteModal,
  onSelectDistrict,
  onRedeemVoucher,
  onOpenAdminVoucherDrawer,
}: BestPromoSectionProps) {
  const [copiedVoucherId, setCopiedVoucherId] = useState<string | null>(null);
  const t = UI_TRANSLATIONS[lang];

  const handleCopyCode = async (voucher: AttractionVoucher) => {
    try {
      await navigator.clipboard.writeText(voucher.voucherCode);
      setCopiedVoucherId(voucher.id);
      setTimeout(() => setCopiedVoucherId(null), 2200);
    } catch {
      setCopiedVoucherId(voucher.id);
      setTimeout(() => setCopiedVoucherId(null), 2200);
    }
  };

  return (
    <section
      id="best-promotion"
      aria-label={t.promoTitle}
      className="bg-white border border-[#DDE3EC] rounded-3xl p-5 sm:p-8 shadow-xs space-y-6"
    >
      {/* 상단 프로모션 헤더 */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#D97706] tracking-wide">
            {t.promoEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] text-balance">
            {t.promoTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            {t.promoDesc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {isCurrentUserAdmin && (
            <button
              type="button"
              onClick={onOpenAdminVoucherDrawer}
              className="h-11 px-4 rounded-xl bg-[#111827] hover:bg-[#1F2937] text-[#FDE68A] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Award className="w-4 h-4 text-[#FBBF24]" />
              <span>
                {t.adminVoucherManage} ({allVouchersAdmin.length})
              </span>
            </button>
          )}
          {currentUser ? (
            <button
              type="button"
              onClick={onOpenWriteModal}
              className="h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{t.tryBestBtn}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoogleSignIn}
              disabled={isLoggingIn}
              className="h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {isLoggingIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              <span>{t.joinPromoBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* 제공 할인권 4종 카드 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ATTRACTION_VOUCHER_OFFERS.map((offer) => {
          const loc = ATTRACTION_LOCALIZED[offer.id];
          const offerName = loc?.name[lang] || offer.name;
          const discountLabel = loc?.discountLabel[lang] || offer.discountLabel;
          const benefitSummary = loc?.benefitSummary[lang] || offer.benefitSummary;
          const districtLabel = getDistrictNameById(offer.districtId, offer.districtName, lang);

          return (
            <div
              key={offer.id}
              className="rounded-2xl border border-[#DDE3EC] bg-[#F7F8FA] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative h-40 bg-[#0F172A]">
                <AttractionOfferImage offer={offer} altText={offerName} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-[11px] font-medium text-[#FDE68A]">
                    {districtLabel} · {discountLabel}
                  </p>
                  <h3 className="text-base font-bold leading-snug">
                    {offerName}
                  </h3>
                </div>
              </div>

              <div className="p-4 space-y-2.5 bg-white flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#1D4ED8] tabular-nums">
                    {lang === 'ko'
                      ? offer.regularPrice
                      : offer.regularPrice.replace(/원/g, ' KRW')}
                  </p>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {benefitSummary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDistrict(offer.districtId)}
                  className="text-xs font-semibold text-[#111827] hover:text-[#1D4ED8] text-left cursor-pointer pt-1"
                >
                  {districtLabel}
                  {t.viewDistrictArrowSuffix} &rarr;
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 내 발급 할인권 지갑 (로그인한 수혜자에게 표시) */}
      {currentUser && myVouchers.length > 0 && (
        <div className="rounded-2xl bg-[#0F172A] text-white p-5 sm:p-6 border border-[#1E293B] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Ticket className="w-5 h-5 text-[#FBBF24]" />
              <h3 className="text-lg sm:text-xl font-bold">
                {t.myVouchersTitle} ({myVouchers.length})
              </h3>
            </div>
            <span className="text-xs text-[#CBD5E1]">
              {t.voucherGuideNote}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {myVouchers.map((voucher) => {
              const matchedOffer = ATTRACTION_VOUCHER_OFFERS.find(
                (o) => o.id === voucher.attractionId
              );
              const locOffer = ATTRACTION_LOCALIZED[voucher.attractionId];
              const attractionTitle = locOffer?.name[lang] || voucher.attractionName;
              const discountText = locOffer?.discountLabel[lang] || voucher.discountLabel;
              const districtText = matchedOffer
                ? getDistrictNameById(matchedOffer.districtId, voucher.districtName, lang)
                : voucher.districtName;

              return (
                <div
                  key={voucher.id}
                  className="rounded-2xl bg-[#1E293B] border border-[#334155] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#FBBF24]">
                        {districtText} · {discountText}
                      </p>
                      <h4 className="text-base font-bold text-white mt-0.5">
                        {attractionTitle}
                      </h4>
                    </div>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg whitespace-nowrap ${
                        voucher.status === 'active'
                          ? 'bg-[#065F46] text-[#A7F3D0]'
                          : 'bg-[#334155] text-[#CBD5E1]'
                      }`}
                    >
                      {voucher.status === 'active' ? t.statusActive : t.statusUsed}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#0F172A] border border-[#334155]">
                    <span className="font-mono-code text-sm sm:text-base font-bold tracking-wider text-[#FDE68A] tabular-nums">
                      {voucher.voucherCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopyCode(voucher)}
                      className="text-xs font-semibold text-[#93C5FD] hover:text-white inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      {copiedVoucherId === voucher.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#34D399]" />
                          <span>{t.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t.copyCode}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1]">
                    <span className="tabular-nums">
                      {t.expiresPrefix} {voucher.expiresDate}
                      {t.expiresSuffix}
                    </span>
                    {voucher.status === 'active' && (
                      <button
                        type="button"
                        onClick={() => onRedeemVoucher(voucher.id)}
                        disabled={redeemingVoucherId === voucher.id}
                        className="px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#111827] font-bold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                      >
                        {redeemingVoucherId === voucher.id ? t.processing : t.markUsedBtn}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 최근 베스트 댓글 선정 명예의 전당 */}
      <div className="rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#D97706]" />
            <h3 className="text-base sm:text-lg font-bold text-[#111827]">
              {t.bestHallTitle} ({bestReviews.length})
            </h3>
          </div>
          <span className="text-xs text-[#6B7280]">
            {t.bestHallNote}
          </span>
        </div>

        {bestReviews.length === 0 ? (
          <p className="text-sm text-[#4B5563]">
            {t.noBestYet}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bestReviews.map((review) => (
              <div
                key={review.id}
                className="rounded-xl bg-[#111827] text-white p-4 border border-[#1E293B] space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#FBBF24]">
                    {review.authorName} · {review.nationality}
                  </span>
                  <span className="text-[#93C5FD] font-semibold">
                    {getDistrictNameById(review.districtId, review.districtName, lang)} ·{' '}
                    {review.placeName}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#E5E7EB] line-clamp-2">
                  {review.content}
                </p>
                {review.bestAwardVoucherTitle && (
                  <p className="text-xs font-semibold text-[#FDE68A] inline-flex items-center gap-1 pt-0.5">
                    <Ticket className="w-3.5 h-3.5 text-[#FBBF24]" />
                    <span>
                      {t.awardReceivedLabel} {review.bestAwardVoucherTitle}
                    </span>
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
