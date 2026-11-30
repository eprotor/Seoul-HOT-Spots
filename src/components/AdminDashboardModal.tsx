import React, { useMemo, useState } from 'react';
import {
  Award,
  FileText,
  Loader2,
  Pencil,
  RotateCcw,
  Search,
  ShieldCheck,
  Star,
  ThumbsUp,
  Ticket,
  Trash2,
  UserX,
  Users,
  X,
} from 'lucide-react';
import {
  ATTRACTION_LOCALIZED,
  getDistrictNameById,
  type AppLanguage,
} from '../i18n/translations';
import type {
  AttractionVoucher,
  MemberProfile,
  VisitorReview,
  WithdrawnMemberProfile,
} from '../types/seoul';

interface AdminDashboardModalProps {
  isOpen: boolean;
  lang: AppLanguage;
  adminEmail: string;
  currentUserUid: string;
  reviews: VisitorReview[];
  allVouchers: AttractionVoucher[];
  members: MemberProfile[];
  withdrawnMembers: WithdrawnMemberProfile[];
  isLoadingMembers: boolean;
  busyActionId: string | null;
  onClose: () => void;
  onOpenAwardModal: (review: VisitorReview) => void;
  onOpenEditReview: (review: VisitorReview) => void;
  onDeleteReview: (reviewId: string) => void;
  onToggleVoucherStatus: (voucher: AttractionVoucher) => void;
  onRevokeVoucher: (voucher: AttractionVoucher) => void;
  onWithdrawMember: (member: MemberProfile) => void;
  onRestoreMember: (member: WithdrawnMemberProfile) => void;
}

type AdminTab = 'posts' | 'vouchers' | 'members';

const ADMIN_COPY: Record<
  AppLanguage,
  {
    title: string;
    exclusiveBadge: string;
    tabPosts: string;
    tabVouchers: string;
    tabMembers: string;
    statMembers: string;
    statRestricted: string;
    statPosts: string;
    statVouchers: string;
    searchPosts: string;
    searchMembers: string;
    filterAll: string;
    filterBestOnly: string;
    filterNormalOnly: string;
    filterActive: string;
    filterUsed: string;
    emptyPosts: string;
    emptyVouchers: string;
    emptyMembers: string;
    loadingMembers: string;
    badgeBest: string;
    likeLabel: string;
    bestManage: string;
    bestSelect: string;
    editBtn: string;
    deleteBtn: string;
    statusActive: string;
    statusUsed: string;
    markUsed: string;
    restoreActive: string;
    revokeVoucher: string;
    codeLabel: string;
    expiresLabel: string;
    joinedLabel: string;
    postsCountLabel: string;
    restrictBtn: string;
    restoreMemberBtn: string;
    restrictedTitle: string;
    selfAdminTag: string;
  }
