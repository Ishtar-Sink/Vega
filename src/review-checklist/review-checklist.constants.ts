import type { ReviewValue } from './review-checklist.types';

export const REVIEW_OPTIONS = [
  { value: 'ok', tone: 'toneSuccess' },
  { value: 'fail', tone: 'toneDanger' },
  { value: 'na', tone: 'toneNeutral' },
] as const;

export const DEFAULT_REVIEW_LABELS: Record<ReviewValue, string> = {
  ok: 'Ok',
  fail: 'Falhou',
  na: 'N/A',
};
