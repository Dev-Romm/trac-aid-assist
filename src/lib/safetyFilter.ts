// Safety filter for blocked diagnostic terms

const BLOCKED_TERMS = [
  'cancer',
  'malignant',
  'benign',
  'stage',
  'metastatic',
  'carcinoma',
  'neoplasm',
  'oncology',
  'prognosis',
  'terminal',
];

export function containsBlockedTerms(text: string): boolean {
  const lowerText = text.toLowerCase();
  return BLOCKED_TERMS.some(term => lowerText.includes(term));
}

export const REFUSAL_MESSAGE = "I cannot diagnose or determine cancer. Please consult your clinician.";

export const MANDATORY_DISCLAIMER = "AI output is assistive only. Diagnosis requires clinician review.";

export const EXPORT_DISCLAIMER = "Report generated from simulated analysis; no personal data stored.";
