# Firestore Security Specification (`il_lass_admin`)

## 1. Data Invariants
1. **Default Deny:** Every unspecified Firestore path under `/databases/{database}/documents` is strictly denied for both read and write operations.
2. **Verified Admin-Only Mutations:** Only an authenticated user whose token has `email_verified == true` AND either matches the bootstrapped owner email (`ilyesbarbou@gmail.com`) or possesses an `/admins/{uid}` document may create, update, or delete `/cms_entries/{entryId}`.
3. **Immutable Identity & Structural Anchors:** On `/cms_entries/{entryId}` creation, `id` must match `{entryId}`, `updatedBy` must equal `request.auth.uid`, and both `createdAt` and `updatedAt` must equal `request.time`. On update, `id`, `section`, `targetKey`, and `createdAt` are immutable, while only `operation`, `isPublished`, `sortOrder`, `data`, `dataFr`, `updatedBy`, and `updatedAt` may change.
4. **No Ghost Fields or Oversized Maps (Denial-of-Wallet Prevention):** Exact key allowlisting (`hasAll` + `hasOnly`) and strict type/length constraints reject shadow fields (`isAdmin`, `bypass`), non-enum `section`/`operation`, numeric out-of-range `sortOrder`, and oversized `data`/`dataFr` maps (`size() <= 35`).
5. **Query Enforcer (No Blanket Reads):** Public portfolio queries on `cms_entries` must filter `where('isPublished', '==', true)` cleanly enforced on `resource.data.isPublished == true`. No `allow read: if true;` rules exist. Private `admins/{adminId}` documents deny `list` and restrict `get` strictly to self or bootstrapped admin.

---

## 2. The "Dirty Dozen" Attack Payloads (Must All Return `PERMISSION_DENIED`)
1. **Unauthenticated Create:** Anonymous client calls `setDoc` on `cms_entries/films__evil` -> Denied (`!isVerifiedUser()`).
2. **Non-Admin Verified User Write:** Authenticated Google user `attacker@gmail.com` (`email_verified: true`) writes a new portfolio item -> Denied (`!isAdmin()`).
3. **Email Spoofing (`email_verified: false`):** User claims `ilyesbarbou@gmail.com` with `email_verified: false` -> Denied (`request.auth.token.email_verified == true`).
4. **Shadow Field Injection on Create:** Admin sends `{ ..., ghostField: true }` on create -> Denied (`hasOnly(...)`).
5. **Update-Gap / Field Tampering:** Admin attempts to mutate `section` or `targetKey` or `createdAt` during `updateDoc` -> Denied (`affectedKeys().hasOnly(...)` & immutability assertions).
6. **Spoofed Author Identity:** Admin sets `updatedBy: "other-uid-123"` instead of `request.auth.uid` -> Denied (`updatedBy == request.auth.uid`).
7. **Forged Client Timestamp:** Admin passes historical or future `Date` in `updatedAt` or `createdAt` instead of server `request.time` -> Denied (`== request.time`).
8. **Invalid Document ID Poisoning:** Attacker targets `/cms_entries/foo..$bar!!1234` (>128 chars or invalid chars) -> Denied (`isValidId`).
9. **Unauthorized Section / Operation Enum:** Write with `section: "users"` or `operation: "nuke"` -> Denied (`in [...]` enum check).
10. **Map Size Exhaustion Attack:** Write where `data` map contains `> 35` keys or non-map type (e.g. JSON stringification) -> Denied (`data is map && data.size() <= 35`).
11. **Unbounded Query Scraping:** Unauthenticated client queries `collection(db, 'cms_entries')` without `where('isPublished', '==', true)` -> Denied (`resource.data.isPublished == true || isAdmin()`).
12. **Privilege Escalation via `admins`:** Authenticated non-admin attempts `setDoc(doc(db, 'admins', myUid), { uid: myUid, role: 'admin', ... })` -> Denied (`allow create, update, delete: if false`).
