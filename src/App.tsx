/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  Check,
  Compass,
  Globe,
  Loader2,
  LogIn,
  LogOut,
  MessageSquarePlus,
  ShieldCheck,
  Star,
  Ticket,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  MEMBERS_COLLECTION,
  OperationType,
  REVIEW_LIKES_COLLECTION,
  REVIEWS_COLLECTION,
  VOUCHERS_COLLECTION,
  WITHDRAWN_MEMBERS_COLLECTION,
} from './firebase';
import {
  ATTRACTION_VOUCHER_OFFERS,
  formatKoreanDateTime,
  generateVoucherCode,
  getFutureDateString,
  getSafeDisplayName,
  NATIONALITY_OPTIONS,
  SEOUL_DISTRICTS,
  SEOUL_HERO_IMAGE,
  type AttractionVoucherId,
  type SeoulDistrict,
} from './data/seoulDistricts';
import type {
  AttractionVoucher,
  MemberProfile,
  VisitorReview,
  WithdrawnMemberProfile,
} from './types/seoul';
import DistrictRotatingShowcase from './components/DistrictRotatingShowcase';
import DistrictDirectorySection from './components/DistrictDirectorySection';
import VisitorReviewsSection from './components/VisitorReviewsSection';
import BestPromoSection from './components/BestPromoSection';
import AdminDashboardModal from './components/AdminDashboardModal';
import {
  getDistrictLocalizedName,
  LANGUAGE_OPTIONS,
  UI_TRANSLATIONS,
  type AppLanguage,
} from './i18n/translations';

const LANG_STORAGE_KEY = 'seoul_spots_lang_v1';

function getInitialLanguage(): AppLanguage {
  if (typeof window === 'undefined') return 'ko';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ko' || saved === 'en' || saved === 'zh' || saved === 'ja') {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'ko';
}

function getFriendlyFirestoreErrorMessage(error: unknown, fallback: string): string {
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  if (msg.includes('quota exceeded') || msg.includes('resource-exhausted')) {
    return '오늘 데이터베이스 사용 한도를 초과했습니다. 내일 다시 이용해 주세요.';
  }
  if (
    msg.includes('offline') ||
    msg.includes('unavailable') ||
    msg.includes('network') ||
    msg.includes('failed to fetch')
  ) {
    return '인터넷 연결이 원활하지 않습니다. 연결 상태를 확인한 뒤 다시 시도해 주세요.';
  }
  if (msg.includes('permission-denied') || msg.includes('insufficient permissions')) {
    return '권한이 없거나 로그인 상태가 변경되었습니다. 다시 로그인한 뒤 시도해 주세요.';
  }
  return fallback;
}

function logSnapshotError(error: unknown, operationType: OperationType, path: string | null): void {
  try {
    handleFirestoreError(error, operationType, path);
  } catch {
    // Structured error logged in handleFirestoreError without crashing snapshot callbacks
  }
}

