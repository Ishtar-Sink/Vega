import { OTHERS_KEY } from '../chart-core/chart-core.constants';
import { MIN_SLICE_ANGLE } from './donut-chart.constants';
import { aggregateByCategory, buildSlices, sliceAngles, visibleTotal } from './donut-chart.utils';

const categories = Array.from({ length: 9 }, (_, i) => ({
  key: 'c' + String(i + 1),
  name: 'Categoria ' + String(i + 1),
}));
const values = [40, 30, 20, 15, 10, 8, 5, 3, 2];
const totals = new Map(categories.map((c, i) => [c.key, values[i] ?? 0]));

describe('aggregateByCategory', () => {
  it('sums values by category', () => {
    const result = aggregateByCategory(
      [
        { k: 'a', v: 2 },
        { k: 'a', v: 3 },
        { k: 'b', v: 1 },
      ],
      (d) => d.k,
      (d) => d.v,
    );
    expect(result.get('a')).toBe(5);
    expect(result.get('b')).toBe(1);
  });
});

describe('buildSlices', () => {
  it('keeps six slices and sums the rest into Others', () => {
    const slices = buildSlices(categories, totals, [], 'Outros');
    expect(slices).toHaveLength(7);
    slices.slice(0, 6).forEach((slice, i) => {
      expect(slice.key).toBe('c' + String(i + 1));
      expect(slice.color).toBe('var(--chart-' + String(i + 1) + ')');
    });
    expect(slices[6]).toMatchObject({
      key: OTHERS_KEY,
      name: 'Outros',
      color: 'var(--border-strong)',
      value: 10,
      keys: ['c7', 'c8', 'c9'],
    });
  });

  it('colors slices by list position, not by value', () => {
    const slices = buildSlices(
      categories,
      new Map([
        ['c1', 1],
        ['c2', 100],
      ]),
      [],
      'Outros',
    );
    expect(slices[0]?.color).toBe('var(--chart-1)');
    expect(slices[1]?.color).toBe('var(--chart-2)');
  });

  it('drops hidden slices and keeps the other colors', () => {
    const slices = buildSlices(categories, totals, ['c1', 'c8'], 'Outros');
    expect(slices.find((s) => s.key === 'c1')).toBeUndefined();
    expect(slices.find((s) => s.key === 'c2')?.color).toBe('var(--chart-2)');
    expect(slices.find((s) => s.key === OTHERS_KEY)?.value).toBe(7);
    const none = buildSlices(categories, totals, ['c7', 'c8', 'c9'], 'Outros');
    expect(none.find((s) => s.key === OTHERS_KEY)).toBeUndefined();
  });
});

describe('visibleTotal', () => {
  it('totals only the visible slices', () => {
    expect(visibleTotal(buildSlices(categories, totals, [], 'Outros'))).toBe(133);
    expect(visibleTotal(buildSlices(categories, totals, ['c1'], 'Outros'))).toBe(93);
  });
});

describe('sliceAngles', () => {
  it('gives a slice under 1% the minimum angle', () => {
    const [first, second] = sliceAngles([1000, 5]);
    if (!first || !second) throw new Error('faltam intervalos');
    expect(second.end - second.start).toBeGreaterThanOrEqual(MIN_SLICE_ANGLE);
    expect(first.end - first.start + (second.end - second.start)).toBeCloseTo(2 * Math.PI, 9);
    expect(first.start).toBe(-Math.PI / 2);
  });

  it('skips zero and negative values', () => {
    const angles = sliceAngles([10, 0, -3, 10]).map((a) => a.end - a.start);
    expect(angles[1]).toBe(0);
    expect(angles[2]).toBe(0);
    expect(angles[0]).toBeCloseTo(Math.PI, 9);
    expect(angles[3]).toBeCloseTo(Math.PI, 9);
  });

  it('keeps a single slice drawable', () => {
    const [only] = sliceAngles([7]);
    if (!only) throw new Error('falta o intervalo');
    expect(only.end - only.start).toBeLessThan(2 * Math.PI);
    expect(only.end - only.start).toBeGreaterThan(2 * Math.PI - 0.001);
  });
});
