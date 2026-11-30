import type { AttractionVoucherId, SeoulDistrict, SeoulRegionGroup } from '../data/seoulDistricts';

export type AppLanguage = 'ko' | 'en' | 'zh' | 'ja';

export const LANGUAGE_OPTIONS: {
  code: AppLanguage;
  label: string;
  nativeLabel: string;
}[] = [
  { code: 'ko', label: '한국어', nativeLabel: '한국어' },
  { code: 'en', label: '영어', nativeLabel: 'English' },
  { code: 'zh', label: '중국어', nativeLabel: '中文' },
  { code: 'ja', label: '일어', nativeLabel: '日本語' },
];

export const DISTRICT_LOCALIZED_NAMES: Record<
  string,
  { ko: string; en: string; zh: string; ja: string }
> = {
  jongno: { ko: '종로구', en: 'Jongno-gu', zh: '钟路区', ja: '鍾路区' },
  jung: { ko: '중구', en: 'Jung-gu', zh: '中区', ja: '中区' },
  songpa: { ko: '송파구', en: 'Songpa-gu', zh: '松坡区', ja: '松坡区' },
  mapo: { ko: '마포구', en: 'Mapo-gu', zh: '麻浦区', ja: '麻浦区' },
  yongsan: { ko: '용산구', en: 'Yongsan-gu', zh: '龙山区', ja: '龍山区' },
  gangnam: { ko: '강남구', en: 'Gangnam-gu', zh: '江南区', ja: '江南区' },
  seongdong: { ko: '성동구', en: 'Seongdong-gu', zh: '城东区', ja: '城東区' },
  yeongdeungpo: { ko: '영등포구', en: 'Yeongdeungpo-gu', zh: '永登浦区', ja: '永登浦区' },
  seocho: { ko: '서초구', en: 'Seocho-gu', zh: '瑞草区', ja: '瑞草区' },
  seodaemun: { ko: '서대문구', en: 'Seodaemun-gu', zh: '西大门区', ja: '西大門区' },
  gwangjin: { ko: '광진구', en: 'Gwangjin-gu', zh: '广津区', ja: '広津区' },
  dongdaemun: { ko: '동대문구', en: 'Dongdaemun-gu', zh: '东大门区', ja: '東大門区' },
  seongbuk: { ko: '성북구', en: 'Seongbuk-gu', zh: '城北区', ja: '城北区' },
  eunpyeong: { ko: '은평구', en: 'Eunpyeong-gu', zh: '恩平区', ja: '恩平区' },
  gangbuk: { ko: '강북구', en: 'Gangbuk-gu', zh: '江北区', ja: '江北区' },
  dobong: { ko: '도봉구', en: 'Dobong-gu', zh: '道峰区', ja: '道峰区' },
  nowon: { ko: '노원구', en: 'Nowon-gu', zh: '芦原区', ja: '芦原区' },
  jungnang: { ko: '중랑구', en: 'Jungnang-gu', zh: '中浪区', ja: '中浪区' },
  dongjak: { ko: '동작구', en: 'Dongjak-gu', zh: '铜雀区', ja: '銅雀区' },
  gwanak: { ko: '관악구', en: 'Gwanak-gu', zh: '冠岳区', ja: '冠岳区' },
  gangdong: { ko: '강동구', en: 'Gangdong-gu', zh: '江东区', ja: '江東区' },
  gangseo: { ko: '강서구', en: 'Gangseo-gu', zh: '江西区', ja: '江西区' },
  yangcheon: { ko: '양천구', en: 'Yangcheon-gu', zh: '阳川区', ja: '陽川区' },
  guro: { ko: '구로구', en: 'Guro-gu', zh: '九老区', ja: '九老区' },
  geumcheon: { ko: '금천구', en: 'Geumcheon-gu', zh: '衿川区', ja: '衿川区' },
};

export const REGION_LOCALIZED_LABELS: Record<
  SeoulRegionGroup,
  { ko: string; en: string; zh: string; ja: string }
> = {
  전체: { ko: '전체', en: 'All', zh: '全部', ja: 'すべて' },
  '도심·고궁권': {
    ko: '도심·고궁권',
    en: 'Historic Center',
    zh: '中心·古宫圈',
    ja: '都心・古宮エリア',
  },
  '강남·잠실권': {
    ko: '강남·잠실권',
    en: 'Gangnam & Jamsil',
    zh: '江南·蚕室圈',
    ja: '江南・蚕室エリア',
  },
  '한강·트렌드권': {
    ko: '한강·트렌드권',
    en: 'Hangang & Trends',
    zh: '汉江·潮流圈',
    ja: '漢江・トレンドエリア',
  },
  '북부·자연권': {
    ko: '북부·자연권',
    en: 'North & Nature',
    zh: '北部·自然圈',
    ja: '北部・自然エリア',
  },
};

export const ATTRACTION_LOCALIZED: Record<
  AttractionVoucherId,
  {
    name: Record<AppLanguage, string>;
    discountLabel: Record<AppLanguage, string>;
    benefitSummary: Record<AppLanguage, string>;
  }
