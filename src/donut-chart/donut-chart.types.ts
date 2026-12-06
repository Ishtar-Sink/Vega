import type { ComponentPropsWithRef } from 'react';
import type { OthersKey } from '../chart-core/chart-core.types';
import type { ChartLabels, ChartSeries } from '../chart-core/chart-core.types';

/** Fatia da rosca, com a cor resolvida. */
export interface DonutSlice<K extends string> {
  /** Chave da categoria, ou a de "Outros". */
  key: K | OthersKey;
  /** Nome exibido na dica e no nome acessível. */
  name: string;
  /** Cor como variável CSS, ex.: `var(--chart-2)`. */
  color: string;
  /** Soma dos valores da fatia. */
  value: number;
  /** Categorias que a fatia representa: `[key]` ou, em "Outros", todas as excedentes. */
  keys: readonly K[];
}

export interface DonutChartProps<D, K extends string> extends Omit<
  ComponentPropsWithRef<'div'>,
  'children'
> {
  /** Linhas de dados; os valores de uma mesma categoria são somados. */
  data: readonly D[];
  /** Categorias, na ordem das cores: a cor da fatia vem da posição na lista; da 7ª em diante, "Outros". */
  categories: readonly ChartSeries<K>[];
  /** Devolve a categoria de uma linha. */
  category: (d: D) => K;
  /** Devolve o valor de uma linha. */
  value: (d: D) => number;
  /** Categorias escondidas: a fatia sai da rosca e do total do centro. */
  hiddenKeys?: readonly K[];
  /** Formata os valores da dica, do nome das fatias e do centro. */
  formatValue?: (v: number) => string;
  /** Textos para traduzir ou trocar. */
  labels?: Partial<ChartLabels>;
  /** Nomeia o gráfico e abre o nome de cada fatia. */
  'aria-label': string;
}
