import type { BreadcrumbsLabels } from './breadcrumbs.types';

export const DEFAULT_BREADCRUMBS_LABELS: BreadcrumbsLabels = {
  navigation: 'Trilha',
  more: 'Mais níveis',
};

export const DEFAULT_MAX_ITEMS = 4;

/** O primeiro nível, o botão de mais e o atual. */
export const MIN_VISIBLE_ITEMS = 3;

export const MIN_TAIL_ITEMS = 1;
