import { CHART_MARGIN, OTHERS_KEY } from '../chart-core/chart-core.constants';
import type { BandScale, ResolvedSeries } from '../chart-core/chart-core.types';
import { bandScale, linearScale, niceDomain, stackValues } from '../chart-core/scale.utils';
import { othersValue } from '../chart-core/series.utils';
import { bucketStart, formatBucket, timeBuckets } from '../chart-core/time.utils';
import { BAR_BAND_PADDING, BAR_GROUP_PADDING } from './bar-chart.constants';
import type { BarCategory, BarGeometry, BarGeometryInput, BarRect } from './bar-chart.types';

interface CategoryIndex<D> {
  categories: BarCategory[];
  indexOf: (d: D) => number;
}

function timeCategories<D>(
  data: readonly D[],
  x: (d: D) => string | Date,
  bucket: 'hour' | 'day',
): CategoryIndex<D> {
  const dates = data.map((d) => new Date(x(d)));
  const buckets = timeBuckets(dates, bucket);
  const starts = buckets.map((b) => b.getTime());
  const filled = new Set(dates.map((d) => bucketStart(d, bucket)));
  return {
    categories: buckets.map((b) => ({
      key: String(b.getTime()),
      label: formatBucket(b, bucket),
      hasData: filled.has(b.getTime()),
    })),
    indexOf: (d) => starts.indexOf(bucketStart(new Date(x(d)), bucket)),
  };
}

/** Categorias na ordem da primeira aparição ou, com datas, a grade regular de baldes (CB-09). */
export function barCategories<D>(
  data: readonly D[],
  x: (d: D) => string | Date,
  timeBucket?: 'hour' | 'day',
): CategoryIndex<D> {
  const first = data[0];
  if (first === undefined) return { categories: [], indexOf: () => -1 };
  if (x(first) instanceof Date) return timeCategories(data, x, timeBucket ?? 'day');
  const labels = [...new Set(data.map((d) => String(x(d))))];
  return {
    categories: labels.map((label) => ({ key: label, label, hasData: true })),
    indexOf: (d) => labels.indexOf(String(x(d))),
  };
}

/** Soma por série visível e categoria; categoria sem item fica `null`. */
export function barMatrix<D, K extends string>(
  data: readonly D[],
  columns: number,
  indexOf: (d: D) => number,
  visible: readonly ResolvedSeries<K>[],
  value: (d: D, key: K) => number,
  overflow: readonly K[],
): (number | null)[][] {
  const others = othersValue(value, overflow);
  return visible.map((series) => {
    const row: (number | null)[] = Array.from({ length: columns }, () => null);
    const read = (d: D) => (series.key === OTHERS_KEY ? others(d) : value(d, series.key));
    for (const d of data) {
      const column = indexOf(d);
      if (column < 0 || column >= columns) continue;
      row[column] = (row[column] ?? 0) + read(d);
    }
    return row;
  });
}

type Pair = [number, number];

function valuePairs(
  matrix: BarGeometryInput['matrix'],
  columns: number,
  stacked: boolean,
): (Pair | null)[][] {
  if (!stacked) return matrix.map((row) => row.map((v) => (v === null ? null : [0, v])));
  const byColumn = Array.from({ length: columns }, (_, c) => matrix.map((row) => row[c] ?? 0));
  const stacks = stackValues(byColumn);
  return matrix.map((row, r) =>
    row.map((v, c) => (v === null ? null : (stacks[c]?.[r] ?? [0, 0]))),
  );
}

function domainOf(pairs: readonly (Pair | null)[][]): [number, number] {
  const values = pairs.flat().flatMap((p) => p ?? []);
  return niceDomain(Math.min(...values), Math.max(...values));
}

/** Retângulos das barras nas duas orientações e nos três modos; negativos abaixo do zero (CB-02). */
export function barGeometry(input: BarGeometryInput): BarGeometry {
  const { matrix, categories, orientation, width, height, formatValue } = input;
  const layout = input.layout === 'single' && matrix.length > 1 ? 'grouped' : input.layout;
  const vertical = orientation === 'vertical';
  const left = CHART_MARGIN.left;
  const right = width - CHART_MARGIN.right;
  const top = CHART_MARGIN.top;
  const bottom = height - CHART_MARGIN.bottom;
  const pairs = valuePairs(matrix, categories.length, layout === 'stacked');
  const domain = domainOf(pairs);
  const keys = categories.map((c) => c.key);
  const bands = bandScale(keys, vertical ? [left, right] : [top, bottom], BAR_BAND_PADDING);
  const scale = linearScale(domain, vertical ? [bottom, top] : [left, right]);
  const sub: BandScale | null =
    layout === 'grouped'
      ? bandScale(
          matrix.map((_, r) => String(r)),
          [0, bands.bandwidth],
          BAR_GROUP_PADDING,
        )
      : null;
  const rects: BarRect[] = [];
  pairs.forEach((row, r) => {
    row.forEach((pair, c) => {
      const category = categories[c];
      const cell = matrix[r]?.[c];
      if (!pair || !category || cell === null || cell === undefined) return;
      const start = bands.map(category.key) + (sub ? sub.map(String(r)) : 0);
      const thickness = sub ? sub.bandwidth : bands.bandwidth;
      const p0 = scale.map(pair[0]);
      const p1 = scale.map(pair[1]);
      const low = Math.min(p0, p1);
      const length = Math.abs(p1 - p0);
      rects.push(
        vertical
          ? { row: r, column: c, x: start, y: low, width: thickness, height: length, value: cell }
          : { row: r, column: c, x: low, y: start, width: length, height: thickness, value: cell },
      );
    });
  });
  return {
    rects,
    categoryTicks: categories.map((c) => ({
      value: c.label,
      position: bands.map(c.key) + bands.bandwidth / 2,
    })),
    valueTicks: scale.ticks(5).map((v) => ({ value: formatValue(v), position: scale.map(v) })),
  };
}
