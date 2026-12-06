import type { ComponentPropsWithRef } from 'react';
import type { ChartLabels, ChartSeries } from '../chart-core/chart-core.types';

export interface LineChartProps<D, K extends string> extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'aria-label'
> {
  /** Nome acessível do gráfico, lido no grupo do SVG. */
  'aria-label': string;
  /** Os dados, um item por x (itens do mesmo x se somam). */
  data: readonly D[];
  /** As séries, na ordem das cores; da 9ª em diante viram "Outros". */
  series: readonly ChartSeries<K>[];
  /** O x de cada item: um número ou uma data, agrupada por `timeBucket`. */
  x: (d: D) => number | Date;
  /** O valor de uma série num item. */
  value: (d: D, key: K) => number;
  /** Desenho do gráfico. Padrão: `line`. */
  variant?: 'line' | 'area' | 'stacked-area';
  /** Intervalo do eixo de tempo quando `x` devolve uma data. Padrão: `day`. */
  timeBucket?: 'hour' | 'day';
  /** Séries escondidas; as demais mantêm a cor. */
  hiddenKeys?: readonly K[];
  /** Formata os valores do eixo, da dica e do nome dos pontos. Padrão: `Intl` em pt-BR. */
  formatValue?: (v: number) => string;
  /** Textos do gráfico, como o nome de "Outros". */
  labels?: Partial<ChartLabels>;
}

/** Coluna do eixo x: um número ou um balde de tempo. */
export interface LineColumn {
  key: number;
  label: string;
  hasData: boolean;
}

export interface LinePoint {
  x: number;
  y: number;
  value: number;
}

export interface LineGeometry {
  series: { line: string; area: string | null; points: (LinePoint | null)[] }[];
  columnX: number[];
  xTicks: { value: string; position: number }[];
  yTicks: { value: string; position: number }[];
}

export interface LineGeometryInput {
  matrix: readonly (readonly (number | null)[])[];
  columns: readonly LineColumn[];
  isTime: boolean;
  variant: NonNullable<LineChartProps<unknown, string>['variant']>;
  width: number;
  height: number;
  formatValue: (v: number) => string;
}
