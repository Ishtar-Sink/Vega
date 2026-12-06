import { OTHERS_KEY } from '../chart-core/chart-core.constants';
import { resolveSeries } from '../chart-core/series.utils';
import { extent, scatterPoints } from './scatter-chart.utils';

const series = [
  { key: 'a', name: 'Série A' },
  { key: 'b', name: 'Série B' },
];
interface Row {
  s: string;
  x: number;
  y: number;
}
const data: Row[] = [
  { s: 'a', x: 10, y: 10 },
  { s: 'b', x: 5, y: 2 },
  { s: 'a', x: 0, y: 0 },
  { s: 'b', x: 2, y: 8 },
];
const x = (d: Row) => d.x;
const y = (d: Row) => d.y;
const seriesOf = (d: Row) => d.s;

describe('scatterPoints', () => {
  it('orders the points by x', () => {
    const points = scatterPoints(data, x, y, seriesOf, resolveSeries(series), []);
    expect(points.map((p) => p.x)).toEqual([0, 2, 5, 10]);
    expect(points.map((p) => p.index)).toEqual([2, 3, 1, 0]);
    expect(points[0]?.series.key).toBe('a');
    expect(points[0]?.series.color).toBe('var(--chart-1)');
    expect(points[1]?.series.color).toBe('var(--chart-2)');
  });

  it('breaks ties by y and then by index', () => {
    const tied: Row[] = [
      { s: 'a', x: 1, y: 5 },
      { s: 'a', x: 1, y: 2 },
      { s: 'b', x: 1, y: 2 },
    ];
    const points = scatterPoints(tied, x, y, seriesOf, resolveSeries(series), []);
    expect(points.map((p) => p.index)).toEqual([1, 2, 0]);
  });

  it('drops the points of hidden series and keeps the colors', () => {
    const points = scatterPoints(data, x, y, seriesOf, resolveSeries(series), ['a']);
    expect(points).toHaveLength(2);
    expect(points.every((p) => p.series.color === 'var(--chart-2)')).toBe(true);
  });

  it('moves the points of the 9th series on into Others', () => {
    const many = Array.from({ length: 10 }, (_, i) => ({ key: 's' + String(i + 1), name: 'S' }));
    const rows: Row[] = many.map((s, i) => ({ s: s.key, x: i, y: i }));
    const palette = resolveSeries(many);
    const points = scatterPoints(rows, x, y, seriesOf, palette, []);
    const last = points.slice(8);
    expect(last.map((p) => p.series.key)).toEqual([OTHERS_KEY, OTHERS_KEY]);
    expect(last[0]?.series.color).toBe('var(--border-strong)');
    const hidden = scatterPoints(rows, x, y, seriesOf, palette, ['s9']);
    expect(hidden.filter((p) => p.series.key === OTHERS_KEY)).toHaveLength(1);
    expect(hidden.at(-1)?.index).toBe(9);
  });

  it('skips points of unknown series', () => {
    const rows: Row[] = [...data, { s: 'z', x: 1, y: 1 }];
    expect(scatterPoints(rows, x, y, seriesOf, resolveSeries(series), [])).toHaveLength(4);
  });
});

describe('extent', () => {
  it('returns the extent of the values', () => {
    expect(extent([3, -1, 7])).toEqual([-1, 7]);
    expect(extent([])).toEqual([0, 0]);
  });
});
