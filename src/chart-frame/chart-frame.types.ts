import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { ChartLabels, ChartSeries } from '../chart-core/chart-core.types';

/** Coluna da tabela que o quadro mostra no lugar do gráfico. */
export interface ChartFrameColumn<D> {
  /** Identifica a coluna; não precisa ser a chave de uma série. */
  key: string;
  /** Texto do cabeçalho da coluna. */
  header: string;
  /** Devolve o valor da célula de uma linha: número ou texto. */
  value: (d: D) => string | number;
  /** Formata os números da coluna; sem ele, vale o formato padrão do quadro. */
  format?: (v: number) => string;
}

export interface ChartFrameProps<D, K extends string> extends Omit<
  ComponentPropsWithRef<'figure'>,
  'children' | 'title'
> {
  /** Nomeia o quadro, aparece no topo e dá nome à tabela. */
  title: string;
  /** Texto de apoio abaixo do título. */
  description?: string;
  /** As séries do gráfico, na ordem das cores; a legenda aparece só com duas ou mais. */
  series: readonly ChartSeries<K>[];
  /** Os dados do gráfico, também mostrados na tabela. */
  data: readonly D[];
  /** As colunas da tabela, na ordem em que aparecem. */
  columns: readonly ChartFrameColumn<D>[];
  /** Séries desligadas. Com esta prop, o quadro é controlado e só avisa as mudanças. */
  hiddenKeys?: readonly K[];
  /** Chamado com as novas séries desligadas a cada clique na legenda. */
  onHiddenKeysChange?: (keys: readonly K[]) => void;
  /** Desenha o gráfico com as séries desligadas do quadro. */
  children: (state: { hiddenKeys: readonly K[] }) => ReactNode;
  /** Textos para traduzir ou trocar (`showTable`, `showChart`, `legend`, `empty`, `others`). */
  labels?: Partial<ChartLabels>;
}

export interface ChartFrameTableProps<D> {
  /** Nome acessível da tabela e da região que rola. */
  title: string;
  /** Uma linha por item. */
  data: readonly D[];
  /** As colunas declaradas no quadro. */
  columns: readonly ChartFrameColumn<D>[];
  /** Formato padrão dos números, usado quando a coluna não tem `format`. */
  formatValue: (v: number) => string;
  /** `id` da região, para o `aria-controls` do botão. */
  id?: string;
}
