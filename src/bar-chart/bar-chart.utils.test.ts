import { CHART_HEIGHT, OTHERS_KEY } from '../chart-core/chart-core.constants';
import { defaultFormatValue } from '../chart-core/format.utils';
import { resolveSeries } from '../chart-core/series.utils';
import type { BarRect } from './bar-chart.types';
import { barCategories, barGeometry, barMatrix } from './bar-chart.utils';

const S = [
  { key: 'a', name: 'Leitura' },
  { key: 'b', name: 'Escrita' },
  { key: 'c', name: 'Revisão' },
] as const;
type Key = (typeof S)[number]['key'];
const D = [
  { k: 'Seg', a: 4, b: 2, c: 1 },
  { k: 'Ter', a: 3, b: 3, c: 2 },
  { k: 'Qua', a: 5, b: 1, c: 2 },
  { k: 'Qui', a: 2, b: 4, c: 3 },
];
type Row = (typeof D)[number];
const value = (d: Row, k: Key) => d[k];

const tz = process.env.TZ;
beforeAll(() => {
  process.env.TZ = 'America/Sao_Paulo';
});
afterAll(() => {
  process.env.TZ = tz;
});

function geometryOf(
  data: readonly Row[],
  keys: readonly Key[],
  layout: 'single' | 'stacked' | 'grouped',
  orientation: 'vertical' | 'horizontal' = 'vertical',
  formatValue: (v: number) => string = defaultFormatValue(),
) {
  const palette = resolveSeries(S.filter((s) => keys.includes(s.key)));
  const { categories, indexOf } = barCategories(data, (d) => d.k);
  const matrix = barMatrix(data, categories.length, indexOf, palette.visible, value, []);
  return barGeometry({
    matrix,
    categories,
    layout,
    orientation,
    width: 480,
    height: CHART_HEIGHT,
    formatValue,
  });
}

const rowOf = (rects: readonly BarRect[], row: number) => rects.filter((r) => r.row === row);

describe('bar chart utils', () => {
  it('keeps text categories in order of first appearance', () => {
    const { categories } = barCategories(D, (d) => d.k);
    expect(categories.map((c) => c.label)).toEqual(['Seg', 'Ter', 'Qua', 'Qui']);
    expect(categories.every((c) => c.hasData)).toBe(true);
  });

  it('sums repeated categories', () => {
    const data = [
      { k: 'Seg', a: 1, b: 0, c: 0 },
      { k: 'Seg', a: 2, b: 0, c: 0 },
    ];
    const { categories, indexOf } = barCategories(data, (d) => d.k);
    const palette = resolveSeries(S);
    const matrix = barMatrix(data, categories.length, indexOf, palette.visible, value, []);
    expect(matrix[0]?.[0]).toBe(3);
  });

  it('fills missing days and hours with empty buckets', () => {
    const days = [1, 2, 4].map((day) => ({ t: new Date(2026, 11, day) }));
    const byDay = barCategories(days, (d) => d.t, 'day');
    expect(byDay.categories.map((c) => c.label)).toEqual(['01/12', '02/12', '03/12', '04/12']);
    expect(byDay.categories.map((c) => c.hasData)).toEqual([true, true, false, true]);
    const hours = [8, 9, 11].map((h) => ({ t: new Date(2026, 11, 5, h) }));
    const byHour = barCategories(hours, (d) => d.t, 'hour');
    expect(byHour.categories.map((c) => c.label)).toEqual(['08:00', '09:00', '10:00', '11:00']);
    expect(byHour.categories.find((c) => c.label === '10:00')?.hasData).toBe(false);
    const fallback = barCategories(days, (d) => d.t);
    expect(fallback.categories.map((c) => c.label)).toEqual(byDay.categories.map((c) => c.label));
  });

  it('leaves empty buckets out of the matrix', () => {
    const hours = [8, 9, 11].map((h) => ({ t: new Date(2026, 11, 5, h), a: 1, b: 2, c: 3 }));
    const { categories, indexOf } = barCategories(hours, (d) => d.t, 'hour');
    const palette = resolveSeries(S);
    const read = (d: (typeof hours)[number], k: Key) => d[k];
    const matrix = barMatrix(hours, categories.length, indexOf, palette.visible, read, []);
    const column = categories.findIndex((c) => c.label === '10:00');
    expect(matrix.map((row) => row[column])).toEqual([null, null, null]);
  });

  it('sums the overflow series per category', () => {
    const series = Array.from({ length: 10 }, (_, i) => ({
      key: `s${String(i + 1)}`,
      name: `Série ${String(i + 1)}`,
    }));
    const data = [{ k: 'A' }, { k: 'B' }];
    const read = (_: { k: string }, key: string) => Number(key.slice(1));
    const palette = resolveSeries(series);
    const { categories, indexOf } = barCategories(data, (d) => d.k);
    const matrix = barMatrix(
      data,
      categories.length,
      indexOf,
      palette.visible,
      read,
      palette.overflow,
    );
    const others = palette.visible.findIndex((s) => s.key === OTHERS_KEY);
    expect(matrix[others]).toEqual([19, 19]);
  });

  it('places single bars from zero', () => {
    const { rects } = geometryOf(D, ['a'], 'single');
    expect(rects).toHaveLength(4);
    const xs = rects.map((r) => r.x);
    expect([...xs].sort((p, q) => p - q)).toEqual(xs);
    expect(new Set(rects.map((r) => r.width)).size).toBe(1);
    expect(new Set(rects.map((r) => r.y + r.height)).size).toBe(1);
    const [seg, , qua] = rects;
    expect((qua?.height ?? 0) / (seg?.height ?? 1)).toBeCloseTo(1.25, 2);
  });

  it('stacks negatives below zero', () => {
    const data = [{ k: 'Seg', a: 3, b: -2, c: 4 }];
    const vertical = geometryOf(data, ['a', 'b', 'c'], 'stacked').rects;
    const [a, b, c] = vertical;
    if (!a || !b || !c) throw new Error('faltam barras');
    expect(vertical.every((r) => r.height > 0)).toBe(true);
    expect(b.y).toBeCloseTo(a.y + a.height, 5);
    expect(b.y + b.height).toBeGreaterThan(b.y);
    expect(c.y + c.height).toBeCloseTo(a.y, 5);
    const horizontal = geometryOf(data, ['a', 'b', 'c'], 'stacked', 'horizontal').rects;
    const [ha, hb] = horizontal;
    if (!ha || !hb) throw new Error('faltam barras');
    expect(hb.x + hb.width).toBeCloseTo(ha.x, 5);
  });

  it('treats single with several series as grouped', () => {
    expect(geometryOf(D, ['a', 'b', 'c'], 'single')).toEqual(
      geometryOf(D, ['a', 'b', 'c'], 'grouped'),
    );
    expect(rowOf(geometryOf(D, ['a', 'b', 'c'], 'grouped').rects, 2)).toHaveLength(4);
  });

  it('formats the value ticks', () => {
    const { valueTicks } = geometryOf(D, ['a'], 'single', 'vertical', (v) => String(v) + ' h');
    expect(valueTicks.length).toBeGreaterThan(1);
    expect(valueTicks.every((t) => t.value.endsWith(' h'))).toBe(true);
    expect(valueTicks[0]?.value).toBe('0 h');
  });
});
