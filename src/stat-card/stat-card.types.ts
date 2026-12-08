import type { ComponentPropsWithRef } from 'react';
import type { ChartLabels } from '../chart-core/chart-core.types';

export interface StatCardProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  /** O que o número mede. */
  label: string;
  /** Valor principal, formatado com `formatValue`. */
  value: number;
  /** Variação já calculada pelo produto: positiva, negativa ou zero; sem ela, a variação some. */
  delta?: number;
  /** Série do `Sparkline`, que usa o `label` do cartão como nome. */
  trend?: readonly number[];
  /** Formata o valor; o padrão é `Intl.NumberFormat('pt-BR')`. */
  formatValue?: (v: number) => string;
  /** Formata o valor absoluto da variação; o padrão é o `formatValue`. */
  formatDelta?: (v: number) => string;
  /** Textos de alta, queda e estável, para traduzir ou trocar. */
  labels?: Partial<ChartLabels>;
  /** Destaca o cartão com fundo e borda no tom primário. Padrão: false. */
  highlight?: boolean;
}
