import { CHART_MARGIN, OTHERS_KEY } from '../chart-core/chart-core.constants';
import type { ResolvedSeries } from '../chart-core/chart-core.types';
import { defaultFormatValue } from '../chart-core/format.utils';
import { areaPath, linePath } from '../chart-core/path.utils';
import { linearScale, niceDomain, stackValues } from '../chart-core/scale.utils';
import { othersValue } from '../chart-core/series.utils';
import { bucketStart, formatBucket, timeBuckets } from '../chart-core/time.utils';
import { MAX_TIME_LABELS } from './line-chart.constants';
import type { LineColumn, LineGeometry, LineGeometryInput, LinePoint } from './line-chart.types';

interface ColumnIndex<D> {
  columns: LineColumn[];
  indexOf: (d: D) => number;
  isTime: boolean;
}

/** Colunas do eixo x: valores distintos em ordem ou, com datas, a grade regular de baldes (CB-09). */
export function lineColumns<D>(
  data: readonly D[],
  x: (d: D) => number | Date,
  timeBucket?: 'hour' | 'day',
): ColumnIndex<D> {
  const first = data[0];
  if (first === undefined) return { columns: [], indexOf: () => -1, isTime: false };
  if (x(first) instanceof Date) {
    const bucket = timeBucket ?? 'day';
    const dates = data.map((d) => new Date(x(d)));
    const buckets = timeBuckets(dates, bucket);
    const filled = new Set(dates.map((d) => bucketStart(d, bucket)));
    const starts = buckets.map((b) => b.getTime());
    return {
      columns: buckets.map((b) => ({
        key: b.getTime(),
        label: formatBucket(b, bucket),
        hasData: filled.has(b.getTime()),
      })),
      indexOf: (d) => starts.indexOf(bucketStart(new Date(x(d)), bucket)),
      isTime: true,
    };
  }
  const format = defaultFormatValue();
  const keys = [...new Set(data.map((d) => Number(x(d))))].sort((a, b) => a - b);
  return {
    columns: keys.map((key) => ({ key, label: format(key), hasData: true })),
    indexOf: (d) => keys.indexOf(Number(x(d))),
    isTime: false,
  };
}

/** Soma por série visível e coluna; coluna sem item fica `null`. */
export function lineMatrix<D, K extends string>(
  data: readonly D[],
  columns: readonly LineColumn[],
  indexOf: (d: D) => number,
  visible: readonly ResolvedSeries<K>[],
  value: (d: D, key: K) => number,
  overflow: readonly K[],
): (number | null)[][] {
  const others = othersValue(value, overflow);
  return visible.map((series) => {
    const row: (number | null)[] = columns.map(() => null);
    const read = (d: D) => (series.key === OTHERS_KEY ? others(d) : value(d, series.key));
    for (const d of data) {
      const column = indexOf(d);
      if (column < 0 || column >= row.length) continue;
      row[column] = (row[column] ?? 0) + read(d);
    }
    return row;
  });
}

type Pair = [number, number];

function valuePairs(matrix: LineGeometryInput['matrix'], stacked: boolean): (Pair | null)[][] {
  if (!stacked) return matrix.map((row) => row.map((v) => (v === null ? null : [0, v])));
  const count = matrix[0]?.length ?? 0;
  const byColumn = Array.from({ length: count }, (_, c) => matrix.map((row) => row[c] ?? 0));
  const stacks = stackValues(byColumn);
  return matrix.map((row, r) =>
    row.map((v, c) => (v === null ? null : (stacks[c]?.[r] ?? [0, 0]))),
  );
}

function columnPositions(input: LineGeometryInput, left: number, right: number): number[] {
  const { columns, isTime } = input;
  const n = columns.length;
  const center = (left + right) / 2;
  if (isTime) {
    return columns.map((_, i) => (n === 1 ? center : left + (i * (right - left)) / (n - 1)));
  }
  const keys = columns.map((c) => c.key);
  const lo = Math.min(...keys);
  const hi = Math.max(...keys);
  if (lo === hi) return columns.map(() => center);
  const scale = linearScale([lo, hi], [left, right]);
  return keys.map((k) => scale.map(k));
}

function xTicks(input: LineGeometryInput, columnX: readonly number[], left: number, right: number) {
  const { columns, isTime } = input;
  if (columns.length === 0) return [];
  if (isTime) {
    const step = Math.ceil(columns.length / MAX_TIME_LABELS);
    return columns.flatMap((c, i) =>
      i % step === 0 ? [{ value: c.label, position: columnX[i] ?? left }] : [],
    );
  }
  const keys = columns.map((c) => c.key);
  const scale = linearScale([Math.min(...keys), Math.max(...keys)], [left, right]);
  const format = defaultFormatValue();
  return scale.ticks(5).map((v) => ({ value: format(v), position: scale.map(v) }));
}

/** Linhas e áreas das três variantes, com quebra na coluna sem dado (CB-09). */
export function lineGeometry(input: LineGeometryInput): LineGeometry {
  const { matrix, variant, width, height, formatValue } = input;
  const left = CHART_MARGIN.left;
  const right = width - CHART_MARGIN.right;
  const top = CHART_MARGIN.top;
  const bottom = height - CHART_MARGIN.bottom;
  const pairs = valuePairs(matrix, variant === 'stacked-area');
  const values = pairs.flat().flatMap((p) => p ?? []);
  const scale = linearScale(niceDomain(Math.min(...values), Math.max(...values)), [bottom, top]);
  const columnX = columnPositions(input, left, right);
  const series = pairs.map((row, r) => {
    const point = (c: number, pair: Pair | null, at: 0 | 1) =>
      pair === null ? null : { x: columnX[c] ?? left, y: scale.map(pair[at]) };
    const topLine = row.map((pair, c) => point(c, pair, 1));
    const points = topLine.map((p, c): LinePoint | null => {
      const cell = matrix[r]?.[c];
      return p && cell !== null && cell !== undefined ? { ...p, value: cell } : null;
    });
    const area =
      variant === 'line'
        ? null
        : areaPath(
            topLine,
            row.map((pair, c) => point(c, pair, 0)),
          );
    return { line: linePath(topLine), area, points };
  });
  return {
    series,
    columnX,
    xTicks: xTicks(input, columnX, left, right),
    yTicks: scale.ticks(5).map((v) => ({ value: formatValue(v), position: scale.map(v) })),
  };
}

/** A coluna com dado cujo x fica mais perto de `px`; no empate, a primeira. */
export function nearestColumn(
  columnX: readonly number[],
  px: number,
  available: readonly number[],
): number {
  let best = available[0] ?? 0;
  let distance = Infinity;
  for (const column of available) {
    const d = Math.abs((columnX[column] ?? Infinity) - px);
    if (d < distance) {
      distance = d;
      best = column;
    }
  }
  return best;
}
