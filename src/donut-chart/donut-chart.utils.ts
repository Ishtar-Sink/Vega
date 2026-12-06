import { OTHERS_COLOR, OTHERS_KEY } from '../chart-core/chart-core.constants';
import type { ChartSeries } from '../chart-core/chart-core.types';
import { resolveSeries } from '../chart-core/series.utils';
import { FULL_TURN, MAX_SLICES, MIN_SLICE_ANGLE } from './donut-chart.constants';
import type { DonutSlice } from './donut-chart.types';

/** Soma, por categoria, os valores não negativos dos dados. */
export function aggregateByCategory<D, K extends string>(
  data: readonly D[],
  category: (d: D) => K,
  value: (d: D) => number,
): Map<K, number> {
  const totals = new Map<K, number>();
  for (const d of data) {
    const key = category(d);
    totals.set(key, (totals.get(key) ?? 0) + Math.max(0, value(d)));
  }
  return totals;
}

/** As seis primeiras categorias e, depois, "Outros" com a soma das demais visíveis. */
export function buildSlices<K extends string>(
  categories: readonly ChartSeries<K>[],
  totals: ReadonlyMap<K, number>,
  hiddenKeys: readonly K[],
  othersName: string,
): DonutSlice<K>[] {
  const head = categories.slice(0, MAX_SLICES);
  const { all } = resolveSeries(head, [], othersName);
  const slices: DonutSlice<K>[] = all
    .filter((item) => !hiddenKeys.includes(item.keys[0] as K))
    .map((item) => ({
      key: item.key,
      name: item.name,
      color: item.color,
      value: totals.get(item.keys[0] as K) ?? 0,
      keys: item.keys,
    }));
  const rest = categories
    .slice(MAX_SLICES)
    .map((c) => c.key)
    .filter((key) => !hiddenKeys.includes(key));
  if (rest.length > 0) {
    const value = rest.reduce((sum, key) => sum + (totals.get(key) ?? 0), 0);
    slices.push({ key: OTHERS_KEY, name: othersName, color: OTHERS_COLOR, value, keys: rest });
  }
  return slices;
}

/** Soma dos valores das fatias visíveis. */
export function visibleTotal(slices: readonly { value: number }[]): number {
  return slices.reduce((sum, slice) => sum + slice.value, 0);
}

function sizes(values: readonly number[], minAngle: number): number[] {
  const total = values.reduce((sum, v) => sum + Math.max(0, v), 0);
  if (total <= 0) return values.map(() => 0);
  const raw = values.map((v) => (v > 0 ? (v / total) * 2 * Math.PI : 0));
  const small = raw.map((a) => a > 0 && a < minAngle);
  const lifted = raw.reduce((sum, a, i) => sum + (small[i] ? minAngle - a : 0), 0);
  const roomy = raw.reduce((sum, a, i) => sum + (small[i] ? 0 : a), 0);
  return raw.map((a, i) => {
    if (small[i]) return minAngle;
    return Math.min(FULL_TURN, roomy > 0 ? a - (lifted * a) / roomy : a);
  });
}

/** Intervalos de cada fatia: do topo, no sentido horário, com o ângulo mínimo (CB-06). */
export function sliceAngles(
  values: readonly number[],
  minAngle: number = MIN_SLICE_ANGLE,
): { start: number; end: number }[] {
  let cursor = -Math.PI / 2;
  return sizes(values, minAngle).map((size) => {
    const range = { start: cursor, end: cursor + size };
    cursor = range.end;
    return range;
  });
}

/** Ponto do meio do arco, no raio dado, onde a dica se ancora. */
export function sliceAnchor(
  cx: number,
  cy: number,
  radius: number,
  start: number,
  end: number,
): { x: number; y: number } {
  const middle = (start + end) / 2;
  return { x: cx + radius * Math.cos(middle), y: cy + radius * Math.sin(middle) };
}
