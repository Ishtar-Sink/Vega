import type { ComponentPropsWithRef } from 'react';
import type { ChartLabels, ChartSeries } from '../chart-core/chart-core.types';

export interface ChartLegendProps<K extends string = string> extends Omit<
  ComponentPropsWithRef<'ul'>,
  'children' | 'onToggle'
> {
  /** As séries do gráfico, na ordem das cores. */
  series: readonly ChartSeries<K>[];
  /** Chaves das séries desligadas. Quem guarda o estado é o `ChartFrame` ou o produto. */
  hiddenKeys: readonly K[];
  /**
   * Chamado ao ligar ou desligar um item, com as chaves que ele representa: uma série ou,
   * em "Outros", todas as excedentes.
   */
  onToggle: (keys: readonly K[]) => void;
  /** Textos para traduzir ou trocar (`legend` e `others`). */
  labels?: Partial<ChartLabels>;
}
