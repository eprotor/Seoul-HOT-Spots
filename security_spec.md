# Firestore Security Specification (`security_spec.md`)

## 1. Data Invariants
1. **Default-Deny & Verified Identity**: All collections default to `allow read, write: if false`. All mutations require `request.auth != null` and `request.auth.token.email_verified == true`.
2. **Single Hardcoded Admin**: Only verified `eprotor@gmail.com` (`isAdmin()`) can select Best Comments (`isBestComment`, `bestAwardVoucherTitle`), issue/revoke `vouchers`, list all `members`, or manage `withdrawnMembers`.
3. **Review Creation Integrity**: A user creating a `reviews/{reviewId}` document must set `ownerUid == request.auth.uid`, `likesCount == 0`, `isBestComment == false`, `bestAwardVoucherTitle == ''`, `visibility == 'public'`, and server timestamps `request.time`.
4. **Atomic Like Synchronization**: Creating `reviewLikes/{reviewId}__{uid}` must atomically increment `reviews/{reviewId}.likesCount` by exactly `+1` via `getAfter` / `existsAfter` in the same Firestore batch. Deleting `reviewLikes/{reviewId}__{uid}` must atomically decrement `reviews/{reviewId}.likesCount` by `-1`.
5. **PII & Secret Voucher Code Isolation**: `members/{uid}` and `vouchers/{voucherId}` (containing `voucherCode`) are readable ONLY by the owning user (`request.auth.uid`) or `isAdmin()`. Public Best Comment showcase uses non-secret fields on `reviews/{reviewId}`.
6. **Withdrawn Member Revocation**: Users listed in `withdrawnMembers/{uid}` are immediately blocked from creating/updating/deleting reviews, likes, or redeeming vouchers.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return `PERMISSION_DENIED`)
1. **Self-Assigned Best Comment**: Non-admin creates `reviews/r1` with `isBestComment: true`.
2. **Inflated Initial Likes**: User creates `reviews/r1` with `likesCount: 999`.
3. **Author Spoofing**: User A creates `reviews/r1` with `ownerUid: "userB"`.
4. **Client Timestamp Forgery**: User creates `reviews/r1` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
5. **Shadow Ghost Field**: User updates `reviews/r1` with `{ content: "Great!", adminOverride: true }`.
6. **Non-Admin Best Comment Escalation**: Review author updates their own `reviews/r1` to set `isBestComment: true` or `bestAwardVoucherTitle: "N서울타워 30% 할인권"`.
7. **Orphaned Like Without Counter Sync**: User creates `reviewLikes/r1__uid` without atomically incrementing `reviews/r1.likesCount` in the same batch.
8. **Double Like ID Bypass**: User creates `reviewLikes/custom_id` where document ID != `{reviewId}__{uid}`.
9. **Non-Admin Voucher Issuance**: Non-admin creates `vouchers/v1` for themselves (`recipientUid == request.auth.uid`).
10. **Other User Voucher Read/List**: User B attempts `get` on `vouchers/v_for_userA` or `list` on `vouchers` without `where('recipientUid', '==', userB)`.
11. **Voucher Code Tampering**: Winner updates `vouchers/v1` to change `voucherCode` or reset `status: "used"` back to `"active"`.
12. **Unverified Admin Email Spoof**: Request with `token.email == 'eprotor@gmail.com'` and `token.email_verified == false` attempts admin write on `vouchers/v1`.
