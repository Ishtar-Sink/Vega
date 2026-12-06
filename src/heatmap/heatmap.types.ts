import type { ComponentPropsWithRef } from 'react';
import type { ChartLabels } from '../chart-core/chart-core.types';

/**
 * Mapa de calor: uma grade de linhas por colunas em que a cor de cada célula cresce com o valor.
 */
export interface HeatmapProps<D> extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'aria-label'
> {
  /** Nome acessível do gráfico, lido no grupo do SVG e usado como título da série na dica. */
  'aria-label': string;
  /** Os dados, um item por registro; valores da mesma célula são somados. */
  data: readonly D[];
  /** As linhas, de cima para baixo; uma linha sem dado vale 0. */
  rows: readonly string[];
  /** As colunas, da esquerda para a direita; uma célula sem dado vale 0. */
  columns: readonly string[];
  /** A linha a que o item pertence. */
  row: (d: D) => string;
  /** A coluna a que o item pertence. */
  column: (d: D) => string;
  /** O valor do item; a cor é a escala de `--chart-1`, do suave ao forte. */
  value: (d: D) => number;
  /** Formata o valor na dica e no nome das células. Padrão: `Intl` em pt-BR. */
  formatValue?: (v: number) => string;
  /** Textos do gráfico. */
  labels?: Partial<ChartLabels>;
}
