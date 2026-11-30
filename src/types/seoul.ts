import type { AttractionVoucherId } from '../data/seoulDistricts';

export interface VisitorReview {
  id: string;
  ownerUid: string;
  ownerName: string;
  authorName: string;
  nationality: string;
  districtId: string;
  districtName: string;
  placeName: string;
  rating: number;
  content: string;
  likesCount: number;
  isBestComment: boolean;
  bestAwardVoucherTitle: string;
  createdAtMs: number;
  createdAtText: string;
}

export interface AttractionVoucher {
  id: string;
  reviewId: string;
  recipientUid: string;
  recipientName: string;
  attractionId: AttractionVoucherId;
  attractionName: string;
  districtName: string;
  discountLabel: string;
  voucherCode: string;
  status: 'active' | 'used';
  issuedByUid: string;
  expiresDate: string;
  createdAtMs: number;
}

export interface MemberProfile {
  id: string;
  uid: string;
  name: string;
  nationality: string;
  firstLoginAtMs: number;
  firstLoginText: string;
}

export interface WithdrawnMemberProfile {
  id: string;
  uid: string;
  name: string;
  withdrawnAtMs: number;
  withdrawnText: string;
}
