import type { NumberFieldLabels } from './number-field.types';

export const DEFAULT_NUMBER_FIELD_LABELS: NumberFieldLabels = {
  decrease: (label) => `Diminuir ${label}`,
  increase: (label) => `Aumentar ${label}`,
};
