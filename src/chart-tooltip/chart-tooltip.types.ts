import type { ComponentPropsWithRef } from 'react';

/** Linha da dica: uma série no ponto sob o cursor. */
export interface ChartTooltipItem {
  /** Identifica a linha. */
  key: string;
  /** Nome da série. */
  name: string;
  /** Cor da série, como `var(--chart-1)`. */
  color: string;
  /** Valor já formatado por `formatValue`. */
  value: string;
}

export interface ChartTooltipProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'title' | 'children'
> {
  /** A categoria do ponto, como o dia ou a hora. */
  title: string;
  /** As séries do ponto, com o valor já formatado. */
  items: readonly ChartTooltipItem[];
  /** Posição horizontal, em px, dentro do contêiner do gráfico (que tem `position: relative`). */
  x: number;
  /** Posição vertical, em px, dentro do contêiner do gráfico. */
  y: number;
}
