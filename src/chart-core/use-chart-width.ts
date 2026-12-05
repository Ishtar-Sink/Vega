import { type RefCallback, useCallback, useState } from 'react';

/**
 * Mede a largura do contêiner com `ResizeObserver`. Com largura `0` (aba oculta), o gráfico
 * não desenha o SVG até a largura existir (CB-04).
 */
export function useChartWidth<T extends HTMLElement>(): { ref: RefCallback<T>; width: number } {
  const [width, setWidth] = useState(0);
  // O React 19 chama a limpeza devolvida pelo ref.
  const ref = useCallback((node: T | null) => {
    if (!node) return;
    // Lê a largura já na ligação: o primeiro aviso do observador pode chegar só depois da pintura.
    const initial = Math.floor(node.getBoundingClientRect().width);
    if (initial > 0) setWidth(initial);
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setWidth(Math.floor(entry.contentRect.width));
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, []);
  return { ref, width };
}