> = {
  ko: {
    title: '단일 관리자 통합 운영 센터',
    exclusiveBadge: '전용 관리자 권한',
    tabPosts: '게시글 관리',
    tabVouchers: '할인권 발급 현황',
    tabMembers: '회원 관리',
    statMembers: '가입 회원',
    statRestricted: '이용 제한',
    statPosts: '등록 게시글',
    statVouchers: '발급 할인권',
    searchPosts: '작성자, 구, 명소, 본문 검색',
    searchMembers: '회원 이름, 국가 검색',
    filterAll: '전체',
    filterBestOnly: '베스트만',
    filterNormalOnly: '일반만',
    filterActive: '사용 가능',
    filterUsed: '사용 완료',
    emptyPosts: '조건에 맞는 게시글이 없습니다.',
    emptyVouchers: '조건에 맞는 발급 할인권이 없습니다.',
    emptyMembers: '조건에 맞는 회원이 없습니다.',
    loadingMembers: '회원 목록을 불러오는 중입니다...',
    badgeBest: '베스트 선정',
    likeLabel: '추천',
    bestManage: '베스트 관리',
    bestSelect: '베스트 선정',
    editBtn: '수정',
    deleteBtn: '삭제',
    statusActive: '사용 가능',
    statusUsed: '사용 완료',
    markUsed: '사용 완료 처리',
    restoreActive: '사용 가능 복구',
    revokeVoucher: '발급 취소',
    codeLabel: '코드',
    expiresLabel: '유효기간',
    joinedLabel: '최초 가입',
    postsCountLabel: '작성 게시글',
    restrictBtn: '이용 제한',
    restoreMemberBtn: '제한 해제',
    restrictedTitle: '이용 제한된 회원',
    selfAdminTag: '최고 관리자',
  },
  en: {
    title: 'Owner Admin Control Center',
    exclusiveBadge: 'Exclusive Admin Access',
    tabPosts: 'Manage Posts',
    tabVouchers: 'Voucher Status',
    tabMembers: 'Manage Members',
    statMembers: 'Members',
    statRestricted: 'Restricted',
    statPosts: 'Total Posts',
    statVouchers: 'Issued Vouchers',
    searchPosts: 'Search author, district, landmark, or content',
    searchMembers: 'Search member name or nationality',
    filterAll: 'All',
    filterBestOnly: 'Best Only',
    filterNormalOnly: 'Standard Only',
    filterActive: 'Active',
    filterUsed: 'Redeemed',
    emptyPosts: 'No posts match the current filter.',
    emptyVouchers: 'No issued vouchers match the current filter.',
    emptyMembers: 'No members match the search query.',
    loadingMembers: 'Loading members...',
    badgeBest: 'Best Pick',
    likeLabel: 'Likes',
    bestManage: 'Manage Best',
    bestSelect: 'Select Best',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    statusActive: 'Active',
    statusUsed: 'Redeemed',
    markUsed: 'Mark Redeemed',
    restoreActive: 'Restore Active',
    revokeVoucher: 'Revoke',
    codeLabel: 'Code',
    expiresLabel: 'Expires',
    joinedLabel: 'Joined',
    postsCountLabel: 'Posts',
    restrictBtn: 'Restrict',
    restoreMemberBtn: 'Restore',
    restrictedTitle: 'Restricted Members',
    selfAdminTag: 'Owner Admin',
  },
  zh: {
    title: '专属管理员后台管理中心',
    exclusiveBadge: '专属管理员权限',
    tabPosts: '帖子管理',
    tabVouchers: '优惠券发放状态',
    tabMembers: '会员管理',
    statMembers: '注册会员',
    statRestricted: '已限制',
    statPosts: '全部帖子',
    statVouchers: '已发优惠券',
    searchPosts: '搜索作者、行政区、景点或正文',
    searchMembers: '搜索会员姓名或国籍',
    filterAll: '全部',
    filterBestOnly: '仅最佳',
    filterNormalOnly: '仅普通',
    filterActive: '可使用',
    filterUsed: '已使用',
    emptyPosts: '没有符合条件的帖子。',
    emptyVouchers: '没有符合条件的优惠券。',
    emptyMembers: '没有符合条件的会员。',
    loadingMembers: '正在加载会员列表...',
    badgeBest: '最佳评论',
    likeLabel: '点赞',
    bestManage: '最佳管理',
    bestSelect: '选为最佳',
    editBtn: '编辑',
    deleteBtn: '删除',
    statusActive: '可使用',
    statusUsed: '已使用',
    markUsed: '设为已使用',
    restoreActive: '恢复可使用',
    revokeVoucher: '撤销发放',
    codeLabel: '券码',
    expiresLabel: '有效期',
    joinedLabel: '首次注册',
    postsCountLabel: '发帖数',
    restrictBtn: '限制使用',
    restoreMemberBtn: '解除限制',
    restrictedTitle: '已限制会员',
    selfAdminTag: '最高管理员',
  },
  ja: {
    title: '専属管理者統合オペレーション',
    exclusiveBadge: '管理者専用権限',
    tabPosts: '投稿管理',
    tabVouchers: '割引券発行状況',
    tabMembers: '会員管理',
    statMembers: '登録会員',
    statRestricted: '利用制限',
    statPosts: '登録投稿',
    statVouchers: '発行割引券',
    searchPosts: '投稿者・区・スポット・本文で検索',
    searchMembers: '会員名・国籍で検索',
    filterAll: 'すべて',
    filterBestOnly: 'ベストのみ',
    filterNormalOnly: '通常のみ',
    filterActive: '利用可能',
    filterUsed: '利用済み',
    emptyPosts: '条件に一致する投稿はありません。',
    emptyVouchers: '条件に一致する割引券はありません。',
    emptyMembers: '条件に一致する会員はいません。',
    loadingMembers: '会員一覧を読み込み中です...',
    badgeBest: 'ベスト選出',
    likeLabel: 'いいね',
    bestManage: 'ベスト管理',
    bestSelect: 'ベスト選出',
    editBtn: '編集',
    deleteBtn: '削除',
    statusActive: '利用可能',
    statusUsed: '利用済み',
    markUsed: '利用済みにする',
    restoreActive: '利用可能に戻す',
    revokeVoucher: '発行取消',
    codeLabel: 'コード',
    expiresLabel: '有効期限',
    joinedLabel: '初回登録',
    postsCountLabel: '投稿数',
    restrictBtn: '利用制限',
    restoreMemberBtn: '制限解除',
    restrictedTitle: '利用制限中の会員',
    selfAdminTag: '最高管理者',
  },
};

