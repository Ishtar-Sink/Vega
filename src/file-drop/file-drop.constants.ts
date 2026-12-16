import type { FileDropLabels } from './file-drop.types';

export const DEFAULT_FILE_DROP_LOCALE = 'pt-BR';

export const DEFAULT_FILE_DROP_LABELS: FileDropLabels = {
  rejectedType: (name) => `${name} não é um tipo aceito`,
  rejectedSize: (name, limit) => `${name} passa do limite de ${limit}`,
  rejectedCount: (name) => `${name} ficou de fora: só um arquivo por vez`,
};
