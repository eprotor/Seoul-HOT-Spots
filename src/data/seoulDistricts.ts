export type SeoulRegionGroup = '전체' | '도심·고궁권' | '강남·잠실권' | '한강·트렌드권' | '북부·자연권';

export type AttractionVoucherId =
  | 'namsan-tower'
  | 'lotte-tower'
  | 'lotte-world'
  | 'gyeongbokgung-hanbok';

export interface DistrictSpot {
  name: string;
  nameEn: string;
  category: string;
  tip: string;
}

export interface SeoulDistrict {
  id: string;
  nameKo: string;
  nameEn: string;
  regionGroup: Exclude<SeoulRegionGroup, '전체'>;
  subway: string;
  headlinePlace: string;
  headlinePlaceEn: string;
  summary: string;
  spots: DistrictSpot[];
  image?: string;
  accentBg: string;
  accentText: string;
}

export interface AttractionVoucherOffer {
  id: AttractionVoucherId;
  name: string;
  nameEn: string;
  districtId: string;
  districtName: string;
  discountLabel: string;
  regularPrice: string;
  benefitSummary: string;
  image: string;
}

export const SEOUL_HERO_IMAGE = '/src/assets/images/seoul_hero_skyline_1796040077282.jpg';

export const REGION_GROUPS: SeoulRegionGroup[] = [
  '전체',
  '도심·고궁권',
  '강남·잠실권',
  '한강·트렌드권',
  '북부·자연권',
];

export const NATIONALITY_OPTIONS = [
  'United States',
  'Japan',
  'France',
  'United Kingdom',
  'Singapore',
  'Germany',
  'Canada',
  'Australia',
  'Taiwan',
  'Thailand',
  'Vietnam',
  'Spain',
  'Global Visitor',
];

export const ATTRACTION_VOUCHER_OFFERS: AttractionVoucherOffer[] = [
  {
    id: 'namsan-tower',
    name: 'N서울타워(남산타워) 전망대',
    nameEn: 'N Seoul Tower Observatory',
    districtId: 'jung',
    districtName: '중구',
    discountLabel: '30% 할인권',
    regularPrice: '21,000원 -> 14,700원',
    benefitSummary: '전망대 입장권 30% 할인 + 야경 포토존 우선 입장 안내',
    image: '/src/assets/images/namsan_seoul_tower_1796040078066.jpg',
  },
  {
    id: 'lotte-tower',
    name: '롯데월드타워 서울스카이',
    nameEn: 'Lotte World Tower Seoul Sky',
    districtId: 'songpa',
    districtName: '송파구',
    discountLabel: '25% 할인권',
    regularPrice: '31,000원 -> 23,250원',
    benefitSummary: '117~123층 서울스카이 전망대 25% 할인 (스카이데크 포함)',
    image: '/src/assets/images/lotte_world_tower_1796040077289.jpg',
  },
  {
    id: 'lotte-world',
    name: '롯데월드 어드벤처',
    nameEn: 'Lotte World Adventure',
    districtId: 'songpa',
    districtName: '송파구',
    discountLabel: '35% 할인권',
    regularPrice: '62,000원 -> 40,300원',
    benefitSummary: '실내 어드벤처 및 매직아일랜드 종일권 35% 외국인 특별 할인',
    image: '/src/assets/images/lotte_world_adventure_1796040080087.jpg',
  },
  {
    id: 'gyeongbokgung-hanbok',
    name: '경복궁 한복 체험 & 투어 패스',
    nameEn: 'Gyeongbokgung Hanbok Pass',
    districtId: 'jongno',
    districtName: '종로구',
    discountLabel: '20% 할인권',
    regularPrice: '25,000원 -> 20,000원',
    benefitSummary: '프리미엄 한복 4시간 대여 + 헤어 스타일링 패키지 20% 할인',
    image: '/src/assets/images/gyeongbokgung_jongno_1796040078290.jpg',
  },
];

