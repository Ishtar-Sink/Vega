import type { ResolvedPalette, ResolvedSeries } from '../chart-core/chart-core.types';
import type { ScatterPoint } from './scatter-chart.types';

/** Pontos das séries visíveis, em ordem de x, depois y, depois a posição em `data`. */
export function scatterPoints<D, K extends string>(
  data: readonly D[],
  x: (d: D) => number,
  y: (d: D) => number,
  seriesOf: (d: D) => K,
  palette: ResolvedPalette<K>,
  hiddenKeys: readonly K[],
): ScatterPoint<K>[] {
  const byKey = new Map<K, ResolvedSeries<K>>();
  for (const item of palette.all) for (const key of item.keys) byKey.set(key, item);
  const hidden = new Set(hiddenKeys);
  return data
    .flatMap((d, index) => {
      const key = seriesOf(d);
      const series = byKey.get(key);
      if (!series || hidden.has(key)) return [];
      return [{ index, x: x(d), y: y(d), series }];
    })
    .sort((a, b) => a.x - b.x || a.y - b.y || a.index - b.index);
}

/** Menor e maior valor; `[0, 0]` sem valores. */
export function extent(values: readonly number[]): [number, number] {
  if (values.length === 0) return [0, 0];
  return [Math.min(...values), Math.max(...values)];
}
