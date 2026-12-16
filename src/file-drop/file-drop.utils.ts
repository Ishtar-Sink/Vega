import { formatSize } from '../attachment-list/attachment-list.utils';
import type { FileDropLabels } from './file-drop.types';

interface FileRules {
  accept: string | undefined;
  maxSize: number | undefined;
  multiple: boolean;
  locale: string;
  texts: FileDropLabels;
}

function matchesAccept(file: File, accept: string | undefined): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  return accept
    .split(',')
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean)
    .some((part) => {
      if (part.startsWith('.')) return name.endsWith(part);
      if (part.endsWith('/*')) return file.type.startsWith(part.slice(0, -1));
      return file.type === part;
    });
}

/** Separa os arquivos aceitos e devolve um aviso para cada recusado. */
export function sortFiles(files: readonly File[], rules: FileRules) {
  const { accept, maxSize, multiple, locale, texts } = rules;
  const accepted: File[] = [];
  const messages: string[] = [];
  for (const file of files) {
    if (!matchesAccept(file, accept)) {
      messages.push(texts.rejectedType(file.name));
    } else if (maxSize !== undefined && file.size > maxSize) {
      messages.push(texts.rejectedSize(file.name, formatSize(maxSize, locale)));
    } else if (!multiple && accepted.length > 0) {
      messages.push(texts.rejectedCount(file.name));
    } else {
      accepted.push(file);
    }
  }
  return { accepted, messages };
}
