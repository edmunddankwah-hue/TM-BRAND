# Security Specification — TM Brand RBAC & Storefront

## Data Invariants
1. Only the verified Creator (`role == 'creator'`, bootstrapped as `edmunddankwah@gmail.com` with `email_verified == true`) can create, update, or revoke documents in `/roles/{roleId}`.
2. Authorized Administrators (`role == 'admin'`) and the Creator can read/write `/settings/brand`, `/products/{productId}`, and `/collections/{collectionId}`, including draft items.
3. Public storefront visitors can only read published `/products` (`isPublished == true`), published `/collections` (`isPublished == true`), and `/settings/brand`. They cannot read `/roles`, draft products, or perform any writes.
4. No user can self-assign roles, spoof `grantedByUid` / `updatedByUid`, backdate `createdAt`, or inject undeclared fields.
5. Every document ID, string length, numeric range, URL prefix, and array bound is strictly enforced.

## Dirty Dozen Adversarial Payloads
1. **Self-Role Escalation**: Unprivileged user attempts `create /roles/attacker@example.com` with `{ role: 'admin' }`. -> `PERMISSION_DENIED`.
2. **Admin Promoting Self to Creator**: Existing `admin` attempts `update /roles/admin@example.com` with `{ role: 'creator' }`. -> `PERMISSION_DENIED`.
3. **Unverified Email Spoof**: Caller presents token `{ email: 'edmunddankwah@gmail.com', email_verified: false }` and tries to read `/roles`. -> `PERMISSION_DENIED`.
4. **Ghost / Shadow Field Injection**: Admin attempts `create /products/tm-prod-999` adding `isSuperVerified: true`. -> `PERMISSION_DENIED`.
5. **UID Spoofing**: Admin attempts `update /settings/brand` with `updatedByUid: 'someone-else'`. -> `PERMISSION_DENIED`.
6. **Public Listing Drafts**: Anonymous visitor runs `list /products` without `where('isPublished', '==', true)`. -> `PERMISSION_DENIED`.
7. **PII Enumeration**: Signed-in non-admin runs `list /roles`. -> `PERMISSION_DENIED`.
8. **Invalid / Oversized Document ID**: Admin attempts `create /products/` with 200-char ID or invalid chars (`../x`). -> `PERMISSION_DENIED`.
9. **Timestamp Forgery**: Admin attempts `create /products/tm-prod-101` with client-forged `createdAt` instead of `request.time`. -> `PERMISSION_DENIED`.
10. **Immutable Field Mutation**: Admin attempts `update /products/tm-prod-001` changing `createdAt`. -> `PERMISSION_DENIED`.
11. **Value Poisoning on Whitelisted Key**: Admin attempts `update /products/tm-prod-001` with `priceGHS: -500` or `images` containing 50 items. -> `PERMISSION_DENIED`.
12. **Creator Account Deletion**: Admin attempts `delete /roles/edmunddankwah@gmail.com`. -> `PERMISSION_DENIED`.
