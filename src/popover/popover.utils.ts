import type { Ref } from 'react';
import { POPOVER_GAP } from './popover.constants';
import type { PopoverPlacement } from './popover.types';

export interface PopoverPosition {
  top: number;
  left: number;
}

export function measurePosition(
  anchor: HTMLElement,
  box: HTMLElement | null,
  placement: PopoverPlacement,
): PopoverPosition {
  const rect = anchor.getBoundingClientRect();
  const height = box?.offsetHeight ?? 0;
  const width = box?.offsetWidth ?? 0;
  const fitsBelow = rect.bottom + POPOVER_GAP + height < window.innerHeight;
  const below = placement.startsWith('top') ? !fitsBelow : fitsBelow;
  const left = placement.endsWith('end') ? rect.right - width : rect.left;
  return {
    top: below ? rect.bottom + POPOVER_GAP : Math.max(POPOVER_GAP, rect.top - POPOVER_GAP - height),
    left: Math.min(Math.max(POPOVER_GAP, left), window.innerWidth - width - POPOVER_GAP),
  };
}

/**
 * Grava em `--shift-x` quanto a caixa anda para o lado para caber na janela. O CSS de quem usa
 * aplica o valor com `translate`.
 */
export function shiftIntoView(node: HTMLElement | null): void {
  if (!node) return;
  node.style.removeProperty('--shift-x');
  const { left, right } = node.getBoundingClientRect();
  const overflow = right - (document.documentElement.clientWidth - POPOVER_GAP);
  const target = Math.max(POPOVER_GAP, left - Math.max(0, overflow));
  node.style.setProperty('--shift-x', `${String(target - left)}px`);
}

/** Entrega o elemento ao `ref` de quem usa e devolve a limpeza. */
export function attachRef<T>(ref: Ref<T> | undefined, node: T): () => void {
  if (typeof ref === 'function') {
    const cleanup = ref(node);
    return () => {
      if (typeof cleanup === 'function') cleanup();
      else ref(null);
    };
  }
  if (!ref) return () => undefined;
  ref.current = node;
  return () => {
    ref.current = null;
  };
}
