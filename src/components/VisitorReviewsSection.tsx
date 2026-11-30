import React, { useMemo, useState } from 'react';
import {
  Award,
  Globe,
  Loader2,
  LogIn,
  MessageSquarePlus,
  Pencil,
  Star,
  ThumbsUp,
  Ticket,
  Trash2,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { SEOUL_DISTRICTS } from '../data/seoulDistricts';
import {
  getDistrictLocalizedName,
  getDistrictNameById,
  UI_TRANSLATIONS,
  type AppLanguage,
} from '../i18n/translations';
import type { VisitorReview } from '../types/seoul';

interface VisitorReviewsSectionProps {
  lang: AppLanguage;
  reviews: VisitorReview[];
  isLoadingReviews: boolean;
  reviewsError: string;
  currentUser: User | null;
  isCurrentUserAdmin: boolean;
  isLoggingIn: boolean;
  likedReviewIds: Set<string>;
  togglingLikeReviewId: string | null;
  deletingReviewId: string | null;
  districtFilterId: string;
  onChangeDistrictFilter: (districtId: string) => void;
  onGoogleSignIn: () => void;
  onOpenWriteModal: (defaultDistrictId?: string) => void;
  onOpenEditModal: (review: VisitorReview) => void;
  onDeleteReview: (reviewId: string) => void;
  onToggleLike: (review: VisitorReview) => void;
  onOpenAwardModal: (review: VisitorReview) => void;
}

export default function VisitorReviewsSection({
  lang,
  reviews,
  isLoadingReviews,
  reviewsError,
  currentUser,
  isCurrentUserAdmin,
  isLoggingIn,
  likedReviewIds,
  togglingLikeReviewId,
  deletingReviewId,
  districtFilterId,
  onChangeDistrictFilter,
  onGoogleSignIn,
  onOpenWriteModal,
  onOpenEditModal,
  onDeleteReview,
  onToggleLike,
  onOpenAwardModal,
}: VisitorReviewsSectionProps) {
  const [sortMode, setSortMode] = useState<'popular' | 'rating' | 'recent'>('popular');
  const [highlightFilter, setHighlightFilter] = useState<'all' | 'popular-only'>('all');

  const t = UI_TRANSLATIONS[lang];

  const popularReviewIdSet = useMemo(() => {
    const ids = new Set<string>();
    const rankedWithLikes = [...reviews]
      .filter((r) => r.likesCount >= 1)
      .sort((a, b) => b.likesCount - a.likesCount || b.createdAtMs - a.createdAtMs);

    rankedWithLikes.slice(0, 3).forEach((r) => ids.add(r.id));
    reviews.forEach((r) => {
      if (r.isBestComment || r.likesCount >= 3) {
        ids.add(r.id);
      }
    });
    return ids;
  }, [reviews]);

  const displayedReviews = useMemo(() => {
    const filtered = reviews.filter((review) => {
      if (districtFilterId !== 'all' && review.districtId !== districtFilterId) {
        return false;
      }
      if (highlightFilter === 'popular-only' && !popularReviewIdSet.has(review.id)) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortMode === 'rating') {
        if (b.rating !== a.rating) return b.rating - a.rating;
        if (b.likesCount !== a.likesCount) return b.likesCount - a.likesCount;
        return b.createdAtMs - a.createdAtMs;
      }
      if (sortMode === 'popular') {
        if (a.isBestComment !== b.isBestComment) return a.isBestComment ? -1 : 1;
        if (b.likesCount !== a.likesCount) return b.likesCount - a.likesCount;
        return b.createdAtMs - a.createdAtMs;
      }
      return b.createdAtMs - a.createdAtMs;
    });
  }, [reviews, districtFilterId, highlightFilter, sortMode, popularReviewIdSet]);

  const popularCount = reviews.filter((r) => popularReviewIdSet.has(r.id)).length;

  return (
    <section
      id="visitor-reviews"
      aria-label={t.revTitle}
      className="bg-white border border-[#DDE3EC] rounded-3xl p-5 sm:p-8 shadow-xs space-y-6"
    >
      {/* 헤더 + 글쓰기 CTA */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide">
            {t.revEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] text-balance">
            {t.revTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            {t.revDesc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {!currentUser ? (
            <button
              type="button"
              onClick={onGoogleSignIn}
              disabled={isLoggingIn}
              className="h-11 px-4 rounded-xl bg-[#111827] hover:bg-[#1F2937] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {isLoggingIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              <span>{t.joinAndWrite}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                onOpenWriteModal(districtFilterId !== 'all' ? districtFilterId : undefined)
              }
              className="h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4 shrink-0" />
              <span>{t.writeReviewBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* 명암 처리 범례 & 필터 바 */}
      <div className="rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#374151]">
          <div className="inline-flex items-center gap-2">
            <span className="w-4 h-4 rounded-md bg-[#0F172A] border border-[#334155] inline-block shrink-0" />
            <span className="font-semibold text-[#111827] tabular-nums">
              {t.legendDark} ({popularCount}{t.countSuffix})
            </span>
          </div>
          <div className="inline-flex items-center gap-2">
            <span className="w-4 h-4 rounded-md bg-white border border-[#CBD5E1] inline-block shrink-0" />
            <span className="font-medium text-[#4B5563]">
              {t.legendLight}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={districtFilterId}
            onChange={(e) => onChangeDistrictFilter(e.target.value)}
            aria-label={t.allDistrictsOption}
            className="h-9 px-3 rounded-xl bg-white border border-[#DDE3EC] text-xs font-semibold text-[#111827] focus:border-[#1D4ED8] focus:outline-none"
          >
            <option value="all">
              {t.allDistrictsOption} ({reviews.length}{t.countSuffix})
            </option>
            {SEOUL_DISTRICTS.map((d) => (
              <option key={d.id} value={d.id}>
                {getDistrictLocalizedName(d, lang)}
              </option>
            ))}
          </select>

          <div className="inline-flex items-center gap-1 bg-white p-1 rounded-xl border border-[#DDE3EC]">
            <button
              type="button"
              onClick={() => setHighlightFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                highlightFilter === 'all'
                  ? 'bg-[#111827] text-white'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {t.filterAll}
            </button>
            <button
              type="button"
              onClick={() => setHighlightFilter('popular-only')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                highlightFilter === 'popular-only'
                  ? 'bg-[#111827] text-white'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {t.filterPopularOnly}
            </button>
          </div>

          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as 'popular' | 'rating' | 'recent')}
            aria-label={t.sortLabel}
            className="h-9 px-3 rounded-xl bg-white border border-[#DDE3EC] text-xs font-semibold text-[#111827] focus:border-[#1D4ED8] focus:outline-none cursor-pointer"
          >
            <option value="popular">{t.sortPopular}</option>
            <option value="rating">{t.sortRating}</option>
            <option value="recent">{t.sortRecent}</option>
          </select>
        </div>
      </div>

      {/* 오류 및 로딩/목록 상태 */}
      {reviewsError && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm font-semibold"
        >
          {reviewsError}
        </div>
      )}

      {isLoadingReviews ? (
        <div className="p-8 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC] flex items-center justify-center gap-2.5 text-sm font-semibold text-[#4B5563]">
          <Loader2 className="w-5 h-5 animate-spin text-[#1D4ED8]" />
          <span>{t.loadingReviews}</span>
        </div>
      ) : displayedReviews.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#F7F8FA] border border-dashed border-[#CBD5E1] text-center space-y-3">
          <p className="text-sm sm:text-base font-medium text-[#4B5563]">
            {t.emptyReviews}
          </p>
          {currentUser ? (
            <button
              type="button"
              onClick={() =>
                onOpenWriteModal(districtFilterId !== 'all' ? districtFilterId : undefined)
              }
              className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>{t.writeFirstReview}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoogleSignIn}
              className="px-5 py-2.5 rounded-xl bg-[#111827] hover:bg-[#1F2937] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{t.joinToWrite}</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayedReviews.map((review) => {
            const isPopularShaded = popularReviewIdSet.has(review.id);
            const isLikedByMe = likedReviewIds.has(review.id);
            const isOwner = Boolean(currentUser && review.ownerUid === currentUser.uid);
            const canEditOrDelete = isOwner || isCurrentUserAdmin;
            const localizedDistrict = getDistrictNameById(
              review.districtId,
              review.districtName,
              lang
            );

            return (
              <article
                key={review.id}
                className={`rounded-2xl p-5 border flex flex-col justify-between gap-4 transition-all ${
                  isPopularShaded
                    ? 'bg-[#0F172A] text-white border-[#1E293B] shadow-lg'
                    : 'bg-white text-[#111827] border-[#DDE3EC] shadow-2xs'
                }`}
              >
                <div className="space-y-3">
                  {/* 상단 메타: 인기글 / 베스트 선정 명암 표시 & 작성자/국가 */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      {review.isBestComment ? (
                        <span className="inline-flex items-center gap-1 font-bold text-[#FBBF24]">
                          <Award className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.badgeBest}</span>
                        </span>
                      ) : isPopularShaded ? (
                        <span className="inline-flex items-center gap-1 font-bold text-[#60A5FA]">
                          <ThumbsUp className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.badgePopular}</span>
                        </span>
                      ) : (
                        <span className="font-semibold text-[#6B7280]">{t.badgeNormal}</span>
                      )}
                      <span
                        aria-hidden="true"
                        className={isPopularShaded ? 'text-[#64748B]' : 'text-[#9CA3AF]'}
                      >
                        ·
                      </span>
                      <span
                        className={`font-semibold ${
                          isPopularShaded ? 'text-[#E2E8F0]' : 'text-[#111827]'
                        }`}
                      >
                        {localizedDistrict}
                      </span>
                      <span
                        aria-hidden="true"
                        className={isPopularShaded ? 'text-[#64748B]' : 'text-[#9CA3AF]'}
                      >
                        ·
                      </span>
                      <span
                        className={isPopularShaded ? 'text-[#CBD5E1]' : 'text-[#4B5563]'}
                      >
                        {review.placeName}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-bold tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                      <span>{review.rating}.0</span>
                    </div>
                  </div>

                  {/* 소감 본문 */}
                  <p
                    className={`text-sm sm:text-[15px] leading-relaxed ${
                      isPopularShaded ? 'text-[#F8FAFC] font-medium' : 'text-[#1F2937]'
                    }`}
                  >
                    {review.content}
                  </p>

                  {/* 베스트 선정 할인권 혜택 안내 */}
                  {review.isBestComment && review.bestAwardVoucherTitle && (
                    <div className="rounded-xl bg-[#1E293B] border border-[#334155] px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-[#FDE68A]">
                      <Ticket className="w-4 h-4 text-[#FBBF24] shrink-0" />
                      <span>
                        {t.voucherProvidedLabel} {review.bestAwardVoucherTitle}
                      </span>
                    </div>
                  )}
                </div>

                {/* 하단 작성자 정보 & 액션 */}
                <div
                  className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2.5 ${
                    isPopularShaded ? 'border-[#1E293B]' : 'border-[#EEF1F5]'
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-1.5 text-xs ${
                      isPopularShaded ? 'text-[#CBD5E1]' : 'text-[#4B5563]'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0 opacity-80" />
                    <span className="font-bold">{review.authorName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.nationality}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{review.createdAtText}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleLike(review)}
                      disabled={togglingLikeReviewId === review.id}
                      className={`h-9 px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                        isLikedByMe
                          ? 'bg-[#1D4ED8] text-white'
                          : isPopularShaded
                            ? 'bg-[#1E293B] hover:bg-[#334155] text-[#E2E8F0] border border-[#334155]'
                            : 'bg-[#F7F8FA] hover:bg-[#EEF2FF] text-[#111827] border border-[#DDE3EC]'
                      }`}
                    >
                      {togglingLikeReviewId === review.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <ThumbsUp className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {t.likeBtn} {review.likesCount}
                      </span>
                    </button>

                    {isCurrentUserAdmin && (
                      <button
                        type="button"
                        onClick={() => onOpenAwardModal(review)}
                        className={`h-9 px-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                          review.isBestComment
                            ? 'bg-[#F59E0B] text-[#111827]'
                            : isPopularShaded
                              ? 'bg-[#1E293B] hover:bg-[#334155] text-[#FBBF24] border border-[#334155]'
                              : 'bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]'
                        }`}
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>{review.isBestComment ? t.bestManageBtn : t.bestSelectBtn}</span>
                      </button>
                    )}

                    {canEditOrDelete && (
                      <>
                        <button
                          type="button"
                          onClick={() => onOpenEditModal(review)}
                          aria-label={t.editBtn}
                          className={`h-9 px-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                            isPopularShaded
                              ? 'bg-[#1E293B] hover:bg-[#334155] text-[#E2E8F0]'
                              : 'bg-[#F7F8FA] hover:bg-[#EEF1F5] text-[#374151]'
                          }`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>{t.editBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteReview(review.id)}
                          disabled={deletingReviewId === review.id}
                          aria-label={t.deleteBtn}
                          className={`h-9 px-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                            isPopularShaded
                              ? 'bg-[#1E293B] hover:bg-[#7F1D1D] text-[#FCA5A5]'
                              : 'bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#991B1B]'
                          }`}
                        >
                          {deletingReviewId === review.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                          <span>{t.deleteBtn}</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
