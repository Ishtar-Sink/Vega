import { describe, expect, it } from 'vitest';
import { checkChartPalette, deltaE, toOklch } from './chart-palette';
import { defineTheme, ishtarSinkTheme } from './theme';
import { CHART_TOKENS, dark, light, type ChartToken } from './tokens';

const chartKeys: readonly string[] = CHART_TOKENS;

function withoutChartPalette<T extends Record<ChartToken, string>>(tokens: T): Omit<T, ChartToken> {
  return Object.fromEntries(
    Object.entries(tokens).filter(([key]) => !chartKeys.includes(key)),
  ) as Omit<T, ChartToken>;
}

describe('deltaE', () => {
  it.each([
    ['light', 'chart4', 'chart5', 'normal', 20.5],
    ['light', 'chart4', 'chart5', 'protan', 19.8],
    ['light', 'chart4', 'chart5', 'deutan', 17.0],
    ['dark', 'chart5', 'chart6', 'normal', 38.2],
    ['dark', 'chart5', 'chart6', 'protan', 22.5],
    ['dark', 'chart5', 'chart6', 'deutan', 10.1],
  ] as const)(
    '%s %s–%s in %s vision matches the reference ΔE %s',
    (mode, a, b, vision, reference) => {
      const tokens = mode === 'light' ? light : dark;
      expect(Math.abs(deltaE(tokens[a], tokens[b], vision) - reference)).toBeLessThanOrEqual(0.1);
    },
  );
});

describe('toOklch', () => {
  it('reads lightness and chroma in OKLCH', () => {
    expect(toOklch('#FFFFFF').l).toBeCloseTo(1, 3);
    expect(toOklch('#FFFFFF').c).toBeCloseTo(0, 3);
    expect(toOklch(light.chart1).l).toBeCloseTo(0.54, 2);
    expect(toOklch(light.chart1).c).toBeCloseTo(0.215, 2);
    expect(toOklch('#fff')).toEqual(toOklch('#FFFFFF'));
  });
});

describe('checkChartPalette', () => {
  it('finds nothing wrong in the default palettes', () => {
    expect(checkChartPalette(ishtarSinkTheme)).toEqual([]);
  });

  it('checks the Ishtar Sink palette when a theme has none', () => {
    const theme = defineTheme({
      light: withoutChartPalette(light),
      dark: withoutChartPalette(dark),
    });
    expect(checkChartPalette(theme)).toEqual([]);
  });

  it('points two nearly equal neighbors', () => {
    const violations = checkChartPalette(
      defineTheme({ light: { ...light, chart2: '#6E4DE3' }, dark }),
    );
    expect(violations).toHaveLength(3);
    for (const vision of ['normal', 'protan', 'deutan'] as const) {
      expect(violations).toContainEqual(
        expect.objectContaining({
          theme: 'light',
          check: 'separation',
          a: 'chart1',
          b: 'chart2',
          vision,
          minimum: vision === 'normal' ? 15 : 8,
        }),
      );
    }
    for (const violation of violations) {
      if (violation.check === 'separation') expect(violation.deltaE).toBeLessThan(1);
    }
  });

  it('points a color out of the lightness range', () => {
    const violations = checkChartPalette(
      defineTheme({ light: { ...light, chart4: '#FFF37A' }, dark }),
    );
    expect(violations).toEqual([
      expect.objectContaining({
        theme: 'light',
        check: 'lightness',
        token: 'chart4',
        value: expect.closeTo(0.95, 2) as number,
        range: [0.43, 0.78],
      }),
    ]);
  });

  it('points a gray color below the minimum chroma', () => {
    const violations = checkChartPalette(
      defineTheme({ light: { ...light, chart3: '#808080' }, dark }),
    );
    expect(violations).toEqual([
      expect.objectContaining({
        theme: 'light',
        check: 'chroma',
        token: 'chart3',
        value: expect.closeTo(0, 3) as number,
        range: [0.1, Number.POSITIVE_INFINITY],
      }),
    ]);
  });

  it('points violations in the dark palette too', () => {
    const violations = checkChartPalette(
      defineTheme({ light, dark: { ...dark, chart6: '#E34E8C' } }),
    );
    expect(violations).toHaveLength(3);
    for (const violation of violations) {
      expect(violation).toMatchObject({
        theme: 'dark',
        check: 'separation',
        a: 'chart5',
        b: 'chart6',
      });
    }
  });

  it('does not compare the last color with the first', () => {
    const violations = checkChartPalette(
      defineTheme({ light: { ...light, chart8: light.chart1 }, dark }),
    );
    expect(violations).not.toContainEqual(expect.objectContaining({ a: 'chart8', b: 'chart1' }));
    expect(violations).not.toContainEqual(expect.objectContaining({ a: 'chart1', b: 'chart8' }));
  });

  it('throws on a value that is not a hex color', () => {
    expect(() =>
      checkChartPalette(defineTheme({ light: { ...light, chart1: 'rgb(0, 0, 0)' }, dark })),
    ).toThrow(TypeError);
  });

  it('lists the chart tokens in slot order', () => {
    expect(CHART_TOKENS).toHaveLength(8);
  });
});
