/**
 * Verification specification for Firestore Security Rules ("Dirty Dozen" checks).
 * Intended for execution against the Firebase Emulator Suite (`@firebase/rules-unit-testing`).
 */
export const dirtyDozenSecurityCases = [
  { name: 'Unauthenticated create on projects', collection: 'projects', expected: 'PERMISSION_DENIED' },
  { name: 'Non-admin update on siteConfig/main', collection: 'siteConfig', expected: 'PERMISSION_DENIED' },
  { name: 'Unverified admin email spoof on posts', collection: 'posts', expected: 'PERMISSION_DENIED' },
  { name: 'Shadow field injection on inquiries create', collection: 'inquiries', expected: 'PERMISSION_DENIED' },
  { name: 'Unauthenticated list on inquiries (PII)', collection: 'inquiries', expected: 'PERMISSION_DENIED' },
  { name: 'Non-admin self-registration in admins', collection: 'admins', expected: 'PERMISSION_DENIED' },
  { name: 'Oversized message (>1500 chars) on inquiries', collection: 'inquiries', expected: 'PERMISSION_DENIED' },
  { name: 'Invalid initial status on inquiries create', collection: 'inquiries', expected: 'PERMISSION_DENIED' },
  { name: 'Client-spoofed timestamp on projects create', collection: 'projects', expected: 'PERMISSION_DENIED' },
  { name: 'Invalid oversized document ID', collection: 'projects', expected: 'PERMISSION_DENIED' },
  { name: 'Out-of-range progressPercent on projects', collection: 'projects', expected: 'PERMISSION_DENIED' },
  { name: 'Immutable createdAt mutation on projects update', collection: 'projects', expected: 'PERMISSION_DENIED' },
] as const;
