# Firestore Security Specification

## 1. Data Invariants
1. Public catalog collections (`siteConfig`, `projects`, `posts`, `testimonials`) contain non-PII corporate portfolio data and are readable by website visitors, while all writes require a verified Administrator (`isAdmin()`).
2. `inquiries` contains visitor PII (`fullName`, `email`, `phone`). Only verified Administrators (`isAdmin()`) may `get`, `list`, `update`, or `delete` inquiries. Visitors may submit a new inquiry only with strictly validated fields, bounded string lengths, `status == 'new'`, and server timestamps (`request.time`).
3. `admins` is readable and writable strictly by verified Administrators (`isAdmin()`), preventing self-assigned privilege escalation.
4. All document IDs must satisfy `isValidId(id)` (`^[a-zA-Z0-9_-]+$`, max 128 chars).
5. All string fields enforce explicit `.size()` boundaries; all create/update operations validate exact key allowlists (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update) and preserve immutable `createdAt`/`createdBy` fields.

## 2. The "Dirty Dozen" Payloads
1. Unauthenticated write to `projects/{id}` — expected `PERMISSION_DENIED`.
2. Non-admin verified user write to `siteConfig/main` — expected `PERMISSION_DENIED`.
3. Spoofed admin email (`email: 'engr4uc@gmail.com'`, `email_verified: false`) attempting write to `posts/{id}` — expected `PERMISSION_DENIED`.
4. Shadow field injection (`isAdmin: true` or `extraField: 1`) on `inquiries/{id}` create — expected `PERMISSION_DENIED`.
5. Unauthenticated `get` or `list` on `inquiries/{id}` (PII scrape attempt) — expected `PERMISSION_DENIED`.
6. Self-promotion create on `admins/{uid}` by non-admin user — expected `PERMISSION_DENIED`.
7. Oversized `message` (>1500 chars) on `inquiries/{id}` create — expected `PERMISSION_DENIED`.
8. Invalid `status: 'contacted'` on initial `inquiries/{id}` create — expected `PERMISSION_DENIED`.
9. Client-spoofed `createdAt` timestamp (not equal to `request.time`) on `projects/{id}` create — expected `PERMISSION_DENIED`.
10. Invalid document ID containing path traversal or oversized string (`id.size() > 128`) — expected `PERMISSION_DENIED`.
11. Invalid `progressPercent` (< 0 or > 100) on `projects/{id}` write — expected `PERMISSION_DENIED`.
12. Mutating immutable `createdBy` or `createdAt` during `projects/{id}` update — expected `PERMISSION_DENIED`.