export const SEOUL_DISTRICTS: SeoulDistrict[] = [
  {
    id: 'jongno',
    nameKo: '종로구',
    nameEn: 'Jongno-gu',
    regionGroup: '도심·고궁권',
    subway: '경복궁역 · 안국역 · 종로5가역',
    headlinePlace: '경복궁 · 북촌한옥마을',
    headlinePlaceEn: 'Gyeongbokgung Palace & Bukchon',
    summary: '조선 5대 고궁과 한옥 골목, 전통 시장 미식이 어우러진 서울 역사 여행 1번지',
    image: '/src/assets/images/gyeongbokgung_jongno_1796040078290.jpg',
    accentBg: 'bg-[#EEF2FF]',
    accentText: 'text-[#1E40AF]',
    spots: [
      {
        name: '경복궁',
        nameEn: 'Gyeongbokgung Palace',
        category: '역사 · 고궁',
        tip: '한복 착용 시 무료 입장 및 수문장 교대식(10:00·14:00) 관람 가능',
      },
      {
        name: '북촌한옥마을',
        nameEn: 'Bukchon Hanok Village',
        category: '전통 거리',
        tip: '삼청동 카페거리와 이어지는 언덕길에서 도심 스카이라인 조망',
      },
      {
        name: '광장시장',
        nameEn: 'Gwangjang Market',
        category: '전통 미식',
        tip: '빈대떡·육회·마약김밥 등 외국인 방문객 필수 길거리 음식 코스',
      },
    ],
  },
  {
    id: 'jung',
    nameKo: '중구',
    nameEn: 'Jung-gu',
    regionGroup: '도심·고궁권',
    subway: '명동역 · 충무로역 · 동대문역사문화공원역',
    headlinePlace: 'N서울타워(남산타워) · 명동',
    headlinePlaceEn: 'N Seoul Tower & Myeongdong',
    summary: '남산 전망대 야경과 K-뷰티 쇼핑, DDP 디자인 랜드마크가 모인 중심지',
    image: '/src/assets/images/namsan_seoul_tower_1796040078066.jpg',
    accentBg: 'bg-[#FFFBEB]',
    accentText: 'text-[#B45309]',
    spots: [
      {
        name: 'N서울타워(남산타워)',
        nameEn: 'N Seoul Tower',
        category: '랜드마크 · 야경',
        tip: '해 질 녘 케이블카 또는 남산 순환버스로 올라가 360도 서울 야경 감상',
      },
      {
        name: '명동 쇼핑거리',
        nameEn: 'Myeongdong Street',
        category: '쇼핑 · 스트리트 푸드',
        tip: '다국어 안내와 택스프리 매장이 밀집한 글로벌 쇼핑 허브',
      },
      {
        name: '동대문디자인플라자(DDP)',
        nameEn: 'Dongdaemun Design Plaza',
        category: '건축 · 전시',
        tip: '야간 LED 미디어 파사드와 디자인 숍 전시 관람 추천',
      },
    ],
  },
  {
    id: 'songpa',
    nameKo: '송파구',
    nameEn: 'Songpa-gu',
    regionGroup: '강남·잠실권',
    subway: '잠실역 · 석촌역 · 올림픽공원역',
    headlinePlace: '롯데월드타워 · 롯데월드',
    headlinePlaceEn: 'Lotte World Tower & Lotte World',
    summary: '초고층 서울스카이 전망대와 테마파크, 석촌호수가 어우러진 엔터테인먼트 중심구',
    image: '/src/assets/images/lotte_world_tower_1796040077289.jpg',
    accentBg: 'bg-[#EFF6FF]',
    accentText: 'text-[#1D4ED8]',
    spots: [
      {
        name: '롯데월드타워 서울스카이',
        nameEn: 'Lotte World Tower Seoul Sky',
        category: '초고층 전망대',
        tip: '118층 유리 바닥 스카이데크에서 한강과 서울 전경을 내려다보는 명소',
      },
      {
        name: '롯데월드 어드벤처',
        nameEn: 'Lotte World Adventure',
        category: '테마파크',
        tip: '날씨 영향 없는 실내 어드벤처와 석촌호수 매직아일랜드 야경이 인기',
      },
      {
        name: '석촌호수 & 송리단길',
        nameEn: 'Seokchon Lake & Songridan-gil',
        category: '산책 · 카페',
        tip: '호수 둘레길 산책 후 골목 브런치 카페와 디저트 숍 방문 코스',
      },
    ],
  },
  {
    id: 'mapo',
    nameKo: '마포구',
    nameEn: 'Mapo-gu',
    regionGroup: '한강·트렌드권',
    subway: '홍대입구역 · 합정역 · 망원역',
    headlinePlace: '홍대거리 · 연남동',
    headlinePlaceEn: 'Hongdae & Yeonnam-dong',
    summary: '버스킹 거리 공연, 인디 카페, 공항철도 직결로 젊은 여행자들이 가장 붐비는 구',
    image: '/src/assets/images/hongdae_mapo_street_1796040079140.jpg',
    accentBg: 'bg-[#F0FDF4]',
    accentText: 'text-[#15803D]',
    spots: [
      {
        name: '홍대 걷고싶은거리',
        nameEn: 'Hongdae Culture Street',
        category: '나이트라이프 · 공연',
        tip: '저녁 시간대 댄스·인디 밴드 버스킹과 개성 있는 편집숍 탐방',
      },
      {
        name: '연남동 경의선숲길',
        nameEn: 'Yeonnam-dong Yeontral Park',
        category: '트렌드 카페',
        tip: '골목마다 자리한 디저트 카페와 감성 소품숍 산책 추천',
      },
      {
        name: '하늘공원',
        nameEn: 'Haneul Park',
        category: '자연 · 전망',
        tip: '한강 노을과 억새밭 풍경을 한 번에 담을 수 있는 포토 스팟',
      },
    ],
  },
  {
    id: 'yongsan',
    nameKo: '용산구',
    nameEn: 'Yongsan-gu',
    regionGroup: '도심·고궁권',
    subway: '이태원역 · 이촌역 · 한강진역',
    headlinePlace: '국립중앙박물관 · 이태원',
    headlinePlaceEn: 'National Museum of Korea & Itaewon',
    summary: '국보급 문화유산 박물관과 다국적 다이닝, 한남동 갤러리 거리가 공존하는 지역',
    accentBg: 'bg-[#F3F4F6]',
    accentText: 'text-[#1F2937]',
    spots: [
      {
        name: '국립중앙박물관',
        nameEn: 'National Museum of Korea',
        category: '박물관 · 무료 관람',
        tip: '사유의 방 반가사유상과 N서울타워가 보이는 야외 거울못 정원 필수 코스',
      },
      {
        name: '이태원 & 경리단길',
        nameEn: 'Itaewon Global Street',
        category: '다국적 미식',
        tip: '영어로 소통 가능한 세계 각국 레스토랑과 루프탑 바 밀집 지역',
      },
      {
        name: '한남동 리움미술관',
        nameEn: 'Leeum Museum of Art',
        category: '현대미술 · 건축',
        tip: '세계적 건축가들이 설계한 전시관과 한남동 플래그십 스토어 투어',
      },
    ],
  },
  {
    id: 'gangnam',
    nameKo: '강남구',
    nameEn: 'Gangnam-gu',
    regionGroup: '강남·잠실권',
    subway: '삼성역 · 신사역 · 압구정로데오역',
    headlinePlace: '코엑스 별마당도서관 · 가로수길',
    headlinePlaceEn: 'Starfield Library COEX & Garosu-gil',
    summary: '대형 실내 서점 랜드마크와 K-팝 거리, 천년 사찰 봉은사가 나란히 자리한 곳',
    accentBg: 'bg-[#EEF2FF]',
    accentText: 'text-[#1E3A8A]',
    spots: [
      {
        name: '코엑스 별마당도서관',
        nameEn: 'Starfield Library COEX',
        category: '랜드마크 · 문화',
        tip: '13m 대형 서가 인증샷 명소이자 아쿠아리움·쇼핑몰 실내 동선 최적',
      },
      {
        name: '봉은사',
        nameEn: 'Bongeunsa Temple',
        category: '전통 사찰',
        tip: '코엑스 맞은편 고층 빌딩 숲 사이에서 즐기는 고요한 한국 사찰 체험',
      },
      {
        name: '신사동 가로수길',
        nameEn: 'Sinsa Garosu-gil',
        category: '패션 · 뷰티',
        tip: '국내외 K-뷰티 플래그십 스토어와 세련된 디저트 카페 탐방',
      },
    ],
  },
  {
    id: 'seongdong',
    nameKo: '성동구',
    nameEn: 'Seongdong-gu',
    regionGroup: '한강·트렌드권',
    subway: '성수역 · 서울숲역 · 뚝섬역',
    headlinePlace: '성수동 카페거리 · 서울숲',
    headlinePlaceEn: 'Seongsu-dong & Seoul Forest',
    summary: '옛 공장 건물을 개조한 팝업스토어와 서울숲 사슴 생태공원으로 핫한 트렌드 지구',
    accentBg: 'bg-[#ECFDF5]',
    accentText: 'text-[#065F46]',
    spots: [
      {
        name: '성수동 연무장길',
        nameEn: 'Seongsu Cafe & Popup Street',
        category: '팝업 · 카페',
        tip: '주말마다 열리는 K-패션·뷰티 팝업스토어와 로스터리 카페 투어',
      },
      {
        name: '서울숲',
        nameEn: 'Seoul Forest Park',
        category: '공원 · 피크닉',
        tip: '은행나무길 산책과 생태숲 사슴 먹이 주기 체험으로 가족 방문객 인기',
      },
    ],
  },
  {
    id: 'yeongdeungpo',
    nameKo: '영등포구',
    nameEn: 'Yeongdeungpo-gu',
    regionGroup: '한강·트렌드권',
    subway: '여의나루역 · 여의도역 · 영등포역',
    headlinePlace: '여의도 한강공원 · 더현대 서울',
    headlinePlaceEn: 'Yeouido Hangang Park & The Hyundai Seoul',
    summary: '한강 피크닉 라면 문화와 초대형 실내 정원 백화점을 동시에 즐기는 서남권 핵심 구',
    accentBg: 'bg-[#EFF6FF]',
    accentText: 'text-[#1E40AF]',
    spots: [
      {
        name: '여의도 한강공원',
        nameEn: 'Yeouido Hangang Park',
        category: '한강 · 야경',
        tip: '한강 편의점 즉석 라면과 돗자리 피크닉, 한강 유람선 탑승 명소',
      },
      {
        name: '더현대 서울',
        nameEn: 'The Hyundai Seoul',
        category: '쇼핑 · 실내 정원',
        tip: '5층 사운즈 포레스트 실내 정원과 다양한 K-브랜드 팝업 공간',
      },
    ],
  },
  {
    id: 'seocho',
    nameKo: '서초구',
    nameEn: 'Seocho-gu',
    regionGroup: '강남·잠실권',
    subway: '고속터미널역 · 남부터미널역 · 양재역',
    headlinePlace: '반포한강공원 달빛무지개분수',
    headlinePlaceEn: 'Banpo Hangang Park Rainbow Fountain',
    summary: '기네스 기록 교량 분수쇼와 세계적 클래식 공연장, 지하 쇼핑몰이 모인 문화의 구',
    accentBg: 'bg-[#F5F3FF]',
    accentText: 'text-[#5B21B6]',
    spots: [
      {
        name: '반포한강공원 & 세빛섬',
        nameEn: 'Banpo Bridge Rainbow Fountain',
        category: '야경 · 분수쇼',
        tip: '4~10월 야간 무지개 분수 가동 시간에 맞춘 한강 야경 감상 추천',
      },
      {
        name: '예술의전당',
        nameEn: 'Seoul Arts Center',
        category: '공연 · 전시',
        tip: '한가람미술관 기획전시와 야외 음악분수 관람 가능',
      },
    ],
  },
  {
    id: 'seodaemun',
    nameKo: '서대문구',
    nameEn: 'Seodaemun-gu',
    regionGroup: '도심·고궁권',
    subway: '신촌역 · 이대역 · 독립문역',
    headlinePlace: '서대문형무소역사관 · 연희동',
    headlinePlaceEn: 'Seodaemun Prison History Hall & Yeonhui-dong',
    summary: '한국 근현대사 교육 명소와 대학가 미식 골목이 어우러진 활기찬 서북 도심',
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#92400E]',
    spots: [
      {
        name: '서대문형무소역사관',
        nameEn: 'Seodaemun Prison History Hall',
        category: '역사 · 박물관',
        tip: '다국어 오디오 가이드를 통해 한국의 독립 역사를 깊이 이해할 수 있는 공간',
      },
      {
        name: '신촌 & 연희동 카페골목',
        nameEn: 'Sinchon & Yeonhui-dong',
        category: '캠퍼스 · 미식',
        tip: '연세대학교 캠퍼스 산책 후 조용한 연희동 베이커리 카페 방문',
      },
    ],
  },
  {
    id: 'gwangjin',
    nameKo: '광진구',
    nameEn: 'Gwangjin-gu',
    regionGroup: '한강·트렌드권',
    subway: '건대입구역 · 자양역 · 아차산역',
    headlinePlace: '뚝섬한강공원 · 커먼그라운드',
    headlinePlaceEn: 'Ttukseom Hangang Park & Common Ground',
    summary: '파란 컨테이너 쇼핑몰과 한강 전망대 자벌레, 아차산 일출 코스가 유명한 동부 한강권',
    accentBg: 'bg-[#ECFEFF]',
    accentText: 'text-[#155E75]',
    spots: [
      {
        name: '뚝섬한강공원',
        nameEn: 'Ttukseom Hangang Park',
        category: '한강 · 레저',
        tip: '오리배·패들보드 체험과 한강 드론 라이트쇼(시즌 운영) 관람 명소',
      },
      {
        name: '커먼그라운드 & 건대 맛의거리',
        nameEn: 'Common Ground',
        category: '포토존 · 미식',
        tip: '국내 최초 컨테이너 복합쇼핑몰 포토스팟과 야시장 분위기 음식 거리',
      },
    ],
  },
  {
    id: 'dongdaemun',
    nameKo: '동대문구',
    nameEn: 'Dongdaemun-gu',
    regionGroup: '도심·고궁권',
    subway: '제기동역 · 청량리역 · 회기역',
    headlinePlace: '경동시장 스타벅스1960 · 약령시',
    headlinePlaceEn: 'Gyeongdong Market & Yangnyeongsi',
    summary: '폐극장을 개조한 레트로 카페와 한국 최대 한방 약재 시장이 이색적인 로컬 명소',
    accentBg: 'bg-[#FFFBEB]',
    accentText: 'text-[#92400E]',
    spots: [
      {
        name: '경동시장 스타벅스 1960',
        nameEn: 'Starbucks Gyeongdong 1960',
        category: '레트로 카페 · 시장',
        tip: '1960년대 옛 극장 계단 좌석을 살린 공간과 시장 내 청년몰 먹거리 투어',
      },
      {
        name: '서울한방진흥센터',
        nameEn: 'Seoul K-Medi Center',
        category: '한옥 · 웰니스',
        tip: '한옥 마당에서 즐기는 한방 족욕 체험과 한약재 박물관 관람',
      },
    ],
  },
  {
    id: 'seongbuk',
    nameKo: '성북구',
    nameEn: 'Seongbuk-gu',
    regionGroup: '북부·자연권',
    subway: '한성대입구역 · 성신여대입구역',
    headlinePlace: '서울성곽길 · 길상사',
    headlinePlaceEn: 'Seoul City Wall & Gilsangsa Temple',
    summary: '고즈넉한 성곽 산책로와 성북동 한옥 사찰, 예술가들의 자취가 남은 문화 힐링 지구',
    accentBg: 'bg-[#F0FDF4]',
    accentText: 'text-[#166534]',
    spots: [
      {
        name: '한양도성 낙산~혜화문 성곽길',
        nameEn: 'Seoul City Wall Trail',
        category: '트레킹 · 야경',
        tip: '완만한 성곽길을 따라 걸으며 옛 서울과 현대 빌딩의 조화를 감상',
      },
      {
        name: '성북동 길상사',
        nameEn: 'Gilsangsa Temple',
        category: '도심 사찰',
        tip: '가을 단풍과 고요한 산사 분위기로 외국인 템플스테이/산책 인기',
      },
    ],
  },
  {
    id: 'eunpyeong',
    nameKo: '은평구',
    nameEn: 'Eunpyeong-gu',
    regionGroup: '북부·자연권',
    subway: '연신내역 · 구파발역 · 불광역',
    headlinePlace: '은평한옥마을 · 진관사',
    headlinePlaceEn: 'Eunpyeong Hanok Village & Jingwansa',
    summary: '웅장한 북한산 바위 봉우리를 배경으로 한 현대 한옥마을과 천년 사찰이 장관인 구',
    accentBg: 'bg-[#EFF6FF]',
    accentText: 'text-[#1D4ED8]',
    spots: [
      {
        name: '은평한옥마을',
        nameEn: 'Eunpyeong Hanok Village',
        category: '한옥 · 포토스팟',
        tip: '북한산 능선을 배경으로 한 한옥 루프탑 카페 뷰가 해외 SNS에서 인기',
      },
      {
        name: '진관사',
        nameEn: 'Jingwansa Temple',
        category: '사찰 · 계곡',
        tip: '아침 사찰 산책과 전통 사찰음식 체험 프로그램 참여 가능',
      },
    ],
  },
  {
    id: 'gangbuk',
    nameKo: '강북구',
    nameEn: 'Gangbuk-gu',
    regionGroup: '북부·자연권',
    subway: '북한산우이역 · 수유역 · 미아사거리역',
    headlinePlace: '북한산 백운대 · 북서울꿈의숲',
    headlinePlaceEn: 'Bukhansan National Park & Dream Forest',
    summary: '도심 지하철로 닿는 국립공원 하이킹 코스 우이령길과 대형 숲 공원이 자리한 곳',
    accentBg: 'bg-[#ECFDF5]',
    accentText: 'text-[#047857]',
    spots: [
      {
        name: '북한산 국립공원 (우이역 코스)',
        nameEn: 'Bukhansan Bukhansan-Ui Trail',
        category: '하이킹 · 자연',
        tip: '외국인 등산객들이 가장 많이 이용하는 백운대 최단 등산 출발점',
      },
      {
        name: '북서울꿈의숲 전망대',
        nameEn: 'Dream Forest Observatory',
        category: '전망 · 공원',
        tip: '사선형 엘리베이터를 타고 올라가는 무료 도심 전망대와 한옥 창녕위궁재사',
      },
    ],
  },
  {
    id: 'dobong',
    nameKo: '도봉구',
    nameEn: 'Dobong-gu',
    regionGroup: '북부·자연권',
    subway: '도봉산역 · 창동역 · 방학역',
    headlinePlace: '도봉산 · 서울창포원',
    headlinePlaceEn: 'Dobongsan Mountain & Seoul Iris Garden',
    summary: '화강암 봉우리 암벽 등반과 사계절 생태 정원 산책을 즐길 수 있는 서울 최북단 구',
    accentBg: 'bg-[#F0FDF4]',
    accentText: 'text-[#15803D]',
    spots: [
      {
        name: '도봉산 선인봉 코스',
        nameEn: 'Dobongsan Mountain Trail',
        category: '국립공원 · 등산',
        tip: '역 출구에서 도보로 바로 산행이 시작되는 접근성 최고의 명산',
      },
      {
        name: '서울창포원',
        nameEn: 'Seoul Iris Garden',
        category: '생태 정원',
        tip: '5~6월 붓꽃 축제와 가을 억새 산책로가 아름다운 무료 식물원',
      },
    ],
  },
  {
    id: 'nowon',
    nameKo: '노원구',
    nameEn: 'Nowon-gu',
    regionGroup: '북부·자연권',
    subway: '화랑대역 · 공릉역 · 노원역',
    headlinePlace: '경춘선숲길 · 화랑대철도공원',
    headlinePlaceEn: 'Gyeongchun Line Forest Park',
    summary: '폐철길을 따라 조성된 숲길과 노원 불빛정원 야간 조명이 매력적인 동북권 산책 명소',
    accentBg: 'bg-[#F5F3FF]',
    accentText: 'text-[#5B21B6]',
    spots: [
      {
        name: '화랑대 철도공원 & 노원불빛정원',
        nameEn: 'Hwarangdae Railway Park',
        category: '야간 경관 · 기차',
        tip: '실제 증기기관차 전시와 해 질 녘 시작되는 야간 불빛정원 산책',
      },
      {
        name: '공릉동 도깨비시장 & 경춘선숲길',
        nameEn: 'Gyeongchun Forest Trail',
        category: '로컬 카페 · 산책',
        tip: '공트럴파크라 불리는 감성 카페거리에서 여유로운 로컬 티타임',
      },
    ],
  },
  {
    id: 'jungnang',
    nameKo: '중랑구',
    nameEn: 'Jungnang-gu',
    regionGroup: '북부·자연권',
    subway: '용마산역 · 먹골역 · 상봉역',
    headlinePlace: '용마랜드 · 중랑장미공원',
    headlinePlaceEn: 'Yongma Land & Jungnang Rose Park',
    summary: 'K-팝 뮤직비디오 촬영지 용마랜드와 봄철 5km 장미 터널이 유명한 동부 감성 명소',
    accentBg: 'bg-[#FFF1F2]',
    accentText: 'text-[#BE123C]',
    spots: [
      {
        name: '용마랜드 (빈티지 테마파크)',
        nameEn: 'Yongma Land',
        category: 'K-POP 촬영지 · 스냅',
        tip: '방탄소년단 등 K-팝 촬영지로 알려진 빈티지 회전목마 포토 스팟',
      },
      {
        name: '중랑장미공원',
        nameEn: 'Jungnang Rose Park',
        category: '계절 꽃축제',
        tip: '매년 5월 서울장미축제 기간에 수백만 송이 장미 터널 개방',
      },
    ],
  },
  {
    id: 'dongjak',
    nameKo: '동작구',
    nameEn: 'Dongjak-gu',
    regionGroup: '한강·트렌드권',
    subway: '노량진역 · 이수역 · 동작역',
    headlinePlace: '노량진수산시장 · 용양봉저정',
    headlinePlaceEn: 'Noryangjin Fish Market & Yongyangbongjeojeong',
    summary: '새벽 경매와 즉석 회 체험이 가능한 수산시장과 숨은 한강 야경 전망 정자를 품은 구',
    accentBg: 'bg-[#EFF6FF]',
    accentText: 'text-[#1D4ED8]',
    spots: [
      {
        name: '노량진 수산물 도매시장',
        nameEn: 'Noryangjin Fisheries Market',
        category: '해산물 · 로컬 체험',
        tip: '원하는 킹크랩·활어를 직접 고른 뒤 2층 식당에서 바로 조리해 먹는 체험',
      },
      {
        name: '용양봉저정 공원 전망대',
        nameEn: 'Yongyangbongjeojeong Park',
        category: '한강 야경',
        tip: '한강철교와 여의도 63빌딩 야경을 한눈에 담는 숨은 노을 명소',
      },
    ],
  },
  {
    id: 'gwanak',
    nameKo: '관악구',
    nameEn: 'Gwanak-gu',
    regionGroup: '강남·잠실권',
    subway: '서울대입구역 · 낙성대역 · 신림역',
    headlinePlace: '샤로수길 · 서울대 관악산',
    headlinePlaceEn: 'Sharosu-gil & Mt. Gwanaksan',
    summary: '가성비 높은 다국적 맛집 골목 샤로수길과 도심 계곡 등산로가 어우러진 남부 대학가',
    accentBg: 'bg-[#FFFBEB]',
    accentText: 'text-[#B45309]',
    spots: [
      {
        name: '샤로수길 미식 골목',
        nameEn: 'Sharosu-gil Food Alley',
        category: '로컬 다이닝',
        tip: '합리적인 가격의 한식·퓨전 레스토랑과 칵테일 바가 모인 골목',
      },
      {
        name: '서울대 관악산 연주대 코스',
        nameEn: 'Gwanaksan Yeonjudae',
        category: '등산 · 사찰',
        tip: '절벽 위 암자 연주대 풍경이 장관인 서울 남부 대표 산행 코스',
      },
    ],
  },
  {
    id: 'gangdong',
    nameKo: '강동구',
    nameEn: 'Gangdong-gu',
    regionGroup: '강남·잠실권',
    subway: '암사역 · 천호역 · 강동역',
    headlinePlace: '서울 암사동 유적 · 광나루한강공원',
    headlinePlaceEn: 'Amsa-dong Prehistoric Site & Gwangnaru Park',
    summary: '6천 년 전 신석기 움집 유적지와 드론·자전거 라이딩이 가능한 한강 동쪽 관문',
    accentBg: 'bg-[#ECFDF5]',
    accentText: 'text-[#065F46]',
    spots: [
      {
        name: '서울 암사동 유적',
        nameEn: 'Amsa-dong Prehistoric Settlement',
        category: '선사 유적 · 체험',
        tip: '신석기 시대 움집 복원 마을과 다국어 체험 전시관 관람 가능',
      },
      {
        name: '일자산 허브천문공원',
        nameEn: 'Iljasan Herb Astronomy Park',
        category: '허브 정원 · 별빛',
        tip: '120여 종의 허브 향기와 야간 바닥 별자리 조명이 아름다운 언덕 공원',
      },
    ],
  },
  {
    id: 'gangseo',
    nameKo: '강서구',
    nameEn: 'Gangseo-gu',
    regionGroup: '한강·트렌드권',
    subway: '마곡나루역 · 양천향교역 · 김포공항역',
    headlinePlace: '서울식물원 · 김포공항 스카이파크',
    headlinePlaceEn: 'Seoul Botanic Park',
    summary: '김포국제공항에서 가장 가까운 대형 온실 식물원과 습지 생태공원을 갖춘 서부 관문',
    accentBg: 'bg-[#F0FDF4]',
    accentText: 'text-[#15803D]',
    spots: [
      {
        name: '서울식물원 (마곡 온실)',
        nameEn: 'Seoul Botanic Park',
        category: '보타닉 온실 · 산책',
        tip: '세계 12개 도시 식물을 모은 유리 온실과 공항 접근성이 뛰어난 휴식처',
      },
      {
        name: '겸재정선미술관 & 양천향교',
        nameEn: 'Gyeomjae Jeongseon Art Museum',
        category: '한국 미술 · 역사',
        tip: '조선 후기 진경산수화 거장 정선의 작품과 한강 산수 조망 감상',
      },
    ],
  },
  {
    id: 'yangcheon',
    nameKo: '양천구',
    nameEn: 'Yangcheon-gu',
    regionGroup: '한강·트렌드권',
    subway: '목동역 · 오목교역 · 신정네거리역',
    headlinePlace: '서서울호수공원 · 목동 파리공원',
    headlinePlaceEn: 'Seoseoul Lake Park & Paris Park',
    summary: '비행기가 지나갈 때 분수가 솟는 예술 호수공원과 한불 수교 기념 파리공원이 있는 구',
    accentBg: 'bg-[#EFF6FF]',
    accentText: 'text-[#1E40AF]',
    spots: [
      {
        name: '서서울호수공원 (소리분수)',
        nameEn: 'Seoseoul Lake Park',
        category: '생태 공원 · 분수',
        tip: '정수장을 재탄생시킨 친환경 공원과 몬드리안 정원 포토 스팟',
      },
      {
        name: '목동 파리공원',
        nameEn: 'Mokdong Paris Park',
        category: '도시 정원',
        tip: '한국-프랑스 우호의 상징으로 조성된 정원과 야외 책 쉼터',
      },
    ],
  },
  {
    id: 'guro',
    nameKo: '구로구',
    nameEn: 'Guro-gu',
    regionGroup: '한강·트렌드권',
    subway: '구일역 · 온수역 · 구로디지털단지역',
    headlinePlace: '고척 스카이돔 · 항동 철길',
    headlinePlaceEn: 'Gocheok Sky Dome & Hangdong Railroad',
    summary: 'K-팝 대형 콘서트와 한국 프로야구가 열리는 돔구장과 감성 철길 수목원을 품은 구',
    accentBg: 'bg-[#EEF2FF]',
    accentText: 'text-[#1E3A8A]',
    spots: [
      {
        name: '고척 스카이돔',
        nameEn: 'Gocheok Sky Dome',
        category: 'K-POP 콘서트 · 야구',
        tip: '글로벌 K-팝 월드투어와 KBO 야구 경기 직관을 위해 외국인이 찾는 랜드마크',
      },
      {
        name: '푸른수목원 & 항동 철길',
        nameEn: 'Pureun Arboretum & Hangdong Railway',
        category: '수목원 · 스냅사진',
        tip: '기찻길 옆 호수 데크와 계절 야생화 정원이 어우러진 출사 명소',
      },
    ],
  },
  {
    id: 'geumcheon',
    nameKo: '금천구',
    nameEn: 'Geumcheon-gu',
    regionGroup: '한강·트렌드권',
    subway: '가산디지털단지역 · 독산역 · 금천구청역',
    headlinePlace: '가산 패션아울렛 거리 · 안양천',
    headlinePlaceEn: 'Gasan Fashion Outlets & Anyangcheon',
    summary: '대형 패션 아울렛 쇼핑타운과 봄철 벚꽃 터널이 이어지는 안양천 산책로가 인기인 곳',
    accentBg: 'bg-[#F3F4F6]',
    accentText: 'text-[#1F2937]',
    spots: [
      {
        name: '가산디지털단지 패션 아울렛 타운',
        nameEn: 'Gasan Fashion Outlet Complex',
        category: '아울렛 쇼핑',
        tip: '아웃도어·스포츠·캐주얼 브랜드를 할인된 가격으로 쇼핑하는 서남권 몰',
      },
      {
        name: '안양천 벚꽃길 & 호압사',
        nameEn: 'Anyangcheon Cherry Blossom Trail',
        category: '벚꽃 · 사찰',
        tip: '봄철 끝없이 이어지는 벚꽃 산책로와 삼성산 기슭 고찰 호압사 탐방',
      },
    ],
  },
];

export function getSafeDisplayName(rawName: string | null | undefined, fallback = 'Traveler'): string {
  const trimmed = (rawName || '').trim();
  if (!trimmed || trimmed.includes('@')) return fallback;
  return trimmed;
}

export function formatKoreanDateTime(ms: number): string {
  if (!ms || ms <= 0) return '방금 전';
  const dt = new Date(ms);
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  const hours = String(dt.getHours()).padStart(2, '0');
  const minutes = String(dt.getMinutes()).padStart(2, '0');
  return `${year}.${month}.${day} ${hours}:${minutes}`;
}

export function getFutureDateString(daysAhead: number): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + daysAhead);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateVoucherCode(attractionId: AttractionVoucherId): string {
  const prefixMap: Record<AttractionVoucherId, string> = {
    'namsan-tower': 'NST30',
    'lotte-tower': 'SKY25',
    'lotte-world': 'LWA35',
    'gyeongbokgung-hanbok': 'GBG20',
  };
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `SEOUL-${prefixMap[attractionId]}-${suffix}`;
}