export default function AdminDashboardModal({
  isOpen,
  lang,
  adminEmail,
  currentUserUid,
  reviews,
  allVouchers,
  members,
  withdrawnMembers,
  isLoadingMembers,
  busyActionId,
  onClose,
  onOpenAwardModal,
  onOpenEditReview,
  onDeleteReview,
  onToggleVoucherStatus,
  onRevokeVoucher,
  onWithdrawMember,
  onRestoreMember,
}: AdminDashboardModalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('posts');
  const [postQuery, setPostQuery] = useState('');
  const [postFilter, setPostFilter] = useState<'all' | 'best' | 'normal'>('all');
  const [voucherFilter, setVoucherFilter] = useState<'all' | 'active' | 'used'>('all');
  const [memberQuery, setMemberQuery] = useState('');

  const c = ADMIN_COPY[lang];

  const reviewCountByOwner = useMemo(() => {
    const map: Record<string, number> = {};
    reviews.forEach((r) => {
      map[r.ownerUid] = (map[r.ownerUid] || 0) + 1;
    });
    return map;
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    const q = postQuery.trim().toLowerCase();
    return reviews.filter((r) => {
      if (postFilter === 'best' && !r.isBestComment) return false;
      if (postFilter === 'normal' && r.isBestComment) return false;
      if (!q) return true;
      return (
        r.authorName.toLowerCase().includes(q) ||
        r.districtName.toLowerCase().includes(q) ||
        r.placeName.toLowerCase().includes(q) ||
        r.nationality.toLowerCase().includes(q) ||
        r.content.toLowerCase().includes(q)
      );
    });
  }, [reviews, postFilter, postQuery]);

  const filteredVouchers = useMemo(() => {
    return allVouchers.filter((v) => {
      if (voucherFilter === 'active') return v.status === 'active';
      if (voucherFilter === 'used') return v.status === 'used';
      return true;
    });
  }, [allVouchers, voucherFilter]);

  const filteredMembers = useMemo(() => {
    const q = memberQuery.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.nationality.toLowerCase().includes(q)
    );
  }, [members, memberQuery]);

  if (!isOpen) return null;

  const activeVoucherCount = allVouchers.filter((v) => v.status === 'active').length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white w-full sm:max-w-4xl rounded-t-3xl sm:rounded-3xl border border-[#DDE3EC] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* 상단 헤더 */}
        <div className="px-6 py-4 border-b border-[#EEF1F5] flex items-center justify-between gap-3 bg-[#0F172A] text-white">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#FBBF24] shrink-0" />
              <h3 id="admin-modal-title" className="text-base sm:text-lg font-extrabold truncate">
                {c.title}
              </h3>
            </div>
            <p className="text-xs text-[#93C5FD] truncate">
              {c.exclusiveBadge}: {adminEmail}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-xl bg-[#1E293B] hover:bg-[#334155] flex items-center justify-center text-[#E2E8F0] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 요약 지표 4종 */}
        <div className="px-6 pt-5 pb-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-[#F7F8FA] border-b border-[#EEF1F5]">
          <div className="rounded-xl bg-white border border-[#DDE3EC] p-3">
            <p className="text-[11px] font-medium text-[#6B7280]">{c.statMembers}</p>
            <p className="text-xl font-extrabold text-[#111827] tabular-nums mt-0.5">
              {members.length}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#DDE3EC] p-3">
            <p className="text-[11px] font-medium text-[#6B7280]">{c.statPosts}</p>
            <p className="text-xl font-extrabold text-[#1D4ED8] tabular-nums mt-0.5">
              {reviews.length}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#DDE3EC] p-3">
            <p className="text-[11px] font-medium text-[#6B7280]">{c.statVouchers}</p>
            <p className="text-xl font-extrabold text-[#D97706] tabular-nums mt-0.5">
              {allVouchers.length} ({activeVoucherCount} {c.filterActive})
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#DDE3EC] p-3">
            <p className="text-[11px] font-medium text-[#6B7280]">{c.statRestricted}</p>
            <p className="text-xl font-extrabold text-[#991B1B] tabular-nums mt-0.5">
              {withdrawnMembers.length}
            </p>
          </div>
        </div>

        {/* 탭 바 */}
        <div className="px-6 py-3 border-b border-[#EEF1F5] bg-white flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('posts')}
            className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
              activeTab === 'posts'
                ? 'bg-[#111827] text-white'
                : 'bg-[#F7F8FA] text-[#4B5563] hover:text-[#111827] border border-[#DDE3EC]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>
              {c.tabPosts} ({reviews.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('vouchers')}
            className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
              activeTab === 'vouchers'
                ? 'bg-[#111827] text-white'
                : 'bg-[#F7F8FA] text-[#4B5563] hover:text-[#111827] border border-[#DDE3EC]'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>
              {c.tabVouchers} ({allVouchers.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('members')}
            className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
              activeTab === 'members'
                ? 'bg-[#111827] text-white'
                : 'bg-[#F7F8FA] text-[#4B5563] hover:text-[#111827] border border-[#DDE3EC]'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>
              {c.tabMembers} ({members.length})
            </span>
          </button>
        </div>

        {/* 본문 스크롤 영역 */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          {/* 1. 게시글 관리 탭 */}
          {activeTab === 'posts' && (
            <div className="space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={postQuery}
                    onChange={(e) => setPostQuery(e.target.value)}
                    placeholder={c.searchPosts}
                    className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] focus:border-[#1D4ED8] focus:bg-white focus:outline-none text-xs sm:text-sm font-medium"
                  />
                </div>
                <div className="inline-flex items-center gap-1 bg-[#F1F5F9] p-1 rounded-xl border border-[#DDE3EC] shrink-0">
                  {(['all', 'best', 'normal'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPostFilter(mode)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                        postFilter === mode
                          ? 'bg-white text-[#111827] shadow-xs'
                          : 'text-[#4B5563] hover:text-[#111827]'
                      }`}
                    >
                      {mode === 'all'
                        ? c.filterAll
                        : mode === 'best'
                          ? c.filterBestOnly
                          : c.filterNormalOnly}
                    </button>
                  ))}
                </div>
              </div>

              {filteredReviews.length === 0 ? (
                <p className="text-xs text-[#6B7280] p-6 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] text-center">
                  {c.emptyPosts}
                </p>
              ) : (
                <div className="space-y-2.5">
                  {filteredReviews.map((review) => (
                    <div
                      key={review.id}
                      className={`p-4 rounded-2xl border space-y-2.5 ${
                        review.isBestComment
                          ? 'bg-[#0F172A] text-white border-[#1E293B]'
                          : 'bg-[#F7F8FA] text-[#111827] border-[#DDE3EC]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {review.isBestComment && (
                            <span className="inline-flex items-center gap-1 font-bold text-[#FBBF24]">
                              <Award className="w-3.5 h-3.5" />
                              <span>{c.badgeBest}</span>
                            </span>
                          )}
                          <span className="font-bold">{review.authorName}</span>
                          <span className="opacity-60">·</span>
                          <span className="opacity-80">{review.nationality}</span>
                          <span className="opacity-60">·</span>
                          <span className="font-semibold">
                            {getDistrictNameById(review.districtId, review.districtName, lang)} (
                            {review.placeName})
                          </span>
                        </div>
                        <div className="flex items-center gap-3 tabular-nums font-semibold">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                            {review.rating}.0
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ThumbsUp className="w-3.5 h-3.5" />
                            {c.likeLabel} {review.likesCount}
                          </span>
                        </div>
                      </div>

                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          review.isBestComment ? 'text-[#E2E8F0]' : 'text-[#374151]'
                        }`}
                      >
                        {review.content}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span
                          className={`text-[11px] tabular-nums ${
                            review.isBestComment ? 'text-[#94A3B8]' : 'text-[#6B7280]'
                          }`}
                        >
                          {review.createdAtText}
                          {review.bestAwardVoucherTitle ? ` · ${review.bestAwardVoucherTitle}` : ''}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenAwardModal(review)}
                            className="h-8 px-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#111827] text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                          >
                            <Award className="w-3.5 h-3.5" />
                            <span>{review.isBestComment ? c.bestManage : c.bestSelect}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenEditReview(review)}
                            className={`h-8 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                              review.isBestComment
                                ? 'bg-[#1E293B] hover:bg-[#334155] text-white'
                                : 'bg-white hover:bg-[#EEF1F5] border border-[#DDE3EC] text-[#111827]'
                            }`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>{c.editBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteReview(review.id)}
                            disabled={busyActionId === review.id}
                            className="h-8 px-2.5 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#991B1B] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-60 whitespace-nowrap"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{c.deleteBtn}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 2. 할인권 발급 현황 탭 */}
          {activeTab === 'vouchers' && (
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-1 bg-[#F1F5F9] p-1 rounded-xl border border-[#DDE3EC]">
                {(['all', 'active', 'used'] as const).map((statusMode) => (
                  <button
                    key={statusMode}
                    type="button"
                    onClick={() => setVoucherFilter(statusMode)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap ${
                      voucherFilter === statusMode
                        ? 'bg-white text-[#111827] shadow-xs'
                        : 'text-[#4B5563] hover:text-[#111827]'
                    }`}
                  >
                    {statusMode === 'all'
                      ? c.filterAll
                      : statusMode === 'active'
                        ? c.filterActive
                        : c.filterUsed}
                  </button>
                ))}
              </div>

              {filteredVouchers.length === 0 ? (
                <p className="text-xs text-[#6B7280] p-6 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] text-center">
                  {c.emptyVouchers}
                </p>
              ) : (
                <div className="space-y-2.5">
                  {filteredVouchers.map((v) => {
                    const locOffer = ATTRACTION_LOCALIZED[v.attractionId];
                    const attractionTitle = locOffer?.name[lang] || v.attractionName;
                    const discountText = locOffer?.discountLabel[lang] || v.discountLabel;

                    return (
                      <div
                        key={v.id}
                        className="p-4 rounded-2xl bg-[#F7F8FA] border border-[#DDE3EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded-md font-bold ${
                                v.status === 'active'
                                  ? 'bg-[#ECFDF5] text-[#065F46]'
                                  : 'bg-[#E5E7EB] text-[#374151]'
                              }`}
                            >
                              {v.status === 'active' ? c.statusActive : c.statusUsed}
                            </span>
                            <span className="font-bold text-[#111827] text-sm">
                              {v.recipientName}
                            </span>
                            <span className="text-[#4B5563]">
                              · {attractionTitle} ({discountText})
                            </span>
                          </div>
                          <p className="text-[#4B5563] font-mono-code tabular-nums">
                            {c.codeLabel}: {v.voucherCode} · {c.expiresLabel} {v.expiresDate}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onToggleVoucherStatus(v)}
                            disabled={busyActionId === v.id}
                            className="h-8 px-3 rounded-lg bg-white hover:bg-[#EEF2FF] border border-[#DDE3EC] text-[#111827] font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap"
                          >
                            {v.status === 'active' ? c.markUsed : c.restoreActive}
                          </button>
                          <button
                            type="button"
                            onClick={() => onRevokeVoucher(v)}
                            disabled={busyActionId === v.id}
                            className="h-8 px-3 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#991B1B] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-60 whitespace-nowrap"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{c.revokeVoucher}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 3. 회원 관리 탭 */}
          {activeTab === 'members' && (
            <div className="space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={memberQuery}
                  onChange={(e) => setMemberQuery(e.target.value)}
                  placeholder={c.searchMembers}
                  className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] focus:border-[#1D4ED8] focus:bg-white focus:outline-none text-xs sm:text-sm font-medium"
                />
              </div>

              {isLoadingMembers ? (
                <div className="p-6 text-xs text-[#6B7280] flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[#1D4ED8]" />
                  <span>{c.loadingMembers}</span>
                </div>
              ) : filteredMembers.length === 0 ? (
                <p className="text-xs text-[#6B7280] p-6 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] text-center">
                  {c.emptyMembers}
                </p>
              ) : (
                <div className="space-y-2">
                  {filteredMembers.map((member) => {
                    const postCount = reviewCountByOwner[member.uid] || 0;
                    const isSelf = member.uid === currentUserUid;
                    return (
                      <div
                        key={member.id}
                        className="p-3.5 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-bold text-[#111827] text-sm truncate">
                              {member.name}
                            </p>
                            <span className="text-[#4B5563]">· {member.nationality}</span>
                            {isSelf && (
                              <span className="px-2 py-0.5 rounded-md bg-[#111827] text-[#FBBF24] text-[11px] font-bold">
                                {c.selfAdminTag}
                              </span>
                            )}
                          </div>
                          <p className="text-[#6B7280] tabular-nums">
                            {c.joinedLabel}: {member.firstLoginText} · {c.postsCountLabel}: {postCount}
                          </p>
                        </div>

                        {!isSelf && (
                          <button
                            type="button"
                            onClick={() => onWithdrawMember(member)}
                            disabled={busyActionId === member.uid}
                            className="h-8 px-3 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#991B1B] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-60 shrink-0 whitespace-nowrap"
                          >
                            <UserX className="w-3.5 h-3.5" />
                            <span>{c.restrictBtn}</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {withdrawnMembers.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#EEF1F5]">
                  <h4 className="text-xs font-bold text-[#991B1B]">
                    {c.restrictedTitle} ({withdrawnMembers.length})
                  </h4>
                  {withdrawnMembers.map((w) => (
                    <div
                      key={w.id}
                      className="p-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-semibold text-[#991B1B]">
                        {w.name} ({w.withdrawnText})
                      </span>
                      <button
                        type="button"
                        onClick={() => onRestoreMember(w)}
                        disabled={busyActionId === w.uid}
                        className="h-8 px-2.5 rounded-lg bg-white hover:bg-[#F7F8FA] border border-[#FECACA] text-[#111827] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-60 whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{c.restoreMemberBtn}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
