import type { ComponentPropsWithRef } from 'react';
import type { ChartLabels, ColorSlot } from '../chart-core/chart-core.types';

export interface SparklineProps extends Omit<ComponentPropsWithRef<'svg'>, 'children' | 'role'> {
  /** Valores da série, na ordem em que aparecem; sem valores, nada é desenhado. */
  data: readonly number[];
  /** O que a série mede; abre o nome acessível, seguido da tendência e do último valor. */
  label: string;
  /** Posição da cor na paleta, de 1 a 8; o padrão é 1. */
  colorSlot?: ColorSlot;
  /** Formata o último valor no nome acessível; o padrão é `Intl.NumberFormat('pt-BR')`. */
  formatValue?: (v: number) => string;
  /** Textos de alta, queda e estável, para traduzir ou trocar. Um `aria-label` do produto substitui o nome inteiro. */
  labels?: Partial<ChartLabels>;
}
