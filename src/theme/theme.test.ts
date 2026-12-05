import { describe, expect, it } from 'vitest';
import { defineTheme, ishtarSinkTheme, type ThemeTokens } from './theme';
import { CHART_TOKENS, dark, light, type ChartToken } from './tokens';

const chartKeys: readonly string[] = CHART_TOKENS;

function withoutChartPalette<T extends Record<ChartToken, string>>(tokens: T): Omit<T, ChartToken> {
  return Object.fromEntries(
    Object.entries(tokens).filter(([key]) => !chartKeys.includes(key)),
  ) as Omit<T, ChartToken>;
}

describe('theme', () => {
  it('defineTheme returns the theme it receives', () => {
    const theme = { light: { ...light, primary: '#0F766E' }, dark };
    expect(defineTheme(theme)).toBe(theme);
  });

  it('ishtarSinkTheme uses the Ishtar Sink tokens, with light as the default', () => {
    expect(ishtarSinkTheme.light).toBe(light);
    expect(ishtarSinkTheme.dark).toBe(dark);
  });

  it('rejects, at type level, a light theme missing a token', () => {
    const incomplete: Omit<ThemeTokens, 'textFaint'> = light;
    // @ts-expect-error o tema claro não tem textFaint
    defineTheme({ light: incomplete, dark });
  });

  it('rejects, at type level, a dark theme missing a token', () => {
    const incomplete: Omit<ThemeTokens, 'primarySoft'> = dark;
    // @ts-expect-error o tema escuro não tem primarySoft
    defineTheme({ light, dark: incomplete });
  });

  it('rejects, at type level, a theme without the dark theme', () => {
    // @ts-expect-error falta o tema escuro
    defineTheme({ light });
  });
  it('accepts a theme without the chart palette', () => {
    const theme = defineTheme({
      light: withoutChartPalette(light),
      dark: withoutChartPalette(dark),
    });
    expect(theme.light).not.toHaveProperty('chart1');
    expect(theme.dark).not.toHaveProperty('chart8');
    expect(theme.light.primary).toBe(light.primary);
  });

  it('ishtarSinkTheme carries the full chart palette', () => {
    expect(CHART_TOKENS.map((t) => ishtarSinkTheme.light[t])).toEqual(
      CHART_TOKENS.map((t) => light[t]),
    );
    expect(CHART_TOKENS.map((t) => ishtarSinkTheme.dark[t])).toEqual(
      CHART_TOKENS.map((t) => dark[t]),
    );
  });

  it('rejects, at type level, a partial chart palette', () => {
    const partial = { ...withoutChartPalette(light), chart1: '#6D4CE2' };
    // @ts-expect-error a paleta de gráficos é inteira ou ausente
    defineTheme({ light: partial, dark });
  });

  it('rejects, at type level, a theme without primary', () => {
    const noPrimary: Omit<ThemeTokens, 'primary'> = light;
    // @ts-expect-error o tema claro não tem primary
    defineTheme({ light: noPrimary, dark });
  });
});
