import { createContext, useContext, useEffect } from 'react';
import type { ChartFrameContextValue } from './chart-core.types';
import { isDevelopment } from './series.utils';

/** Contexto que o `ChartFrame` (TASK-12) fornece com `{ inFrame: true }` (RF-18, RN-03). */
export const ChartFrameContext = createContext<ChartFrameContextValue | null>(null);

/** Avisa, em desenvolvimento, quando um gráfico com duas ou mais séries fica fora do `ChartFrame`. */
export function useChartFrameWarning(componentName: string, seriesCount: number): void {
  const frame = useContext(ChartFrameContext);
  const shouldWarn = frame === null && seriesCount >= 2;
  useEffect(() => {
    if (!shouldWarn || !isDevelopment()) return;
    console.warn(
      componentName +
        ': com duas ou mais séries, use o gráfico dentro de um ChartFrame, que mostra a legenda e a tabela.',
    );
  }, [shouldWarn, componentName]);
}
