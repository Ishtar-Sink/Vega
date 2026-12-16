import type { AttachmentListLabels } from './attachment-list.types';

export const DEFAULT_ATTACHMENT_LIST_LOCALE = 'pt-BR';

export const DEFAULT_ATTACHMENT_LIST_LABELS: AttachmentListLabels = {
  open: (name) => `Abrir ${name}`,
  remove: (name) => `Remover ${name}`,
};
