import type { ComponentPropsWithRef } from 'react';
import type { ChartLabels, ChartSeries, ChartTick } from '../chart-core/chart-core.types';

export interface BarChartProps<D, K extends string> extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'aria-label'
> {
  /** Nome acessível do gráfico, lido no grupo do SVG. */
  'aria-label': string;
  /** Os dados, um item por categoria (itens da mesma categoria se somam). */
  data: readonly D[];
  /** As séries, na ordem das cores; da 9ª em diante viram "Outros". */
  series: readonly ChartSeries<K>[];
  /** A categoria de cada item: um texto ou uma data, agrupada por `timeBucket`. */
  x: (d: D) => string | Date;
  /** Direção das barras. Padrão: `vertical`. */
  orientation?: 'vertical' | 'horizontal';
  /**
   * Modo das barras. Padrão: `single`, que com duas ou mais séries visíveis se comporta como
   * `grouped`.
   */
  layout?: 'single' | 'stacked' | 'grouped';
  /** Intervalo do eixo de tempo quando `x` devolve uma data. Padrão: `day`. */
  timeBucket?: 'hour' | 'day';
  /** O valor de uma série num item. */
  value: (d: D, key: K) => number;
  /** Séries escondidas; as demais mantêm a cor. */
  hiddenKeys?: readonly K[];
  /** Formata os valores do eixo, da dica e do nome das barras. Padrão: `Intl` em pt-BR. */
  formatValue?: (v: number) => string;
  /** Textos do gráfico, como o nome de "Outros". */
  labels?: Partial<ChartLabels>;
}

/** Categoria do eixo: um texto ou um balde de tempo. */
export interface BarCategory {
  key: string;
  label: string;
  hasData: boolean;
}

/** Retângulo de uma barra; `row` é a série visível e `column` a categoria. */
export interface BarRect {
  row: number;
  column: number;
  x: number;
  y: number;
  width: number;
  height: number;
  value: number;
}

export interface BarGeometry {
  rects: BarRect[];
  categoryTicks: ChartTick[];
  valueTicks: ChartTick[];
}

export interface BarGeometryInput {
  matrix: readonly (readonly (number | null)[])[];
  categories: readonly BarCategory[];
  layout: 'single' | 'stacked' | 'grouped';
  orientation: 'vertical' | 'horizontal';
  width: number;
  height: number;
  formatValue: (v: number) => string;
}
