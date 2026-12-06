import type { ChartSeries } from '../chart-core/chart-core.types';
import { allSeriesHidden, formatCell, toggleKeys } from './chart-frame.utils';

const SERIES: ChartSeries<'a' | 'b' | 'c'>[] = [
  { key: 'a', name: 'A' },
  { key: 'b', name: 'B' },
  { key: 'c', name: 'C' },
];

describe('chart-frame utils', () => {
  it('hides keys that are visible', () => {
    expect(toggleKeys(['a'], ['b'])).toEqual(['a', 'b']);
  });

  it('shows keys that are all hidden', () => {
    expect(toggleKeys(['a', 'b'], ['b'])).toEqual(['a']);
  });

  it('hides the whole group when part of it is visible', () => {
    expect(toggleKeys(['x'], ['x', 'y'])).toEqual(['x', 'y']);
  });

  it('knows when every series is hidden', () => {
    expect(allSeriesHidden(SERIES, ['a', 'b', 'c'])).toBe(true);
    expect(allSeriesHidden(SERIES, ['a', 'b'])).toBe(false);
    expect(allSeriesHidden([], [])).toBe(false);
  });

  it('formats number cells and keeps text cells', () => {
    type Row = { n: number; t: string };
    const d: Row = { n: 1234.5, t: 'seg' };
    const fmt = (v: number) => new Intl.NumberFormat('pt-BR').format(v);
    expect(formatCell({ key: 'n', header: 'N', value: (r: Row) => r.n }, d, fmt)).toBe('1.234,5');
    expect(
      formatCell(
        { key: 'n', header: 'N', value: (r: Row) => r.n, format: (v) => v.toFixed(0) + ' h' },
        d,
        fmt,
      ),
    ).toBe('1235 h');
    expect(formatCell({ key: 't', header: 'T', value: (r: Row) => r.t }, d, fmt)).toBe('seg');
  });
});
