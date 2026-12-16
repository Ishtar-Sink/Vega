import { type RefObject, useLayoutEffect } from 'react';

/**
 * Escreve em `--topbar-h`, no `aside`, a altura real da `Topbar`. Ela muda com o conteúdo e com o
 * `box-sizing` do produto, e o CSS da coluna não tem como sabê-la.
 */
export function useTopbarHeight(asideRef: RefObject<HTMLElement | null>): void {
  // Sem dependências: a `Topbar` pode entrar ou sair sem que a coluna seja montada de novo.
  useLayoutEffect(() => {
    const aside = asideRef.current;
    const topbar = aside?.parentElement?.previousElementSibling;
    const write = () => {
      const height = topbar?.getBoundingClientRect().height ?? 0;
      aside?.style.setProperty('--topbar-h', `${String(height)}px`);
    };
    write();
    if (!topbar || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(write);
    observer.observe(topbar, { box: 'border-box' });
    return () => {
      observer.disconnect();
    };
  });
}