> = {
  'namsan-tower': {
    name: {
      ko: 'N서울타워(남산타워) 전망대',
      en: 'N Seoul Tower Observatory',
      zh: 'N首尔塔（南山塔）观景台',
      ja: 'Nソウルタワー（南山タワー）展望台',
    },
    discountLabel: {
      ko: '30% 할인권',
      en: '30% Off',
      zh: '7折优惠券',
      ja: '30%割引券',
    },
    benefitSummary: {
      ko: '전망대 입장권 30% 할인 + 야경 포토존 우선 입장 안내',
      en: '30% off observatory ticket & evening photo-zone guide',
      zh: '观景台门票7折优惠 + 夜景拍照区优先入场指南',
      ja: '展望台入場券30%割引＋夜景フォトゾーン優先案内',
    },
  },
  'lotte-tower': {
    name: {
      ko: '롯데월드타워 서울스카이',
      en: 'Lotte World Tower Seoul Sky',
      zh: '乐天世界大厦 Seoul Sky',
      ja: 'ロッテワールドタワー ソウルスカイ',
    },
    discountLabel: {
      ko: '25% 할인권',
      en: '25% Off',
      zh: '7.5折优惠券',
      ja: '25%割引券',
    },
    benefitSummary: {
      ko: '117~123층 서울스카이 전망대 25% 할인 (스카이데크 포함)',
      en: '25% off floors 117–123 Seoul Sky Observatory & Sky Deck',
      zh: '117~123层Seoul Sky观景台7.5折（含透明玻璃栈道）',
      ja: '117〜123階ソウルスカイ展望台25%割引（スカイデッキ含む）',
    },
  },
  'lotte-world': {
    name: {
      ko: '롯데월드 어드벤처',
      en: 'Lotte World Adventure',
      zh: '乐天世界冒险乐园',
      ja: 'ロッテワールド・アドベンチャー',
    },
    discountLabel: {
      ko: '35% 할인권',
      en: '35% Off',
      zh: '6.5折优惠券',
      ja: '35%割引券',
    },
    benefitSummary: {
      ko: '실내 어드벤처 및 매직아일랜드 종일권 35% 외국인 특별 할인',
      en: '35% foreigner pass discount for Indoor Adventure & Magic Island',
      zh: '室内冒险乐园与魔幻岛全天通票外国人专享6.5折',
      ja: '屋内アドベンチャー＆マジックアイランド1日券35%外国人特別割引',
    },
  },
  'gyeongbokgung-hanbok': {
    name: {
      ko: '경복궁 한복 체험 & 투어 패스',
      en: 'Gyeongbokgung Hanbok Pass',
      zh: '景福宫韩服体验通票',
      ja: '景福宮韓服体験＆ツアーパス',
    },
    discountLabel: {
      ko: '20% 할인권',
      en: '20% Off',
      zh: '8折优惠券',
      ja: '20%割引券',
    },
    benefitSummary: {
      ko: '프리미엄 한복 4시간 대여 + 헤어 스타일링 패키지 20% 할인',
      en: '20% off 4-hour premium Hanbok rental + hair styling package',
      zh: '高级韩服4小时租赁 + 盘发造型套餐8折优惠',
      ja: 'プレミアム韓服4時間レンタル＋ヘアセット20%割引',
    },
  },
};

export interface UiTranslation {
  navShowcase: string;
  navDistricts: string;
  navReviews: string;
  navPromotion: string;
  languageLabel: string;
  signUpGoogle: string;
  signOut: string;
  adminManage: string;
  heroEyebrow: string;
  heroTitle: string;
  heroDesc: string;
  heroPrimaryWrite: string;
  heroPrimaryJoin: string;
  heroSecondaryPromo: string;
  heroCaptionSub: string;
  heroCaptionTitle: string;
  kpiDistrictsLabel: string;
  kpiDistrictsValue: string;
  kpiReviewsLabel: string;
  kpiPopularLabel: string;
  kpiVouchersLabel: string;
  kpiVouchersValue: string;
  countSuffix: string;
  showcaseEyebrow: string;
  showcaseTitle: string;
  showcaseDesc: string;
  rotateLeft: string;
  rotateRight: string;
  pause: string;
  autoRotate: string;
  reviewsLabel: string;
  viewDetail: string;
  moveCenter: string;
  viewDistrictActionSuffix: string;
  dirEyebrow: string;
  dirTitle: string;
  dirDesc: string;
  searchPlaceholder: string;
  emptySearch: string;
  popularSpotsBadge: string;
  registeredReviewsLabel: string;
  writeForDistrictSuffix: string;
  filterByDistrictSuffix: string;
  popularSuffix: string;
  revEyebrow: string;
  revTitle: string;
  revDesc: string;
  joinAndWrite: string;
  writeReviewBtn: string;
  legendDark: string;
  legendLight: string;
  allDistrictsOption: string;
  filterAll: string;
  filterPopularOnly: string;
  sortLabel: string;
  sortPopular: string;
  sortRating: string;
  sortRecent: string;
  loadingReviews: string;
  emptyReviews: string;
  writeFirstReview: string;
  joinToWrite: string;
  badgeBest: string;
  badgePopular: string;
  badgeNormal: string;
  voucherProvidedLabel: string;
  likeBtn: string;
  bestManageBtn: string;
  bestSelectBtn: string;
  editBtn: string;
  deleteBtn: string;
  promoEyebrow: string;
  promoTitle: string;
  promoDesc: string;
  adminVoucherManage: string;
  tryBestBtn: string;
  joinPromoBtn: string;
  viewDistrictArrowSuffix: string;
  myVouchersTitle: string;
  voucherGuideNote: string;
  statusActive: string;
  statusUsed: string;
  copyCode: string;
  copied: string;
  expiresPrefix: string;
  expiresSuffix: string;
  markUsedBtn: string;
  processing: string;
  bestHallTitle: string;
  bestHallNote: string;
  noBestYet: string;
  awardReceivedLabel: string;
  footerLeft: string;
  footerRight: string;
  modalReviewEditTitle: string;
  modalReviewCreateTitle: string;
  modalReviewSub: string;
  fieldAuthor: string;
  fieldNationality: string;
  fieldDistrict: string;
  fieldPlace: string;
  quickPlaceLabel: string;
  fieldRating: string;
  fieldContent: string;
  contentPlaceholder: string;
  cancelBtn: string;
  saveEditBtn: string;
  publishReviewBtn: string;
}

