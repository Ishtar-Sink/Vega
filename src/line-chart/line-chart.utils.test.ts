import { OTHERS_KEY } from '../chart-core/chart-core.constants';
import { resolveSeries } from '../chart-core/series.utils';
import { lineColumns, lineGeometry, lineMatrix, nearestColumn } from './line-chart.utils';

const tz = process.env.TZ;

beforeAll(() => {
  process.env.TZ = 'America/Sao_Paulo';
});
afterAll(() => {
  process.env.TZ = tz;
});

interface Row {
  t: number | Date;
  a: number;
  b?: number;
}

// Criadas na chamada, depois do beforeAll fixar o fuso: no topo do arquivo, sairiam no fuso da máquina.
const hourRows = () => [8, 9, 11, 12].map((h): Row => ({ t: new Date(2026, 11, 5, h), a: h }));

function timeCase() {
  const hours = hourRows();
  const { columns, indexOf, isTime } = lineColumns(hours, (d) => d.t, 'hour');
  const palette = resolveSeries([{ key: 'a', name: 'A' }]);
  const matrix = lineMatrix(hours, columns, indexOf, palette.visible, (d) => d.a, []);
  const geometry = lineGeometry({
    matrix,
    columns,
    isTime,
    variant: 'area',
    width: 480,
    height: 240,
    formatValue: String,
  });
  return { columns, matrix, geometry };
}

describe('lineColumns', () => {
  it('sorts numeric x and labels it in the locale', () => {
    const data = [3, 1, 2, 1000].map((t): Row => ({ t, a: 1 }));
    const { columns } = lineColumns(data, (d) => d.t);
    expect(columns.map((c) => c.label)).toEqual(['1', '2', '3', '1.000']);
  });

  it('fills missing hours with empty columns', () => {
    const { columns, matrix } = timeCase();
    expect(columns.map((c) => c.label)).toEqual(['08:00', '09:00', '10:00', '11:00', '12:00']);
    expect(columns[2]?.hasData).toBe(false);
    expect(matrix[0]?.[2]).toBeNull();
    const days = [new Date(2026, 11, 5, 15), new Date(2026, 11, 7)].map((t): Row => ({ t, a: 1 }));
    expect(lineColumns(days, (d) => d.t).columns.map((c) => c.label)).toEqual([
      '05/12',
      '06/12',
      '07/12',
    ]);
  });
});

describe('lineMatrix', () => {
  it('sums the overflow series per x', () => {
    const series = Array.from({ length: 10 }, (_, i) => ({
      key: 's' + String(i),
      name: 'S' + String(i),
    }));
    const data = [{ t: 1 }, { t: 2 }];
    const { columns, indexOf } = lineColumns(data, (d) => d.t);
    const palette = resolveSeries(series);
    const matrix = lineMatrix(
      data,
      columns,
      indexOf,
      palette.visible,
      (_, key) => Number(key.slice(1)) + 1,
      palette.overflow,
    );
    const others = palette.visible.findIndex((s) => s.key === OTHERS_KEY);
    expect(matrix[others]).toEqual([19, 19]);
  });
});

describe('lineGeometry', () => {
  it('places time columns at a regular step', () => {
    const { columnX } = timeCase().geometry;
    const steps = columnX.slice(1).map((x, i) => x - (columnX[i] ?? 0));
    for (const step of steps) expect(step).toBeCloseTo(steps[0] ?? 0, 6);
  });

  it('breaks the line and the area at an empty column', () => {
    const [first] = timeCase().geometry.series;
    expect(first?.line.match(/M/g)).toHaveLength(2);
    expect(first?.area?.match(/M/g)).toHaveLength(2);
  });

  it('stacks the areas', () => {
    const data: Row[] = [{ t: 1, a: 4, b: 1 }];
    const { columns, indexOf, isTime } = lineColumns(data, (d) => d.t);
    const palette = resolveSeries([
      { key: 'a', name: 'A' },
      { key: 'b', name: 'B' },
    ]);
    const matrix = lineMatrix(data, columns, indexOf, palette.visible, (d, k) => d[k] ?? 0, []);
    const yOf = (variant: 'area' | 'stacked-area') => {
      const g = lineGeometry({
        matrix,
        columns,
        isTime,
        variant,
        width: 480,
        height: 240,
        formatValue: String,
      });
      return g.series.map((s) => s.points[0]?.y ?? NaN);
    };
    const [stackedA, stackedB] = yOf('stacked-area');
    const [areaA, areaB] = yOf('area');
    expect(stackedB).toBeLessThan(stackedA ?? 0);
    expect(areaB).toBeGreaterThan(areaA ?? 0);
  });
});

describe('nearestColumn', () => {
  it('picks the nearest column with data', () => {
    const x = [10, 20, 30, 40];
    expect(nearestColumn(x, 24, [0, 1, 3])).toBe(1);
    expect(nearestColumn(x, 36, [0, 1, 3])).toBe(3);
    expect(nearestColumn(x, 29, [0, 1, 3])).toBe(1);
  });
});
