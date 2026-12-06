import type { ChartSeries } from '../chart-core/chart-core.types';
import type { ChartFrameColumn } from './chart-frame.types';

/**
 * Liga ou desliga um grupo de chaves: se todas já estão desligadas, religa; senão, desliga as que
 * faltam, sem repetir (o item "Outros" da legenda passa várias chaves).
 */
export function toggleKeys<K extends string>(hidden: readonly K[], keys: readonly K[]): K[] {
  if (keys.every((k) => hidden.includes(k))) return hidden.filter((k) => !keys.includes(k));
  return [...hidden, ...keys.filter((k) => !hidden.includes(k))];
}

/** Diz se todas as séries estão desligadas; sem séries, não há o que esconder. */
export function allSeriesHidden<K extends string>(
  series: readonly ChartSeries<K>[],
  hidden: readonly K[],
): boolean {
  return series.length > 0 && series.every((s) => hidden.includes(s.key));
}

/** Texto de uma célula: números pelo formato da coluna ou pelo padrão; textos como vieram. */
export function formatCell<D>(
  column: ChartFrameColumn<D>,
  d: D,
  formatValue: (v: number) => string,
): string {
  const v = column.value(d);
  return typeof v === 'number' ? (column.format ?? formatValue)(v) : v;
}

/** Diz se a coluna é numérica, pelo valor da primeira linha. */
export function isNumericColumn<D>(column: ChartFrameColumn<D>, data: readonly D[]): boolean {
  const first = data[0];
  return first !== undefined && typeof column.value(first) === 'number';
}