export default function App() {
  const [lang, setLang] = useState<AppLanguage>(getInitialLanguage);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authError, setAuthError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const t = UI_TRANSLATIONS[lang];

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access restrictions
    }
  }, [lang]);

  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('jongno');
  const [reviewDistrictFilterId, setReviewDistrictFilterId] = useState<string>('all');

  const [reviews, setReviews] = useState<VisitorReview[]>([]);
  const [isLoadingReviews, setIsLoadingReviews] = useState(true);
  const [reviewsError, setReviewsError] = useState('');

  const [likedReviewIds, setLikedReviewIds] = useState<Set<string>>(new Set());
  const [togglingLikeReviewId, setTogglingLikeReviewId] = useState<string | null>(null);
  const [deletingReviewId, setDeletingReviewId] = useState<string | null>(null);

  const [myVouchers, setMyVouchers] = useState<AttractionVoucher[]>([]);
  const [allVouchersAdmin, setAllVouchersAdmin] = useState<AttractionVoucher[]>([]);
  const [redeemingVoucherId, setRedeemingVoucherId] = useState<string | null>(null);

  // 소감글 작성/수정 모달 상태
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [formAuthorName, setFormAuthorName] = useState('');
  const [formNationality, setFormNationality] = useState('United States');
  const [formDistrictId, setFormDistrictId] = useState('jongno');
  const [formPlaceName, setFormPlaceName] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formContent, setFormContent] = useState('');
  const [formError, setFormError] = useState('');
  const [isSavingReview, setIsSavingReview] = useState(false);

  // 관리자 베스트 선정 & 할인권 발급 모달 상태
  const [awardTargetReview, setAwardTargetReview] = useState<VisitorReview | null>(null);
  const [awardAttractionId, setAwardAttractionId] = useState<AttractionVoucherId>('namsan-tower');
  const [isIssuingAward, setIsIssuingAward] = useState(false);
  const [awardError, setAwardError] = useState('');

  // 관리자 회원/할인권 관리 모달 상태
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminMembers, setAdminMembers] = useState<MemberProfile[]>([]);
  const [withdrawnMembers, setWithdrawnMembers] = useState<WithdrawnMemberProfile[]>([]);
  const [isLoadingMembers, setIsLoadingMembers] = useState(false);
  const [adminActionBusyId, setAdminActionBusyId] = useState<string | null>(null);

  const isCurrentUserAdmin = Boolean(
    isAuthReady && currentUser && currentUser.email === ADMIN_EMAIL && currentUser.emailVerified
  );

  const showToastMessage = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3400);
  };

  const syncMemberProfile = async (user: User, preferredNationality?: string) => {
    if (!user.emailVerified) return;
    const isAdminUser = user.email === ADMIN_EMAIL;
    const memberRef = doc(db, MEMBERS_COLLECTION, user.uid);
    const memberPath = `${MEMBERS_COLLECTION}/${user.uid}`;
    const safeName = getSafeDisplayName(user.displayName, 'Traveler').slice(0, 60);

    try {
      if (!isAdminUser) {
        const withdrawnRef = doc(db, WITHDRAWN_MEMBERS_COLLECTION, user.uid);
        const withdrawnPath = `${WITHDRAWN_MEMBERS_COLLECTION}/${user.uid}`;
        let withdrawnSnap;
        try {
          withdrawnSnap = await getDoc(withdrawnRef);
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, withdrawnPath);
        }
        if (withdrawnSnap.exists()) {
          setAuthError('관리자에 의해 이용 제한된 계정입니다. 문의가 필요하시면 운영자에게 연락해 주세요.');
          await signOut(auth);
          return;
        }
      }

      let existingSnap;
      try {
        existingSnap = await getDoc(memberRef);
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, memberPath);
      }

      if (!existingSnap.exists()) {
        try {
          await setDoc(memberRef, {
            uid: user.uid,
            name: safeName,
            nationality: (preferredNationality || 'Global Visitor').slice(0, 40),
            firstLoginAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, memberPath);
        }
      } else {
        const existingData = existingSnap.data() as { name?: string; nationality?: string };
        const nextNationality = preferredNationality || existingData.nationality || 'Global Visitor';
        if (existingData.name !== safeName || (preferredNationality && existingData.nationality !== preferredNationality)) {
          try {
            await updateDoc(memberRef, {
              name: safeName,
              nationality: nextNationality.slice(0, 40),
              updatedAt: serverTimestamp(),
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.UPDATE, memberPath);
          }
        }
      }
    } catch {
      // Structured error logged in handleFirestoreError
    }
  };

  // 1. Auth 구독
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsAuthReady(true);
      if (user && user.emailVerified) {
        void syncMemberProfile(user);
      }
    });
    return () => unsubscribe();
  }, []);

  // 2. 공개 소감글 실시간 구독
  useEffect(() => {
    const reviewsQuery = query(
      collection(db, REVIEWS_COLLECTION),
      where('visibility', '==', 'public')
    );
    const unsubscribe = onSnapshot(
      reviewsQuery,
      (snapshot) => {
        const loaded: VisitorReview[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as {
            ownerUid?: string;
            ownerName?: string;
            authorName?: string;
            nationality?: string;
            districtId?: string;
            districtName?: string;
            placeName?: string;
            rating?: number;
            content?: string;
            likesCount?: number;
            isBestComment?: boolean;
            bestAwardVoucherTitle?: string;
            createdAt?: Timestamp | null;
          };
          const createdAtMs =
            data.createdAt && typeof data.createdAt.toMillis === 'function'
              ? data.createdAt.toMillis()
              : 0;
          return {
            id: docSnap.id,
            ownerUid: data.ownerUid || '',
            ownerName: getSafeDisplayName(data.ownerName, 'Traveler'),
            authorName: getSafeDisplayName(data.authorName, 'Traveler'),
            nationality: data.nationality || 'Global Visitor',
            districtId: data.districtId || 'jongno',
            districtName: data.districtName || '종로구',
            placeName: data.placeName || '서울 명소',
            rating: typeof data.rating === 'number' ? data.rating : 5,
            content: data.content || '',
            likesCount: typeof data.likesCount === 'number' ? data.likesCount : 0,
            isBestComment: Boolean(data.isBestComment),
            bestAwardVoucherTitle: data.bestAwardVoucherTitle || '',
            createdAtMs,
            createdAtText: formatKoreanDateTime(createdAtMs),
          };
        });
        loaded.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setReviews(loaded);
        setReviewsError('');
        setIsLoadingReviews(false);
      },
      (error) => {
        setReviewsError(
          getFriendlyFirestoreErrorMessage(
            error,
            '방문 소감글을 불러오는 중 문제가 발생했습니다.'
          )
        );
        setIsLoadingReviews(false);
        logSnapshotError(error, OperationType.LIST, REVIEWS_COLLECTION);
      }
    );

    return () => unsubscribe();
  }, []);

  // 3. 로그인 사용자의 추천 기록 & 개인 할인권 실시간 구독
  useEffect(() => {
    if (!isAuthReady || !currentUser) {
      setLikedReviewIds(new Set());
      setMyVouchers([]);
      return;
    }

    const likesQuery = query(
      collection(db, REVIEW_LIKES_COLLECTION),
      where('userId', '==', currentUser.uid)
    );
    const unsubLikes = onSnapshot(
      likesQuery,
      (snapshot) => {
        const nextSet = new Set<string>();
        snapshot.docs.forEach((docSnap) => {
          const data = docSnap.data() as { reviewId?: string };
          if (data.reviewId) nextSet.add(data.reviewId);
        });
        setLikedReviewIds(nextSet);
      },
      (error) => {
        logSnapshotError(error, OperationType.LIST, REVIEW_LIKES_COLLECTION);
      }
    );

    const myVouchersQuery = query(
      collection(db, VOUCHERS_COLLECTION),
      where('recipientUid', '==', currentUser.uid)
    );
    const unsubVouchers = onSnapshot(
      myVouchersQuery,
      (snapshot) => {
        const loaded: AttractionVoucher[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as {
            reviewId?: string;
            recipientUid?: string;
            recipientName?: string;
            attractionId?: AttractionVoucherId;
            attractionName?: string;
            districtName?: string;
            discountLabel?: string;
            voucherCode?: string;
            status?: 'active' | 'used';
            issuedByUid?: string;
            expiresDate?: string;
            createdAt?: Timestamp | null;
          };
          const createdAtMs =
            data.createdAt && typeof data.createdAt.toMillis === 'function'
              ? data.createdAt.toMillis()
              : 0;
          return {
            id: docSnap.id,
            reviewId: data.reviewId || '',
            recipientUid: data.recipientUid || '',
            recipientName: getSafeDisplayName(data.recipientName, 'Traveler'),
            attractionId: data.attractionId || 'namsan-tower',
            attractionName: data.attractionName || 'N서울타워(남산타워) 전망대',
            districtName: data.districtName || '중구',
            discountLabel: data.discountLabel || '30% 할인권',
            voucherCode: data.voucherCode || '',
            status: data.status === 'used' ? 'used' : 'active',
            issuedByUid: data.issuedByUid || '',
            expiresDate: data.expiresDate || '',
            createdAtMs,
          };
        });
        loaded.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setMyVouchers(loaded);
      },
      (error) => {
        logSnapshotError(error, OperationType.LIST, VOUCHERS_COLLECTION);
      }
    );

    return () => {
      unsubLikes();
      unsubVouchers();
    };
  }, [isAuthReady, currentUser]);

  // 4. 관리자 전용: 전체 회원, 탈퇴 회원, 전체 발급 할인권 구독
  useEffect(() => {
    if (!isCurrentUserAdmin) {
      setIsAdminModalOpen(false);
      setAdminMembers([]);
      setWithdrawnMembers([]);
      setAllVouchersAdmin([]);
      return;
    }

    setIsLoadingMembers(true);
    const unsubMembers = onSnapshot(
      collection(db, MEMBERS_COLLECTION),
      (snapshot) => {
        const loaded: MemberProfile[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as {
            uid?: string;
            name?: string;
            nationality?: string;
            firstLoginAt?: Timestamp | null;
          };
          const firstLoginAtMs =
            data.firstLoginAt && typeof data.firstLoginAt.toMillis === 'function'
              ? data.firstLoginAt.toMillis()
              : 0;
          return {
            id: docSnap.id,
            uid: data.uid || docSnap.id,
            name: getSafeDisplayName(data.name, 'Traveler'),
            nationality: data.nationality || 'Global Visitor',
            firstLoginAtMs,
            firstLoginText: formatKoreanDateTime(firstLoginAtMs),
          };
        });
        loaded.sort((a, b) => b.firstLoginAtMs - a.firstLoginAtMs);
        setAdminMembers(loaded);
        setIsLoadingMembers(false);
      },
      (error) => {
        setIsLoadingMembers(false);
        logSnapshotError(error, OperationType.LIST, MEMBERS_COLLECTION);
      }
    );

    const unsubWithdrawn = onSnapshot(
      collection(db, WITHDRAWN_MEMBERS_COLLECTION),
      (snapshot) => {
        const loaded: WithdrawnMemberProfile[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as {
            uid?: string;
            name?: string;
            withdrawnAt?: Timestamp | null;
          };
          const withdrawnAtMs =
            data.withdrawnAt && typeof data.withdrawnAt.toMillis === 'function'
              ? data.withdrawnAt.toMillis()
              : 0;
          return {
            id: docSnap.id,
            uid: data.uid || docSnap.id,
            name: getSafeDisplayName(data.name, 'Traveler'),
            withdrawnAtMs,
            withdrawnText: formatKoreanDateTime(withdrawnAtMs),
          };
        });
        loaded.sort((a, b) => b.withdrawnAtMs - a.withdrawnAtMs);
        setWithdrawnMembers(loaded);
      },
      (error) => {
        logSnapshotError(error, OperationType.LIST, WITHDRAWN_MEMBERS_COLLECTION);
      }
    );

    const unsubAllVouchers = onSnapshot(
      collection(db, VOUCHERS_COLLECTION),
      (snapshot) => {
        const loaded: AttractionVoucher[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data() as {
            reviewId?: string;
            recipientUid?: string;
            recipientName?: string;
            attractionId?: AttractionVoucherId;
            attractionName?: string;
            districtName?: string;
            discountLabel?: string;
            voucherCode?: string;
            status?: 'active' | 'used';
            issuedByUid?: string;
            expiresDate?: string;
            createdAt?: Timestamp | null;
          };
          const createdAtMs =
            data.createdAt && typeof data.createdAt.toMillis === 'function'
              ? data.createdAt.toMillis()
              : 0;
          return {
            id: docSnap.id,
            reviewId: data.reviewId || '',
            recipientUid: data.recipientUid || '',
            recipientName: getSafeDisplayName(data.recipientName, 'Traveler'),
            attractionId: data.attractionId || 'namsan-tower',
            attractionName: data.attractionName || '',
            districtName: data.districtName || '',
            discountLabel: data.discountLabel || '',
            voucherCode: data.voucherCode || '',
            status: data.status === 'used' ? 'used' : 'active',
            issuedByUid: data.issuedByUid || '',
            expiresDate: data.expiresDate || '',
            createdAtMs,
          };
        });
        loaded.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setAllVouchersAdmin(loaded);
      },
      (error) => {
        logSnapshotError(error, OperationType.LIST, VOUCHERS_COLLECTION);
      }
    );

    return () => {
      unsubMembers();
      unsubWithdrawn();
      unsubAllVouchers();
    };
  }, [isCurrentUserAdmin]);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setIsLoggingIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
      showToastMessage('Google 회원 로그인이 완료되었습니다.');
    } catch (error) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError('로그인이 취소되었습니다. 필요할 때 다시 시도해 주세요.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('브라우저에서 로그인 팝업이 차단되었습니다. 팝업 차단을 해제해 주세요.');
      } else {
        setAuthError('Google 로그인 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleSignOut = async () => {
    setAuthError('');
    try {
      setIsAdminModalOpen(false);
      await signOut(auth);
      showToastMessage('로그아웃되었습니다.');
    } catch {
      setAuthError('로그아웃 중 오류가 발생했습니다.');
    }
  };

  const reviewCountsByDistrict = useMemo(() => {
    const counts: Record<string, number> = {};
    reviews.forEach((r) => {
      counts[r.districtId] = (counts[r.districtId] || 0) + 1;
    });
    return counts;
  }, [reviews]);

  const bestReviews = useMemo(
    () => reviews.filter((r) => r.isBestComment),
    [reviews]
  );

  const popularOrBestCount = useMemo(() => {
    const topIds = new Set(
      [...reviews]
        .filter((r) => r.likesCount >= 1)
        .sort((a, b) => b.likesCount - a.likesCount)
        .slice(0, 3)
        .map((r) => r.id)
    );
    return reviews.filter(
      (r) => r.isBestComment || r.likesCount >= 3 || topIds.has(r.id)
    ).length;
  }, [reviews]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDistrictAndScroll = (districtId: string) => {
    setSelectedDistrictId(districtId);
    scrollToSection('district-guide');
  };

  const openWriteReviewModal = (defaultDistrictId?: string) => {
    if (!currentUser) {
      setAuthError('방문 소감글을 작성하려면 먼저 Google 회원가입/로그인을 해 주세요.');
      return;
    }
    const targetDistrict =
      SEOUL_DISTRICTS.find((d) => d.id === (defaultDistrictId || selectedDistrictId)) ||
      SEOUL_DISTRICTS[0];
    setEditingReviewId(null);
    setFormAuthorName(getSafeDisplayName(currentUser.displayName, 'Traveler').slice(0, 40));
    setFormNationality('United States');
    setFormDistrictId(targetDistrict.id);
    setFormPlaceName(
      lang === 'ko'
        ? targetDistrict.spots[0]?.name || targetDistrict.headlinePlace
        : targetDistrict.spots[0]?.nameEn || targetDistrict.headlinePlaceEn
    );
    setFormRating(5);
    setFormContent('');
    setFormError('');
    setIsReviewModalOpen(true);
  };

  const openEditReviewModal = (review: VisitorReview) => {
    setEditingReviewId(review.id);
    setFormAuthorName(review.authorName);
    setFormNationality(review.nationality);
    setFormDistrictId(review.districtId);
    setFormPlaceName(review.placeName);
    setFormRating(review.rating);
    setFormContent(review.content);
    setFormError('');
    setIsReviewModalOpen(true);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !currentUser.emailVerified) {
      setFormError('Google 로그인 후 이용해 주세요.');
      return;
    }

    const trimmedAuthor = formAuthorName.trim();
    const trimmedPlace = formPlaceName.trim();
    const trimmedContent = formContent.trim();
    const matchedDistrict = SEOUL_DISTRICTS.find((d) => d.id === formDistrictId);

    if (!trimmedAuthor || trimmedAuthor.length > 40) {
      setFormError('작성자 닉네임을 1~40자 이내로 입력해 주세요.');
      return;
    }
    if (!matchedDistrict) {
      setFormError('방문한 서울시 구를 선택해 주세요.');
      return;
    }
    if (!trimmedPlace || trimmedPlace.length > 60) {
      setFormError('방문 장소명을 1~60자 이내로 입력해 주세요.');
      return;
    }
    if (trimmedContent.length < 5 || trimmedContent.length > 500) {
      setFormError('방문 소감글은 5자 이상 500자 이하로 작성해 주세요.');
      return;
    }

    setIsSavingReview(true);
    setFormError('');

    try {
      await syncMemberProfile(currentUser, formNationality);

      if (editingReviewId) {
        const docPath = `${REVIEWS_COLLECTION}/${editingReviewId}`;
        try {
          await updateDoc(doc(db, REVIEWS_COLLECTION, editingReviewId), {
            authorName: trimmedAuthor,
            nationality: formNationality.slice(0, 40),
            districtId: matchedDistrict.id,
            districtName: matchedDistrict.nameKo,
            placeName: trimmedPlace,
            rating: formRating,
            content: trimmedContent,
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, docPath);
        }
        showToastMessage('방문 소감글이 수정되었습니다.');
      } else {
        const newRef = doc(collection(db, REVIEWS_COLLECTION));
        const docPath = `${REVIEWS_COLLECTION}/${newRef.id}`;
        try {
          await setDoc(newRef, {
            ownerUid: currentUser.uid,
            ownerName: getSafeDisplayName(currentUser.displayName, 'Traveler').slice(0, 60),
            authorName: trimmedAuthor,
            nationality: formNationality.slice(0, 40),
            districtId: matchedDistrict.id,
            districtName: matchedDistrict.nameKo,
            placeName: trimmedPlace,
            rating: formRating,
            content: trimmedContent,
            likesCount: 0,
            isBestComment: false,
            bestAwardVoucherTitle: '',
            visibility: 'public',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, docPath);
        }
        showToastMessage('소중한 방문 소감글이 등록되었습니다.');
      }

      setSelectedDistrictId(matchedDistrict.id);
      setIsReviewModalOpen(false);
      setEditingReviewId(null);
    } catch (error) {
      setFormError(
        getFriendlyFirestoreErrorMessage(
          error,
          '소감글 저장 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
        )
      );
    } finally {
      setIsSavingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!currentUser) return;
    setDeletingReviewId(reviewId);
    const docPath = `${REVIEWS_COLLECTION}/${reviewId}`;
    try {
      try {
        await deleteDoc(doc(db, REVIEWS_COLLECTION, reviewId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, docPath);
      }
      showToastMessage('소감글이 삭제되었습니다.');
    } catch (error) {
      setAuthError(
        getFriendlyFirestoreErrorMessage(error, '소감글 삭제 권한이 없거나 오류가 발생했습니다.')
      );
    } finally {
      setDeletingReviewId(null);
    }
  };

  const handleToggleLike = async (review: VisitorReview) => {
    if (!currentUser || !currentUser.emailVerified) {
      setAuthError('소감글 추천은 Google 회원가입/로그인 후 이용할 수 있습니다.');
      return;
    }

    setTogglingLikeReviewId(review.id);
    const likeDocId = `${review.id}__${currentUser.uid}`;
    const likeRef = doc(db, REVIEW_LIKES_COLLECTION, likeDocId);
    const reviewRef = doc(db, REVIEWS_COLLECTION, review.id);
    const alreadyLiked = likedReviewIds.has(review.id);

    try {
      const batch = writeBatch(db);
      if (alreadyLiked) {
        batch.delete(likeRef);
        batch.update(reviewRef, {
          likesCount: Math.max(0, review.likesCount - 1),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(likeRef, {
          reviewId: review.id,
          userId: currentUser.uid,
          visibility: 'public',
          createdAt: serverTimestamp(),
        });
        batch.update(reviewRef, {
          likesCount: review.likesCount + 1,
          updatedAt: serverTimestamp(),
        });
      }
      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(
          error,
          OperationType.WRITE,
          `${REVIEWS_COLLECTION}/${review.id}`
        );
      }
    } catch (error) {
      setAuthError(
        getFriendlyFirestoreErrorMessage(error, '추천 처리 중 오류가 발생했습니다.')
      );
    } finally {
      setTogglingLikeReviewId(null);
    }
  };

  const handleIssueBestAward = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCurrentUserAdmin || !currentUser || !awardTargetReview) return;

    const offer = ATTRACTION_VOUCHER_OFFERS.find((o) => o.id === awardAttractionId);
    if (!offer) return;

    setIsIssuingAward(true);
    setAwardError('');

    const voucherId = `v_${awardTargetReview.id}`;
    const voucherRef = doc(db, VOUCHERS_COLLECTION, voucherId);
    const reviewRef = doc(db, REVIEWS_COLLECTION, awardTargetReview.id);
    const voucherTitle = `${offer.name} ${offer.discountLabel}`;

    try {
      const existingVoucherSnap = await getDoc(voucherRef);
      const batch = writeBatch(db);

      batch.update(reviewRef, {
        isBestComment: true,
        bestAwardVoucherTitle: voucherTitle.slice(0, 80),
        updatedAt: serverTimestamp(),
      });

      if (existingVoucherSnap.exists()) {
        batch.update(voucherRef, {
          attractionId: offer.id,
          attractionName: offer.name,
          districtName: offer.districtName,
          discountLabel: offer.discountLabel,
          status: 'active',
          expiresDate: getFutureDateString(60),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(voucherRef, {
          reviewId: awardTargetReview.id,
          recipientUid: awardTargetReview.ownerUid,
          recipientName: awardTargetReview.authorName.slice(0, 60),
          attractionId: offer.id,
          attractionName: offer.name,
          districtName: offer.districtName,
          discountLabel: offer.discountLabel,
          voucherCode: generateVoucherCode(offer.id),
          status: 'active',
          issuedByUid: currentUser.uid,
          expiresDate: getFutureDateString(60),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `${VOUCHERS_COLLECTION}/${voucherId}`);
      }

      showToastMessage(`${awardTargetReview.authorName}님께 ${voucherTitle}을(를) 발급했습니다.`);
      setAwardTargetReview(null);
    } catch (error) {
      setAwardError(
        getFriendlyFirestoreErrorMessage(error, '베스트 선정 및 할인권 발급 중 오류가 발생했습니다.')
      );
    } finally {
      setIsIssuingAward(false);
    }
  };

  const handleRevokeBestAward = async () => {
    if (!isCurrentUserAdmin || !awardTargetReview) return;
    setIsIssuingAward(true);
    setAwardError('');
    const reviewRef = doc(db, REVIEWS_COLLECTION, awardTargetReview.id);
    const voucherId = `v_${awardTargetReview.id}`;
    const voucherRef = doc(db, VOUCHERS_COLLECTION, voucherId);

    try {
      const batch = writeBatch(db);
      batch.update(reviewRef, {
        isBestComment: false,
        bestAwardVoucherTitle: '',
        updatedAt: serverTimestamp(),
      });
      const existingVoucherSnap = await getDoc(voucherRef);
      if (existingVoucherSnap.exists()) {
        batch.delete(voucherRef);
      }
      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `${REVIEWS_COLLECTION}/${awardTargetReview.id}`);
      }
      showToastMessage('베스트 선정 및 할인권 발급이 해제되었습니다.');
      setAwardTargetReview(null);
    } catch (error) {
      setAwardError(
        getFriendlyFirestoreErrorMessage(error, '베스트 선정 해제 중 오류가 발생했습니다.')
      );
    } finally {
      setIsIssuingAward(false);
    }
  };

  const handleRedeemVoucher = async (voucherId: string) => {
    if (!currentUser) return;
    setRedeemingVoucherId(voucherId);
    const voucherPath = `${VOUCHERS_COLLECTION}/${voucherId}`;
    try {
      try {
        await updateDoc(doc(db, VOUCHERS_COLLECTION, voucherId), {
          status: 'used',
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, voucherPath);
      }
      showToastMessage('할인권이 현장 사용 완료로 처리되었습니다.');
    } catch (error) {
      setAuthError(
        getFriendlyFirestoreErrorMessage(error, '할인권 사용 처리 중 오류가 발생했습니다.')
      );
    } finally {
      setRedeemingVoucherId(null);
    }
  };

  const handleWithdrawMember = async (member: MemberProfile) => {
    if (!isCurrentUserAdmin || !currentUser || member.uid === currentUser.uid) return;
    setAdminActionBusyId(member.uid);
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, WITHDRAWN_MEMBERS_COLLECTION, member.uid), {
        uid: member.uid,
        name: member.name.slice(0, 60),
        withdrawnAt: serverTimestamp(),
        withdrawnByUid: currentUser.uid,
      });
      batch.delete(doc(db, MEMBERS_COLLECTION, member.uid));
      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `${MEMBERS_COLLECTION}/${member.uid}`);
      }
      showToastMessage(`${member.name} 회원을 이용 제한 처리했습니다.`);
    } catch (error) {
      setAuthError(getFriendlyFirestoreErrorMessage(error, '회원 처리 중 오류가 발생했습니다.'));
    } finally {
      setAdminActionBusyId(null);
    }
  };

  const handleRestoreMember = async (member: WithdrawnMemberProfile) => {
    if (!isCurrentUserAdmin) return;
    setAdminActionBusyId(member.uid);
    try {
      try {
        await deleteDoc(doc(db, WITHDRAWN_MEMBERS_COLLECTION, member.uid));
      } catch (error) {
        handleFirestoreError(
          error,
          OperationType.DELETE,
          `${WITHDRAWN_MEMBERS_COLLECTION}/${member.uid}`
        );
      }
      showToastMessage(`${member.name} 회원의 제한이 해제되었습니다.`);
    } catch (error) {
      setAuthError(getFriendlyFirestoreErrorMessage(error, '회원 복구 중 오류가 발생했습니다.'));
    } finally {
      setAdminActionBusyId(null);
    }
  };

  const handleAdminToggleVoucherStatus = async (voucher: AttractionVoucher) => {
    if (!isCurrentUserAdmin) return;
    setAdminActionBusyId(voucher.id);
    const nextStatus = voucher.status === 'active' ? 'used' : 'active';
    const voucherPath = `${VOUCHERS_COLLECTION}/${voucher.id}`;
    try {
      try {
        await updateDoc(doc(db, VOUCHERS_COLLECTION, voucher.id), {
          status: nextStatus,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, voucherPath);
      }
      showToastMessage(
        nextStatus === 'used'
          ? `${voucher.recipientName}님의 할인권을 사용 완료 처리했습니다.`
          : `${voucher.recipientName}님의 할인권을 사용 가능 상태로 복구했습니다.`
      );
    } catch (error) {
      setAuthError(
        getFriendlyFirestoreErrorMessage(error, '할인권 상태 변경 중 오류가 발생했습니다.')
      );
    } finally {
      setAdminActionBusyId(null);
    }
  };

  const handleAdminRevokeVoucher = async (voucher: AttractionVoucher) => {
    if (!isCurrentUserAdmin) return;
    setAdminActionBusyId(voucher.id);
    const voucherRef = doc(db, VOUCHERS_COLLECTION, voucher.id);
    try {
      const batch = writeBatch(db);
      batch.delete(voucherRef);
      if (voucher.reviewId) {
        const reviewRef = doc(db, REVIEWS_COLLECTION, voucher.reviewId);
        const reviewSnap = await getDoc(reviewRef);
        if (reviewSnap.exists()) {
          batch.update(reviewRef, {
            isBestComment: false,
            bestAwardVoucherTitle: '',
            updatedAt: serverTimestamp(),
          });
        }
      }
      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `${VOUCHERS_COLLECTION}/${voucher.id}`);
      }
      showToastMessage(`${voucher.recipientName}님의 할인권 발급을 취소했습니다.`);
    } catch (error) {
      setAuthError(
        getFriendlyFirestoreErrorMessage(error, '할인권 발급 취소 중 오류가 발생했습니다.')
      );
    } finally {
      setAdminActionBusyId(null);
    }
  };

  const modalDistrictObj: SeoulDistrict =
    SEOUL_DISTRICTS.find((d) => d.id === formDistrictId) || SEOUL_DISTRICTS[0];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#111827] pb-16">
      {/* 상단 피드백 토스트 */}
      {statusMessage && (
        <div
          role="status"
          className="fixed top-4 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-md z-50 bg-[#111827] text-white px-4 py-3 rounded-2xl shadow-xl border border-[#334155] flex items-center justify-between gap-3 text-sm font-semibold"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Check className="w-4 h-4 text-[#34D399] shrink-0" />
            <span>{statusMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage('')}
            aria-label="안내 닫기"
            className="text-[#CBD5E1] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {authError && (
        <div
          role="alert"
          className="fixed top-4 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-lg z-50 bg-[#FEF2F2] text-[#991B1B] px-4 py-3 rounded-2xl shadow-xl border border-[#FECACA] flex items-center justify-between gap-3 text-sm font-semibold"
        >
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{authError}</span>
          </div>
          <button
            type="button"
            onClick={() => setAuthError('')}
            aria-label="오류 알림 닫기"
            className="text-[#991B1B] hover:opacity-75 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ===================================================================== */}
      {/* Top Bar (Strict 3-Zone Contract: Brand Wordmark — Nav Links — Primary CTA) */}
      {/* ===================================================================== */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#DDE3EC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg sm:text-xl font-extrabold tracking-tight text-[#111827] whitespace-nowrap shrink-0"
          >
            Seoul Spots
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#4B5563]">
            <a
              href="#rotating-showcase"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('rotating-showcase');
              }}
              className="hover:text-[#111827] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navShowcase}
            </a>
            <a
              href="#district-guide"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('district-guide');
              }}
              className="hover:text-[#111827] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navDistricts}
            </a>
            <a
              href="#visitor-reviews"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('visitor-reviews');
              }}
              className="hover:text-[#111827] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navReviews}
            </a>
            <a
              href="#best-promotion"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('best-promotion');
              }}
              className="hover:text-[#111827] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navPromotion}
            </a>
          </nav>

          {/* Zone 3: Primary Action (Google 회원가입 / 로그인) */}
          <div className="flex items-center gap-2 shrink-0">
            {isAuthReady && currentUser ? (
              <div className="flex items-center gap-2">
                {isCurrentUserAdmin && (
                  <button
                    type="button"
                    onClick={() => setIsAdminModalOpen(true)}
                    className="h-9 px-3 rounded-xl bg-[#111827] hover:bg-[#1F2937] text-[#FDE68A] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FBBF24]" />
                    <span>{t.adminManage}</span>
                  </button>
                )}
                <span className="hidden sm:inline text-xs font-bold text-[#111827] max-w-[120px] truncate">
                  {getSafeDisplayName(currentUser.displayName, 'Traveler')}
                </span>
                <button
                  type="button"
                  onClick={handleGoogleSignOut}
                  className="h-9 px-3 rounded-xl bg-[#F7F8FA] hover:bg-[#EEF1F5] border border-[#DDE3EC] text-[#111827] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t.signOut}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isLoggingIn}
                className="h-10 px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4" />
                )}
                <span>{t.signUpGoogle}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-6 space-y-6 sm:space-y-8">
        {/* =================================================================== */}
        {/* 다국어 전환 바 (한글 / English / 中文 / 日本語) */}
        {/* =================================================================== */}
        <section
          aria-label={t.languageLabel}
          className="bg-white border border-[#DDE3EC] rounded-2xl px-4 py-2.5 shadow-2xs flex flex-wrap items-center justify-between gap-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#374151]">
            <Globe className="w-4 h-4 text-[#1D4ED8] shrink-0" />
            <span>{t.languageLabel}</span>
          </div>

          <div
            role="group"
            aria-label={t.languageLabel}
            className="flex flex-wrap items-center gap-1.5"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isSelected = lang === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => setLang(option.code)}
                  aria-pressed={isSelected}
                  className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#111827] text-white shadow-xs'
                      : 'bg-[#F7F8FA] hover:bg-[#EEF2FF] text-[#374151] border border-[#DDE3EC]'
                  }`}
                >
                  {option.nativeLabel}
                </button>
              );
            })}
          </div>
        </section>

        {/* =================================================================== */}
        {/* Hero Split + Full-Width KPI Strip */}
        {/* =================================================================== */}
        <section className="space-y-4">
          <div className="bg-white border border-[#DDE3EC] rounded-3xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold text-[#1D4ED8]">
                  {t.heroEyebrow}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827] leading-[1.15] text-balance">
                  {t.heroTitle}
                </h1>
                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-2xl">
                  {t.heroDesc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    currentUser ? openWriteReviewModal() : void handleGoogleSignIn()
                  }
                  className="h-12 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm sm:text-base font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <MessageSquarePlus className="w-4 h-4 shrink-0" />
                  <span>
                    {currentUser ? t.heroPrimaryWrite : t.heroPrimaryJoin}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('best-promotion')}
                  className="h-12 px-5 rounded-xl bg-[#F7F8FA] hover:bg-[#EEF1F5] border border-[#DDE3EC] text-[#111827] text-sm sm:text-base font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Ticket className="w-4 h-4 text-[#D97706] shrink-0" />
                  <span>{t.heroSecondaryPromo}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#0F172A]">
              {!heroImgFailed ? (
                <img
                  src={SEOUL_HERO_IMAGE}
                  alt={t.heroCaptionTitle}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0F172A] to-[#1D4ED8] flex items-center justify-center p-6 text-white">
                  <Compass className="w-12 h-12 text-[#FBBF24]" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                <p className="text-xs font-medium text-[#E2E8F0]">
                  {t.heroCaptionSub}
                </p>
                <p className="text-lg font-bold">
                  {t.heroCaptionTitle}
                </p>
              </div>
            </div>
          </div>

          {/* 4-Column Summary Strip below Hero */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white border border-[#DDE3EC] rounded-2xl p-4">
              <p className="text-xs font-medium text-[#6B7280]">{t.kpiDistrictsLabel}</p>
              <p className="text-2xl font-extrabold text-[#111827] tabular-nums mt-1">
                {t.kpiDistrictsValue}
              </p>
            </div>
            <div className="bg-white border border-[#DDE3EC] rounded-2xl p-4">
              <p className="text-xs font-medium text-[#6B7280]">{t.kpiReviewsLabel}</p>
              <p className="text-2xl font-extrabold text-[#1D4ED8] tabular-nums mt-1">
                {reviews.length}{t.countSuffix}
              </p>
            </div>
            <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-4 text-white">
              <p className="text-xs font-medium text-[#93C5FD]">{t.kpiPopularLabel}</p>
              <p className="text-2xl font-extrabold text-white tabular-nums mt-1">
                {popularOrBestCount}{t.countSuffix}
              </p>
            </div>
            <div className="bg-white border border-[#DDE3EC] rounded-2xl p-4">
              <p className="text-xs font-medium text-[#6B7280]">{t.kpiVouchersLabel}</p>
              <p className="text-2xl font-extrabold text-[#D97706] tabular-nums mt-1">
                {t.kpiVouchersValue}
              </p>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 홈페이지 중앙: 서울시 각 구별 인기 장소 좌우 회전 애니메이션 */}
        {/* =================================================================== */}
        <DistrictRotatingShowcase
          lang={lang}
          selectedDistrictId={selectedDistrictId}
          onSelectDistrict={handleSelectDistrictAndScroll}
          reviewCountsByDistrict={reviewCountsByDistrict}
        />

        {/* =================================================================== */}
        {/* 서울시 25개 구별 인기 장소 안내 */}
        {/* =================================================================== */}
        <DistrictDirectorySection
          lang={lang}
          selectedDistrictId={selectedDistrictId}
          onSelectDistrict={(id) => setSelectedDistrictId(id)}
          onWriteReviewForDistrict={(district) => openWriteReviewModal(district.id)}
          onFilterReviewsByDistrict={(districtId) => {
            setReviewDistrictFilterId(districtId);
            scrollToSection('visitor-reviews');
          }}
          reviewCountsByDistrict={reviewCountsByDistrict}
        />

        {/* =================================================================== */}
        {/* 방문지 외국인 소감글 게시판 (인기글 명암처리) */}
        {/* =================================================================== */}
        <VisitorReviewsSection
          lang={lang}
          reviews={reviews}
          isLoadingReviews={isLoadingReviews}
          reviewsError={reviewsError}
          currentUser={currentUser}
          isCurrentUserAdmin={isCurrentUserAdmin}
          isLoggingIn={isLoggingIn}
          likedReviewIds={likedReviewIds}
          togglingLikeReviewId={togglingLikeReviewId}
          deletingReviewId={deletingReviewId}
          districtFilterId={reviewDistrictFilterId}
          onChangeDistrictFilter={setReviewDistrictFilterId}
          onGoogleSignIn={() => void handleGoogleSignIn()}
          onOpenWriteModal={(districtId) => openWriteReviewModal(districtId)}
          onOpenEditModal={(review) => openEditReviewModal(review)}
          onDeleteReview={(id) => void handleDeleteReview(id)}
          onToggleLike={(review) => void handleToggleLike(review)}
          onOpenAwardModal={(review) => {
            setAwardTargetReview(review);
            setAwardError('');
          }}
        />

        {/* =================================================================== */}
        {/* 베스트 댓글 선정 외국인 인기 방문지 할인권 프로모션 */}
        {/* =================================================================== */}
        <BestPromoSection
          lang={lang}
          bestReviews={bestReviews}
          myVouchers={myVouchers}
          allVouchersAdmin={allVouchersAdmin}
          currentUser={currentUser}
          isCurrentUserAdmin={isCurrentUserAdmin}
          isLoggingIn={isLoggingIn}
          redeemingVoucherId={redeemingVoucherId}
          onGoogleSignIn={() => void handleGoogleSignIn()}
          onOpenWriteModal={() => openWriteReviewModal()}
          onSelectDistrict={handleSelectDistrictAndScroll}
          onRedeemVoucher={(voucherId) => void handleRedeemVoucher(voucherId)}
          onOpenAdminVoucherDrawer={() => setIsAdminModalOpen(true)}
        />
      </main>

      <footer className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 text-xs text-[#6B7280] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="font-semibold text-[#374151]">
          {t.footerLeft}
        </span>
        <span>
          {t.footerRight}
        </span>
      </footer>

      {/* ===================================================================== */}
      {/* 방문 소감글 작성 / 수정 모달 */}
      {/* ===================================================================== */}
      {isReviewModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isSavingReview) {
              setIsReviewModalOpen(false);
            }
          }}
        >
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border border-[#DDE3EC] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-[#EEF1F5] flex items-center justify-between gap-3">
              <div>
                <h3 id="review-modal-title" className="text-lg font-extrabold text-[#111827]">
                  {editingReviewId ? t.modalReviewEditTitle : t.modalReviewCreateTitle}
                </h3>
                <p className="text-xs text-[#6B7280]">
                  {t.modalReviewSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsReviewModalOpen(false)}
                aria-label={t.cancelBtn}
                className="w-9 h-9 rounded-xl bg-[#F7F8FA] hover:bg-[#EEF1F5] flex items-center justify-center text-[#374151] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => void handleSaveReview(e)} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label htmlFor="review-author" className="block text-xs font-bold text-[#111827]">
                    {t.fieldAuthor}
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    maxLength={40}
                    value={formAuthorName}
                    onChange={(e) => setFormAuthorName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] focus:border-[#1D4ED8] focus:bg-white focus:outline-none text-sm font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="review-nationality" className="block text-xs font-bold text-[#111827]">
                    {t.fieldNationality}
                  </label>
                  <select
                    id="review-nationality"
                    value={formNationality}
                    onChange={(e) => setFormNationality(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] focus:border-[#1D4ED8] focus:bg-white focus:outline-none text-sm font-medium"
                  >
                    {NATIONALITY_OPTIONS.map((nat) => (
                      <option key={nat} value={nat}>
                        {nat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label htmlFor="review-district" className="block text-xs font-bold text-[#111827]">
                    {t.fieldDistrict}
                  </label>
                  <select
                    id="review-district"
                    value={formDistrictId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setFormDistrictId(nextId);
                      const nextDistrict = SEOUL_DISTRICTS.find((d) => d.id === nextId);
                      if (nextDistrict?.spots[0]) {
                        setFormPlaceName(
                          lang === 'ko'
                            ? nextDistrict.spots[0].name
                            : nextDistrict.spots[0].nameEn
                        );
                      }
                    }}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] focus:border-[#1D4ED8] focus:bg-white focus:outline-none text-sm font-medium"
                  >
                    {SEOUL_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {getDistrictLocalizedName(d, lang)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="review-place" className="block text-xs font-bold text-[#111827]">
                    {t.fieldPlace}
                  </label>
                  <input
                    id="review-place"
                    type="text"
                    maxLength={60}
                    value={formPlaceName}
                    onChange={(e) => setFormPlaceName(e.target.value)}
                    placeholder={t.fieldPlace}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] focus:border-[#1D4ED8] focus:bg-white focus:outline-none text-sm font-medium"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-[#6B7280] mr-1">
                  {getDistrictLocalizedName(modalDistrictObj, lang)} · {t.quickPlaceLabel}
                </span>
                {modalDistrictObj.spots.map((spot) => {
                  const displaySpotName = lang === 'ko' ? spot.name : spot.nameEn;
                  return (
                    <button
                      key={spot.name}
                      type="button"
                      onClick={() => setFormPlaceName(displaySpotName)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        formPlaceName === displaySpotName || formPlaceName === spot.name
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-[#F7F8FA] text-[#374151] border-[#DDE3EC] hover:bg-[#EEF2FF]'
                      }`}
                    >
                      {displaySpotName}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-bold text-[#111827]">{t.fieldRating}</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setFormRating(starVal)}
                      aria-label={`${starVal}`}
                      className={`h-10 px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        formRating === starVal
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-[#F7F8FA] text-[#374151] border-[#DDE3EC]'
                      }`}
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          starVal <= formRating
                            ? 'fill-[#F59E0B] text-[#F59E0B]'
                            : 'text-[#9CA3AF]'
                        }`}
                      />
                      <span className="tabular-nums">{starVal}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="review-content" className="block text-xs font-bold text-[#111827]">
                    {t.fieldContent}
                  </label>
                  <span className="text-[11px] font-medium text-[#6B7280] tabular-nums">
                    {formContent.length} / 500
                  </span>
                </div>
                <textarea
                  id="review-content"
                  rows={4}
                  maxLength={500}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder={t.contentPlaceholder}
                  className="w-full p-3.5 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] focus:border-[#1D4ED8] focus:bg-white focus:outline-none text-sm leading-relaxed"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-semibold text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 rounded-xl">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  disabled={isSavingReview}
                  className="h-11 px-4 rounded-xl bg-[#F7F8FA] hover:bg-[#EEF1F5] border border-[#DDE3EC] text-sm font-semibold text-[#374151] cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={isSavingReview}
                  className="h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {isSavingReview && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{editingReviewId ? t.saveEditBtn : t.publishReviewBtn}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 관리자 전용: 베스트 댓글 선정 & 할인권 발급 모달 */}
      {/* ===================================================================== */}
      {isCurrentUserAdmin && awardTargetReview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="award-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isIssuingAward) {
              setAwardTargetReview(null);
            }
          }}
        >
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border border-[#DDE3EC] shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#EEF1F5] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#D97706]" />
                <h3 id="award-modal-title" className="text-lg font-extrabold text-[#111827]">
                  베스트 댓글 선정 및 할인권 발급
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAwardTargetReview(null)}
                aria-label="닫기"
                className="w-9 h-9 rounded-xl bg-[#F7F8FA] hover:bg-[#EEF1F5] flex items-center justify-center text-[#374151] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => void handleIssueBestAward(e)} className="p-6 space-y-4">
              <div className="rounded-2xl bg-[#0F172A] text-white p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#FBBF24]">
                  {awardTargetReview.authorName} · {awardTargetReview.nationality} ·{' '}
                  {awardTargetReview.districtName} {awardTargetReview.placeName}
                </p>
                <p className="text-sm text-[#E5E7EB] leading-relaxed">
                  {awardTargetReview.content}
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#111827]">
                  제공할 서울 인기 방문지 할인권 선택
                </label>
                <div className="space-y-2">
                  {ATTRACTION_VOUCHER_OFFERS.map((offer) => (
                    <label
                      key={offer.id}
                      className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        awardAttractionId === offer.id
                          ? 'bg-[#EEF2FF] border-[#1D4ED8]'
                          : 'bg-[#F7F8FA] border-[#DDE3EC] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="awardAttraction"
                          value={offer.id}
                          checked={awardAttractionId === offer.id}
                          onChange={() => setAwardAttractionId(offer.id)}
                          className="accent-[#1D4ED8]"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#111827]">{offer.name}</p>
                          <p className="text-xs text-[#4B5563]">
                            {offer.districtName} · {offer.regularPrice}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#1D4ED8] whitespace-nowrap">
                        {offer.discountLabel}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {awardError && (
                <p role="alert" className="text-xs font-semibold text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5 rounded-xl">
                  {awardError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                {awardTargetReview.isBestComment ? (
                  <button
                    type="button"
                    onClick={() => void handleRevokeBestAward()}
                    disabled={isIssuingAward}
                    className="h-11 px-4 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#991B1B] text-xs font-semibold cursor-pointer"
                  >
                    베스트 선정 해제
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAwardTargetReview(null)}
                    disabled={isIssuingAward}
                    className="h-11 px-4 rounded-xl bg-[#F7F8FA] border border-[#DDE3EC] text-sm font-semibold text-[#374151] cursor-pointer"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    disabled={isIssuingAward}
                    className="h-11 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isIssuingAward && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>할인권 발급 & 베스트 확정</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 관리자 전용: 회원 · 게시글 · 할인권 발급 현황 통합 관리 모달 (eprotor@gmail.com 전용) */}
      {/* ===================================================================== */}
      {isCurrentUserAdmin && currentUser && (
        <AdminDashboardModal
          isOpen={isAdminModalOpen}
          lang={lang}
          adminEmail={ADMIN_EMAIL}
          currentUserUid={currentUser.uid}
          reviews={reviews}
          allVouchers={allVouchersAdmin}
          members={adminMembers}
          withdrawnMembers={withdrawnMembers}
          isLoadingMembers={isLoadingMembers}
          busyActionId={adminActionBusyId || deletingReviewId}
          onClose={() => setIsAdminModalOpen(false)}
          onOpenAwardModal={(review) => {
            setAwardTargetReview(review);
            setAwardError('');
          }}
          onOpenEditReview={(review) => openEditReviewModal(review)}
          onDeleteReview={(reviewId) => void handleDeleteReview(reviewId)}
          onToggleVoucherStatus={(voucher) => void handleAdminToggleVoucherStatus(voucher)}
          onRevokeVoucher={(voucher) => void handleAdminRevokeVoucher(voucher)}
          onWithdrawMember={(member) => void handleWithdrawMember(member)}
          onRestoreMember={(member) => void handleRestoreMember(member)}
        />
      )}
    </div>
  );
}