export const UI_TRANSLATIONS: Record<AppLanguage, UiTranslation> = {
  ko: {
    navShowcase: '구별 회전',
    navDistricts: '25개 구 명소',
    navReviews: '방문 소감글',
    navPromotion: '베스트 할인권',
    languageLabel: '언어 선택',
    signUpGoogle: 'Google 회원가입',
    signOut: '로그아웃',
    adminManage: '운영 관리',
    heroEyebrow: 'Visit Seoul · Foreign Traveler District Guide & Community',
    heroTitle: '서울시 25개 구별 외국인 인기 명소와 생생한 방문 소감',
    heroDesc:
      '서울을 여행하는 외국인들이 많이 찾는 각 구별 대표 명소를 살펴보고, 구글 회원가입 후 방문 소감글을 남겨보세요. 많은 공감을 받은 인기글은 짙은 명암으로 강조되며, 베스트 댓글 선정자에게는 남산타워·롯데월드타워·롯데월드 할인권을 제공합니다.',
    heroPrimaryWrite: '방문 소감글 작성하기',
    heroPrimaryJoin: 'Google 가입 후 소감 남기기',
    heroSecondaryPromo: '베스트 댓글 할인권 보기',
    heroCaptionSub: 'Seoul 25 Districts · Real Visitor Reviews',
    heroCaptionTitle: '남산타워 · 경복궁 · 롯데월드타워 · 홍대거리',
    kpiDistrictsLabel: '수록 자치구',
    kpiDistrictsValue: '25개 구',
    kpiReviewsLabel: '등록 방문 소감글',
    kpiPopularLabel: '인기 · 베스트 명암글',
    kpiVouchersLabel: '베스트 할인권 혜택',
    kpiVouchersValue: '4개 명소',
    countSuffix: '건',
    showcaseEyebrow: 'Seoul 25 Districts Interactive Showcase',
    showcaseTitle: '서울시 각 구별 인기 명소 회전 쇼케이스',
    showcaseDesc:
      '25개 자치구 대표 방문지가 좌우로 순환합니다. 카드를 누르면 해당 구의 상세 명소와 외국인 소감글로 바로 이동합니다.',
    rotateLeft: '왼쪽 회전',
    rotateRight: '오른쪽 회전',
    pause: '일시정지',
    autoRotate: '자동 회전',
    reviewsLabel: '소감',
    viewDetail: '상세 보기',
    moveCenter: '가운데로',
    viewDistrictActionSuffix: ' 명소·소감글 보기',
    dirEyebrow: '25 Seoul Districts Directory',
    dirTitle: '서울시 25개 구별 외국인 인기 장소',
    dirDesc:
      '구 이름을 선택하면 외국인이 자주 찾는 대표 명소와 지하철 접근성, 현장 팁을 확인할 수 있습니다.',
    searchPlaceholder: '구 이름 또는 명소 검색 (예: 남산, 송파)',
    emptySearch: '검색 조건에 맞는 서울 자치구 또는 명소가 없습니다. 검색어를 지우고 다시 확인해 보세요.',
    popularSpotsBadge: '외국인 추천 스팟',
    registeredReviewsLabel: '등록 소감글',
    writeForDistrictSuffix: ' 소감글 남기기',
    filterByDistrictSuffix: ' 소감글만 보기',
    popularSuffix: ' 인기 명소',
    revEyebrow: 'Traveler Impressions & Contrast Highlights',
    revTitle: '방문지 외국인 소감글 & 인기글 명암 안내',
    revDesc:
      '구글 회원 가입 후 방문 소감을 남겨보세요. 추천을 많이 받은 인기글과 베스트 선정글은 짙은 명암 카드로 강조됩니다.',
    joinAndWrite: 'Google 가입 후 소감 쓰기',
    writeReviewBtn: '방문 소감글 남기기',
    legendDark: '짙은 명암: 인기글 · 베스트 선정',
    legendLight: '밝은 명암: 일반 방문 소감글',
    allDistrictsOption: '서울시 전체 구',
    filterAll: '전체',
    filterPopularOnly: '인기·베스트만',
    sortLabel: '정렬 기준',
    sortPopular: '인기 순',
    sortRating: '별점 순',
    sortRecent: '최신 순',
    loadingReviews: '방문 소감글을 불러오는 중입니다...',
    emptyReviews:
      '선택한 조건에 등록된 방문 소감글이 아직 없습니다. 첫 번째 서울 여행 소감을 남겨보세요!',
    writeFirstReview: '첫 소감글 작성하기',
    joinToWrite: 'Google 회원가입하고 글쓰기',
    badgeBest: '베스트 댓글 선정',
    badgePopular: '인기 소감글',
    badgeNormal: '방문 소감',
    voucherProvidedLabel: '제공 할인권:',
    likeBtn: '추천',
    bestManageBtn: '베스트 관리',
    bestSelectBtn: '베스트 선정',
    editBtn: '수정',
    deleteBtn: '삭제',
    promoEyebrow: 'Best Review Reward Promotion',
    promoTitle: '베스트 댓글 선정 외국인 인기 방문지 할인권 프로모션',
    promoDesc:
      '구글 회원가입 후 정성스러운 서울 여행 소감을 남기고 베스트 댓글에 선정되면 남산타워·롯데월드타워·롯데월드 할인권을 드립니다.',
    adminVoucherManage: '할인권 발급 관리',
    tryBestBtn: '베스트 댓글 도전하기',
    joinPromoBtn: 'Google 회원가입으로 참여',
    viewDistrictArrowSuffix: ' 명소 자세히 보기',
    myVouchersTitle: '내 베스트 댓글 선정 할인권',
    voucherGuideNote: '방문지 매표소에서 아래 할인권 코드를 제시해 주세요',
    statusActive: '사용 가능',
    statusUsed: '사용 완료',
    copyCode: '코드 복사',
    copied: '복사됨',
    expiresPrefix: '유효기간:',
    expiresSuffix: '까지',
    markUsedBtn: '현장 사용 완료 처리',
    processing: '처리 중...',
    bestHallTitle: '베스트 댓글 선정 여행자',
    bestHallNote: '추천 수와 방문 팁 충실도를 기준으로 관리자가 선정합니다',
    noBestYet:
      '아직 선정된 베스트 댓글이 없습니다. 방문 소감글을 작성하고 첫 번째 남산타워·롯데타워·롯데월드 할인권의 주인공이 되어보세요!',
    awardReceivedLabel: '수령 혜택:',
    footerLeft: 'Seoul Spots · 서울시 25개 자치구 외국인 인기 명소 & 방문 소감 플랫폼',
    footerRight: 'Google 회원 인증 및 베스트 댓글 할인권 프로모션 운영 중',
    modalReviewEditTitle: '방문 소감글 수정하기',
    modalReviewCreateTitle: '서울 방문 소감글 작성하기',
    modalReviewSub: '방문한 구와 명소를 선택하고 생생한 여행 후기를 남겨주세요',
    fieldAuthor: '작성자 이름 / 닉네임',
    fieldNationality: '국적 / 방문 국가',
    fieldDistrict: '방문한 서울 자치구 (25개 구)',
    fieldPlace: '방문한 인기 장소',
    quickPlaceLabel: '인기 장소 빠른 선택:',
    fieldRating: '만족도 별점',
    fieldContent: '방문 소감글 (5~500자)',
    contentPlaceholder:
      '예: The sunset view from N Seoul Tower was unforgettable, and taking the cable car up made the evening walk effortless!',
    cancelBtn: '취소',
    saveEditBtn: '수정 저장하기',
    publishReviewBtn: '소감글 게시하기',
  },
  en: {
    navShowcase: 'Showcase',
    navDistricts: '25 Districts',
    navReviews: 'Reviews',
    navPromotion: 'Vouchers',
    languageLabel: 'Language',
    signUpGoogle: 'Sign up with Google',
    signOut: 'Sign out',
    adminManage: 'Admin',
    heroEyebrow: 'Visit Seoul · Foreign Traveler District Guide & Community',
    heroTitle: 'Popular Seoul Attractions by District & Traveler Reviews',
    heroDesc:
      'Explore favorite landmarks across all 25 Seoul districts, sign up with Google to share your visit impressions, and see top-liked reviews highlighted in high-contrast dark cards. Best Review winners earn discount vouchers for N Seoul Tower, Lotte World Tower, and Lotte World.',
    heroPrimaryWrite: 'Write a Visit Review',
    heroPrimaryJoin: 'Join with Google & Review',
    heroSecondaryPromo: 'View Best Review Vouchers',
    heroCaptionSub: 'Seoul 25 Districts · Real Visitor Reviews',
    heroCaptionTitle: 'N Seoul Tower · Gyeongbokgung · Lotte Tower · Hongdae',
    kpiDistrictsLabel: 'Seoul Districts',
    kpiDistrictsValue: '25 Districts',
    kpiReviewsLabel: 'Traveler Reviews',
    kpiPopularLabel: 'Popular & Best Shaded',
    kpiVouchersLabel: 'Attraction Vouchers',
    kpiVouchersValue: '4 Landmarks',
    countSuffix: '',
    showcaseEyebrow: 'Seoul 25 Districts Interactive Showcase',
    showcaseTitle: 'Rotating Landmark Showcase Across Seoul Districts',
    showcaseDesc:
      'All 25 Seoul districts rotate smoothly left and right. Click any featured district card to jump straight to its spots and visitor reviews.',
    rotateLeft: 'Rotate Left',
    rotateRight: 'Rotate Right',
    pause: 'Pause',
    autoRotate: 'Auto Rotate',
    reviewsLabel: 'Reviews',
    viewDetail: 'View Details',
    moveCenter: 'Focus Center',
    viewDistrictActionSuffix: ' Spots & Reviews',
    dirEyebrow: '25 Seoul Districts Directory',
    dirTitle: 'Popular Foreigner Spots in Every Seoul District',
    dirDesc:
      'Select any of Seoul’s 25 districts to discover top landmarks, subway lines, and practical visitor tips.',
    searchPlaceholder: 'Search district or landmark (e.g., Namsan, Songpa)',
    emptySearch: 'No matching Seoul district or attraction found. Clear your search to try again.',
    popularSpotsBadge: 'Top Spots',
    registeredReviewsLabel: 'Reviews',
    writeForDistrictSuffix: ' · Write Review',
    filterByDistrictSuffix: ' · Filter Reviews',
    popularSuffix: ' Top Attractions',
    revEyebrow: 'Traveler Impressions & Contrast Highlights',
    revTitle: 'Visitor Reviews & Popular Post Contrast Shading',
    revDesc:
      'Sign up with Google to post your experience. Popular and Best-selected reviews stand out in deep high-contrast dark cards.',
    joinAndWrite: 'Sign up with Google to Post',
    writeReviewBtn: 'Write a Review',
    legendDark: 'Dark Contrast: Popular & Best Picks',
    legendLight: 'Light Surface: Standard Reviews',
    allDistrictsOption: 'All 25 Seoul Districts',
    filterAll: 'All',
    filterPopularOnly: 'Popular & Best',
    sortLabel: 'Sort by',
    sortPopular: 'Most Liked',
    sortRating: 'Highest Rated',
    sortRecent: 'Newest',
    loadingReviews: 'Loading traveler reviews...',
    emptyReviews: 'No reviews match this filter yet. Be the first to share your Seoul trip!',
    writeFirstReview: 'Write First Review',
    joinToWrite: 'Sign up with Google to Write',
    badgeBest: 'Best Review Winner',
    badgePopular: 'Popular Review',
    badgeNormal: 'Visitor Review',
    voucherProvidedLabel: 'Awarded Voucher:',
    likeBtn: 'Like',
    bestManageBtn: 'Manage Best',
    bestSelectBtn: 'Select Best',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    promoEyebrow: 'Best Review Reward Promotion',
    promoTitle: 'Best Review Attraction Discount Voucher Promotion',
    promoDesc:
      'Join with Google, share helpful travel tips, and win official discount passes for N Seoul Tower, Lotte World Tower, and Lotte World.',
    adminVoucherManage: 'Manage Vouchers',
    tryBestBtn: 'Submit for Best Review',
    joinPromoBtn: 'Join with Google to Enter',
    viewDistrictArrowSuffix: ' Attractions',
    myVouchersTitle: 'My Best Review Discount Vouchers',
    voucherGuideNote: 'Present the voucher code below at the attraction ticket counter',
    statusActive: 'Active',
    statusUsed: 'Redeemed',
    copyCode: 'Copy Code',
    copied: 'Copied',
    expiresPrefix: 'Valid until',
    expiresSuffix: '',
    markUsedBtn: 'Mark as Redeemed',
    processing: 'Processing...',
    bestHallTitle: 'Best Review Winners',
    bestHallNote: 'Selected by admins based on community likes and helpful visitor tips',
    noBestYet:
      'No Best Review winners selected yet. Post your Seoul travel review for a chance to win landmark vouchers!',
    awardReceivedLabel: 'Reward:',
    footerLeft: 'Seoul Spots · 25 Seoul Districts Foreigner Guide & Visitor Reviews',
    footerRight: 'Google Sign-In & Best Review Landmark Voucher Promotion Active',
    modalReviewEditTitle: 'Edit Visit Review',
    modalReviewCreateTitle: 'Write a Seoul Visit Review',
    modalReviewSub: 'Choose the district and landmark you visited and share your impression',
    fieldAuthor: 'Display Name / Nickname',
    fieldNationality: 'Nationality / Country',
    fieldDistrict: 'Seoul District (25 Gu)',
    fieldPlace: 'Visited Landmark',
    quickPlaceLabel: 'Quick Pick:',
    fieldRating: 'Rating',
    fieldContent: 'Your Review (5–500 chars)',
    contentPlaceholder:
      'e.g., The sunset view from N Seoul Tower was unforgettable, and taking the cable car up made the evening walk effortless!',
    cancelBtn: 'Cancel',
    saveEditBtn: 'Save Changes',
    publishReviewBtn: 'Publish Review',
  },
  zh: {
    navShowcase: '轮播展示',
    navDistricts: '25区景点',
    navReviews: '游客感想',
    navPromotion: '最佳优惠券',
    languageLabel: '选择语言',
    signUpGoogle: 'Google 注册登录',
    signOut: '退出登录',
    adminManage: '运营管理',
    heroEyebrow: 'Visit Seoul · 首尔25区外国游客热门景点与真实游记',
    heroTitle: '首尔市25个区外国游客热门景点与真实访问感想',
    heroDesc:
      '按首尔各区探索外国游客喜爱的地标景点，使用Google账号注册后即可发表游记并点赞。高人气评价和最佳评论将以深色高对比度卡片突出显示，获选最佳评论的游客可获得南山塔、乐天世界大厦及乐天世界门票折扣券。',
    heroPrimaryWrite: '撰写访问感想',
    heroPrimaryJoin: 'Google注册并写感想',
    heroSecondaryPromo: '查看最佳评论优惠券',
    heroCaptionSub: 'Seoul 25 Districts · Real Visitor Reviews',
    heroCaptionTitle: 'N首尔塔 · 景福宫 · 乐天世界大厦 · 弘大街区',
    kpiDistrictsLabel: '收录行政区',
    kpiDistrictsValue: '25个区',
    kpiReviewsLabel: '已发布感想',
    kpiPopularLabel: '热门·最佳高亮帖',
    kpiVouchersLabel: '优惠券景点',
    kpiVouchersValue: '4大地标',
    countSuffix: '条',
    showcaseEyebrow: 'Seoul 25 Districts Interactive Showcase',
    showcaseTitle: '首尔各区热门景点左右旋转展示',
    showcaseDesc:
      '首尔25个区代表景点左右循环轮播。点击居中卡片即可快速跳转查看该区详细景点与游客评价。',
    rotateLeft: '向左旋转',
    rotateRight: '向右旋转',
    pause: '暂停',
    autoRotate: '自动轮播',
    reviewsLabel: '评价',
    viewDetail: '查看详情',
    moveCenter: '移至中央',
    viewDistrictActionSuffix: ' 景点与评价',
    dirEyebrow: '25 Seoul Districts Directory',
    dirTitle: '首尔市25个区外国游客热门打卡地',
    dirDesc:
      '选择首尔任意区名，即可查看外国游客常去的代表景点、地铁交通及实用游玩贴士。',
    searchPlaceholder: '搜索区名或景点（如：南山、松坡）',
    emptySearch: '未找到符合条件的首尔行政区或景点，请清空关键词重试。',
    popularSpotsBadge: '推荐景点',
    registeredReviewsLabel: '游客感想',
    writeForDistrictSuffix: ' · 写感想',
    filterByDistrictSuffix: ' · 仅看本区评价',
    popularSuffix: ' 热门景点',
    revEyebrow: 'Traveler Impressions & Contrast Highlights',
    revTitle: '游客访问感想与热门帖明暗对比展示',
    revDesc:
      'Google注册登录后即可发表感想。点赞数高的人气帖与最佳评论帖将以深色高对比度卡片突出显示。',
    joinAndWrite: 'Google注册后写感想',
    writeReviewBtn: '发表访问感想',
    legendDark: '深色高对比：热门帖 · 最佳评论',
    legendLight: '浅色标准：普通游客感想',
    allDistrictsOption: '首尔市全部25区',
    filterAll: '全部',
    filterPopularOnly: '仅热门·最佳',
    sortLabel: '排序方式',
    sortPopular: '按人气',
    sortRating: '按评分',
    sortRecent: '按最新',
    loadingReviews: '正在加载游客感想...',
    emptyReviews: '当前筛选条件下暂无游客感想，欢迎抢先分享您的首尔之旅！',
    writeFirstReview: '撰写首条感想',
    joinToWrite: 'Google注册并发表',
    badgeBest: '最佳评论入选',
    badgePopular: '热门感想',
    badgeNormal: '游客感想',
    voucherProvidedLabel: '发放优惠券：',
    likeBtn: '点赞',
    bestManageBtn: '最佳管理',
    bestSelectBtn: '选为最佳',
    editBtn: '编辑',
    deleteBtn: '删除',
    promoEyebrow: 'Best Review Reward Promotion',
    promoTitle: '最佳评论外国游客热门景点优惠券活动',
    promoDesc:
      '通过Google账号注册并留下真诚的首尔游玩感想，入选最佳评论即可获赠N首尔塔、乐天世界大厦、乐天世界折扣券。',
    adminVoucherManage: '优惠券发放管理',
    tryBestBtn: '参与最佳评论评选',
    joinPromoBtn: 'Google注册参与活动',
    viewDistrictArrowSuffix: ' 景点详情',
    myVouchersTitle: '我的最佳评论专享优惠券',
    voucherGuideNote: '请在景点售票处出示下方专属优惠券代码',
    statusActive: '可使用',
    statusUsed: '已使用',
    copyCode: '复制代码',
    copied: '已复制',
    expiresPrefix: '有效期至',
    expiresSuffix: '',
    markUsedBtn: '标记为现场已使用',
    processing: '处理中...',
    bestHallTitle: '最佳评论获奖游客',
    bestHallNote: '由管理员综合点赞数与实用旅行建议评选产生',
    noBestYet: '暂未选出最佳评论。快来发表游记，赢取首尔热门地标门票折扣券！',
    awardReceivedLabel: '获得奖励：',
    footerLeft: 'Seoul Spots · 首尔25区外国游客热门景点与游记平台',
    footerRight: '支持Google账号注册及最佳评论地标优惠券活动',
    modalReviewEditTitle: '编辑访问感想',
    modalReviewCreateTitle: '撰写首尔访问感想',
    modalReviewSub: '选择您游览的首尔区与景点，分享真实旅行体验',
    fieldAuthor: '作者昵称',
    fieldNationality: '国籍 / 来自国家',
    fieldDistrict: '游览的首尔行政区（25区）',
    fieldPlace: '游览的热门景点',
    quickPlaceLabel: '热门景点快捷选择：',
    fieldRating: '满意度评分',
    fieldContent: '访问感想（5~500字）',
    contentPlaceholder:
      '例：在N首尔塔看到的日落夜景非常震撼，乘坐缆车上山也非常轻松！',
    cancelBtn: '取消',
    saveEditBtn: '保存修改',
    publishReviewBtn: '发布感想',
  },
  ja: {
    navShowcase: '回転ショーケース',
    navDistricts: '25区名所',
    navReviews: '訪問レビュー',
    navPromotion: 'ベスト割引券',
    languageLabel: '言語選択',
    signUpGoogle: 'Google会員登録',
    signOut: 'ログアウト',
    adminManage: '運営管理',
    heroEyebrow: 'Visit Seoul · ソウル25区 外国人人気スポット＆旅行レビュー',
    heroTitle: 'ソウル市25区ごとの外国人人気スポットとリアルな感想',
    heroDesc:
      'ソウル25区の人気観光地をチェックし、Google会員登録をして訪問の感想を投稿しましょう。共感の多い人気投稿やベストコメントは濃色の明暗コントラストで強調され、ベスト受賞者にはNソウルタワー・ロッテワールドタワー・ロッテワールドの割引券を進呈します。',
    heroPrimaryWrite: '訪問レビューを書く',
    heroPrimaryJoin: 'Google登録して投稿する',
    heroSecondaryPromo: 'ベスト割引券を見る',
    heroCaptionSub: 'Seoul 25 Districts · Real Visitor Reviews',
    heroCaptionTitle: 'Nソウルタワー・景福宮・ロッテワールドタワー・弘大',
    kpiDistrictsLabel: '掲載自治体',
    kpiDistrictsValue: '25区',
    kpiReviewsLabel: '登録レビュー数',
    kpiPopularLabel: '人気・ベスト強調投稿',
    kpiVouchersLabel: '割引券対象',
    kpiVouchersValue: '4大スポット',
    countSuffix: '件',
    showcaseEyebrow: 'Seoul 25 Districts Interactive Showcase',
    showcaseTitle: 'ソウル各区の人気スポット 左右回転ショーケース',
    showcaseDesc:
      'ソウル25区の代表スポットが左右に回転します。カードをクリックすると該当区の詳細スポットや感想へすぐ移動できます。',
    rotateLeft: '左へ回転',
    rotateRight: '右へ回転',
    pause: '一時停止',
    autoRotate: '自動回転',
    reviewsLabel: '感想',
    viewDetail: '詳細を見る',
    moveCenter: '中央へ',
    viewDistrictActionSuffix: 'の名所・感想を見る',
    dirEyebrow: '25 Seoul Districts Directory',
    dirTitle: 'ソウル市25区ごとの外国人人気スポット一覧',
    dirDesc:
      '区名を選択すると、外国人旅行者に人気の観光スポット・最寄り駅・現地のヒントを確認できます。',
    searchPlaceholder: '区名またはスポット検索（例：南山、松坡）',
    emptySearch: '条件に一致する区またはスポットが見つかりません。検索語を変更してください。',
    popularSpotsBadge: 'おすすめスポット',
    registeredReviewsLabel: '登録レビュー',
    writeForDistrictSuffix: 'の感想を書く',
    filterByDistrictSuffix: 'の感想だけ見る',
    popularSuffix: ' 人気スポット',
    revEyebrow: 'Traveler Impressions & Contrast Highlights',
    revTitle: '旅行者の訪問レビュー＆人気投稿の明暗強調',
    revDesc:
      'Google会員登録後にレビューを投稿できます。いいねの多い人気投稿とベスト選出投稿は濃色の明暗カードで際立ちます。',
    joinAndWrite: 'Google登録して投稿',
    writeReviewBtn: 'レビューを投稿する',
    legendDark: '濃色カード：人気投稿・ベスト選出',
    legendLight: '明色カード：通常レビュー',
    allDistrictsOption: 'ソウル市 全25区',
    filterAll: 'すべて',
    filterPopularOnly: '人気・ベストのみ',
    sortLabel: '並び替え',
    sortPopular: '人気順',
    sortRating: '評価順',
    sortRecent: '新着順',
    loadingReviews: 'レビューを読み込み中です...',
    emptyReviews: '選択した条件のレビューはまだありません。最初のソウル旅行の感想を書いてみましょう！',
    writeFirstReview: '最初のレビューを書く',
    joinToWrite: 'Google登録して書く',
    badgeBest: 'ベストコメント選出',
    badgePopular: '人気レビュー',
    badgeNormal: '訪問レビュー',
    voucherProvidedLabel: '進呈割引券：',
    likeBtn: 'いいね',
    bestManageBtn: 'ベスト管理',
    bestSelectBtn: 'ベスト選出',
    editBtn: '編集',
    deleteBtn: '削除',
    promoEyebrow: 'Best Review Reward Promotion',
    promoTitle: 'ベストコメント選出 外国人人気スポット割引券プロモーション',
    promoDesc:
      'Google会員登録をして丁寧なソウル旅行レビューを投稿し、ベストコメントに選ばれるとNソウルタワー・ロッテワールドタワー・ロッテワールド割引券をプレゼントします。',
    adminVoucherManage: '割引券発行管理',
    tryBestBtn: 'ベストコメントに挑戦',
    joinPromoBtn: 'Google登録で参加',
    viewDistrictArrowSuffix: 'の名所を見る',
    myVouchersTitle: 'マイ・ベストコメント割引券',
    voucherGuideNote: '現地チケット窓口にて下記の割引コードをご提示ください',
    statusActive: '利用可能',
    statusUsed: '利用済み',
    copyCode: 'コードコピー',
    copied: 'コピー済み',
    expiresPrefix: '有効期限：',
    expiresSuffix: 'まで',
    markUsedBtn: '現地利用済みにする',
    processing: '処理中...',
    bestHallTitle: 'ベストコメント受賞者',
    bestHallNote: 'いいね数と旅行情報の充実度をもとに運営が選出します',
    noBestYet:
      'まだベストコメントは選出されていません。感想を投稿して人気スポット割引券を目指しましょう！',
    awardReceivedLabel: '獲得特典：',
    footerLeft: 'Seoul Spots · ソウル25区 外国人人気スポット＆訪問レビュープラットフォーム',
    footerRight: 'Google会員認証＆ベストコメント割引券プロモーション実施中',
    modalReviewEditTitle: '訪問レビューを編集',
    modalReviewCreateTitle: 'ソウル訪問レビューを書く',
    modalReviewSub: '訪れた区とスポットを選び、旅の感想をシェアしてください',
    fieldAuthor: 'ニックネーム',
    fieldNationality: '国籍 / 出身国',
    fieldDistrict: '訪れたソウル自治体（25区）',
    fieldPlace: '訪れた人気スポット',
    quickPlaceLabel: '人気スポット選択：',
    fieldRating: '満足度',
    fieldContent: '訪問レビュー（5〜500文字）',
    contentPlaceholder:
      '例：Nソウルタワーから見た夕焼けと夜景が忘れられません。ケーブルカーで登るのもとても快適でした！',
    cancelBtn: 'キャンセル',
    saveEditBtn: '変更を保存',
    publishReviewBtn: 'レビューを投稿',
  },
};

export function getDistrictLocalizedName(district: SeoulDistrict, lang: AppLanguage): string {
  return DISTRICT_LOCALIZED_NAMES[district.id]?.[lang] || (lang === 'en' ? district.nameEn : district.nameKo);
}

export function getDistrictNameById(districtId: string, fallbackKo: string, lang: AppLanguage): string {
  return DISTRICT_LOCALIZED_NAMES[districtId]?.[lang] || fallbackKo;
}

export function getDistrictHeadline(district: SeoulDistrict, lang: AppLanguage): string {
  if (lang === 'en') return district.headlinePlaceEn;
  return district.headlinePlace;
}

export function getRegionLabel(group: SeoulRegionGroup, lang: AppLanguage): string {
  return REGION_LOCALIZED_LABELS[group]?.[lang] || group;
}
