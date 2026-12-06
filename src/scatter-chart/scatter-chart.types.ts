import type { ComponentPropsWithRef } from 'react';
import type { ChartLabels, ChartSeries, ResolvedSeries } from '../chart-core/chart-core.types';

export interface ScatterChartProps<D, K extends string> extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'aria-label'
> {
  /** Nome acessível do gráfico, lido no grupo do SVG. */
  'aria-label': string;
  /** Os dados, um item por ponto. */
  data: readonly D[];
  /** As séries, na ordem das cores; da 9ª em diante os pontos vão para "Outros". */
  series: readonly ChartSeries<K>[];
  /** O valor do eixo horizontal de um item. */
  x: (d: D) => number;
  /** O valor do eixo vertical de um item. */
  y: (d: D) => number;
  /** A chave da série a que o item pertence. */
  seriesOf: (d: D) => K;
  /** Séries escondidas; as demais mantêm a cor. */
  hiddenKeys?: readonly K[];
  /** Formata x e y nos eixos, na dica e no nome dos pontos. Padrão: `Intl` em pt-BR. */
  formatValue?: (v: number) => string;
  /** Textos do gráfico, como o nome de "Outros". */
  labels?: Partial<ChartLabels>;
}

/** Ponto visível, ligado à sua série resolvida. */
export interface ScatterPoint<K extends string> {
  /** Posição do item em `data`. */
  index: number;
  x: number;
  y: number;
  series: ResolvedSeries<K>;
}
