import type { CopyButtonLabels } from './copy-button.types';

export const DEFAULT_COPY_BUTTON_LABEL = 'Copiar';

export const DEFAULT_COPY_BUTTON_LABELS: CopyButtonLabels = {
  copied: 'Copiado',
  failed: 'Não foi possível copiar',
};

/** Tempo, em milissegundos, em que o aviso fica antes de o botão voltar ao início. */
export const FEEDBACK_MS = 2000;
