import { dark, light, type ChartToken } from './tokens';

/** Paleta de gráficos de um tema: as oito cores ou nenhuma ([project/theme-02]). */
type ChartPaletteTokens = { [K in ChartToken]: string } | { [K in ChartToken]?: never };

/**
 * Tokens de um tema: todas as chaves do tema claro do Ishtar Sink, com valor de cor ou sombra.
 * A paleta de gráficos (`chart1` a `chart8`) é inteira ou ausente; sem ela, valem as cores do
 * Ishtar Sink, que o `tokens.css` declara em `--chart-1` a `--chart-8`.
 */
export type ThemeTokens = {
  [K in Exclude<keyof typeof light, ChartToken>]: string;
} & ChartPaletteTokens;

/** Tema completo: os dois modos são obrigatórios e cada um tem todos os tokens. */
export interface Theme {
  light: ThemeTokens;
  dark: ThemeTokens;
}

export type ThemeName = keyof Theme;

/** Identidade em tempo de execução; o tipo recusa um tema incompleto na compilação ([project/theme-02]). */
export function defineTheme(theme: Theme): Theme {
  return theme;
}

/** Tema padrão do ecossistema; o claro é o padrão. */
export const ishtarSinkTheme: Theme = defineTheme({ light, dark });
