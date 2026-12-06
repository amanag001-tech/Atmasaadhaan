# AtmaSaadhaan Firestore Security Specification

## 1. Data Invariants
- Every document in `student_stories/{storyId}` MUST match `isValidId(storyId)` (`<= 120` chars, `^[a-zA-Z0-9_-]+$`), match `data.id == storyId`, enforce exact allowed/required keys (`hasAll` + `hasOnly`), enforce `createdAt == request.time`, contain ZERO PII (`email`, `phone`, `address`), restrict `category` to `['ttc', 'sadhana-51', 'sessions']`, and keep `rating` within `1..5`.
- Public visitors may read `student_stories` (`isUserSubmitted == true`) and create new stories passing `isValidStudentStory(incoming())`, while only verified admins (`AMAN.AG001@gmail.com`, `atmasaadhaan@gmail.com`, or `/admins/{uid}`) may update or delete stories.
- Default-deny catch-all `match /{document=**} { allow read, write: if false; }` blocks all unspecified collections.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Reject / Be Blocked)
1. Document ID > 128 chars or containing slashes/special chars (`../admin/x`).
2. Missing required fields (e.g., omitting `quote` or `createdAt`).
3. Shadow/ghost field injection (`isVerified: true`, `email: 'leak@example.com'`, `role: 'admin'`).
4. Forged `createdAt` client timestamp (`createdAt !== request.time`).
5. Spoofed `category: 'google'` to inject fake Google Business reviews.
6. Spoofed `isUserSubmitted: false` to masquerade as seeded graduate case study.
7. Oversized `quote` (> 1600 chars) or `name` (> 80 chars) denial-of-wallet string.
8. Non-integer / out-of-range rating (`rating: 99`, `rating: 0`, `rating: "5"`).
9. `data.id !== storyId` mismatch.
10. Unverified email claim spoofing (`token.email == 'AMAN.AG001@gmail.com'`, `token.email_verified == false`) attempting `delete`.
11. Unauthenticated or non-admin attempting `update` or `delete` on another student's story.
12. Creating `/admins/{uid}` self-privilege escalation document by a regular user.
