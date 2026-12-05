import type { ChartSeries } from './chart-core.types';
import { othersValue, resolveSeries, seriesColor } from './series.utils';

const series = (n: number): ChartSeries[] =>
  Array.from({ length: n }, (_, i) => ({
    key: 's' + String(i + 1),
    name: 'Série ' + String(i + 1),
  }));

const repeated: ChartSeries[] = [
  { key: 'a', name: 'Alfa', colorSlot: 2 },
  { key: 'b', name: 'Beta', colorSlot: 2 },
  { key: 'c', name: 'Gama' },
];

const slotOf = (list: readonly { key: string; slot: unknown }[], key: string) =>
  list.find((item) => item.key === key)?.slot;

describe('series colors', () => {
  it('maps a slot to its chart variable', () => {
    expect(seriesColor(3)).toBe('var(--chart-3)');
  });

  it('colors series by their position in the list', () => {
    const { all } = resolveSeries(series(3));
    expect(all.map((s) => s.color)).toEqual(['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)']);
    expect(all.map((s) => s.slot)).toEqual([1, 2, 3]);
    expect(all.map((s) => s.keys)).toEqual([['s1'], ['s2'], ['s3']]);
  });

  it('honors a fixed color slot', () => {
    const { all } = resolveSeries([
      { key: 'a', name: 'A' },
      { key: 'b', name: 'B', colorSlot: 1 },
      { key: 'c', name: 'C' },
    ]);
    expect(slotOf(all, 'b')).toBe(1);
    expect(slotOf(all, 'a')).toBe(2);
    expect(slotOf(all, 'c')).toBe(3);
  });

  it('warns and gives a repeated slot the next free one', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { all } = resolveSeries(repeated);
    expect(slotOf(all, 'a')).toBe(2);
    expect(slotOf(all, 'b')).toBe(1);
    expect(slotOf(all, 'c')).toBe(3);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith(
      'ChartSeries: a posição de cor 2 já é da série Alfa; a série Beta recebe a próxima livre.',
    );
    warn.mockRestore();
  });

  it('does not warn in production', () => {
    vi.stubEnv('NODE_ENV', 'production');
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const { all } = resolveSeries(repeated);
    expect(warn).not.toHaveBeenCalled();
    expect(slotOf(all, 'b')).toBe(1);
    warn.mockRestore();
    vi.unstubAllEnvs();
  });

  it('groups series from the ninth on into Others', () => {
    const { all, overflow } = resolveSeries(series(10));
    expect(all).toHaveLength(9);
    expect(all.slice(0, 8).map((s) => s.color)).toEqual(
      Array.from({ length: 8 }, (_, i) => 'var(--chart-' + String(i + 1) + ')'),
    );
    expect(all[8]).toEqual({
      key: '__others__',
      name: 'Outros',
      color: 'var(--border-strong)',
      slot: null,
      keys: ['s9', 's10'],
    });
    expect(overflow).toEqual(['s9', 's10']);
    expect(all.some((s) => s.color.includes('--chart-9'))).toBe(false);
  });

  it('names Others with the given label', () => {
    expect(resolveSeries(series(9), [], 'Other').all[8]?.name).toBe('Other');
  });

  it('sends the ninth series to Others even with a fixed slot', () => {
    const list = series(10).map((s, i) => (i === 8 ? { ...s, colorSlot: 3 as const } : s));
    const { all, overflow } = resolveSeries(list);
    expect(all[2]?.color).toBe('var(--chart-3)');
    expect(overflow).toEqual(['s9', 's10']);
  });

  it('keeps the colors when a series is hidden', () => {
    const { all, visible } = resolveSeries(series(3), ['s1']);
    expect(visible.map((s) => [s.key, s.color])).toEqual([
      ['s2', 'var(--chart-2)'],
      ['s3', 'var(--chart-3)'],
    ]);
    expect(all.map((s) => s.color)).toEqual(['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)']);
  });

  it('hides Others only when all its series are hidden', () => {
    expect(resolveSeries(series(10), ['s9']).visible).toHaveLength(9);
    expect(resolveSeries(series(10), ['s9', 's10']).visible).toHaveLength(8);
  });

  it('sums the overflow values per datum', () => {
    const value = (d: Record<string, number>, key: string) => d[key] ?? 0;
    expect(othersValue(value, ['s9', 's10'])({ s1: 5, s9: 3, s10: 4 })).toBe(7);
    expect(othersValue(value, [])({ s1: 5 })).toBe(0);
  });
});
