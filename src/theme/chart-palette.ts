// Checagem da paleta categórica dos gráficos (RF-05): luminosidade e croma em OKLCH e separação entre vizinhas em OKLab, na visão normal e com protan e deutan simulados por Machado, Oliveira e Fernandes (2009), severidade 1,0.
import type { Theme, ThemeName, ThemeTokens } from './theme';
import { CHART_TOKENS, dark, light, type ChartToken } from './tokens';

/** Visão em que a separação é medida: normal ou com protanopia ou deuteranopia simuladas. */
export type ChartVision = 'normal' | 'protan' | 'deutan';

/** Problema apontado na paleta de gráficos de um tema: separação, luminosidade ou croma. */
export type ChartPaletteViolation =
  | {
      theme: ThemeName;
      check: 'separation';
      a: ChartToken;
      b: ChartToken;
      vision: ChartVision;
      deltaE: number;
      minimum: number;
    }
  | {
      theme: ThemeName;
      check: 'lightness' | 'chroma';
      token: ChartToken;
      value: number;
      range: readonly [number, number];
    };

const LIGHTNESS_RANGE: Record<ThemeName, readonly [number, number]> = {
  light: [0.43, 0.78],
  dark: [0.48, 0.7],
};
const CHROMA_RANGE: readonly [number, number] = [0.1, Number.POSITIVE_INFINITY];
const SEPARATION_MINIMUM: Record<ChartVision, number> = { normal: 15, protan: 8, deutan: 8 };

type Matrix = readonly [
  readonly [number, number, number],
  readonly [number, number, number],
  readonly [number, number, number],
];

const PROTAN: Matrix = [
  [0.152286, 1.052583, -0.204868],
  [0.114503, 0.786281, 0.099216],
  [-0.003882, -0.048116, 1.051998],
];
const DEUTAN: Matrix = [
  [0.367322, 0.860646, -0.227968],
  [0.280085, 0.672501, 0.047413],
  [-0.01182, 0.04294, 0.968881],
];

const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

function parseHex(value: string): [number, number, number] {
  if (!HEX_COLOR.test(value)) {
    throw new TypeError(`Cor fora do formato #RGB ou #RRGGBB: ${value}`);
  }
  const digits = value.slice(1);
  const full =
    digits.length === 3
      ? digits
          .split('')
          .map((d) => d + d)
          .join('')
      : digits;
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function toLinear(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function simulate(
  rgb: readonly [number, number, number],
  matrix: Matrix,
): [number, number, number] {
  const [r, g, b] = rgb;
  const channel = (m: readonly [number, number, number]): number =>
    Math.min(1, Math.max(0, m[0] * r + m[1] * g + m[2] * b));
  return [channel(matrix[0]), channel(matrix[1]), channel(matrix[2])];
}

function linearToOklab([r, g, b]: readonly [number, number, number]): [number, number, number] {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabFor(hex: string, vision: ChartVision): [number, number, number] {
  const [r, g, b] = parseHex(hex);
  const rgb = [toLinear(r), toLinear(g), toLinear(b)] as const;
  if (vision === 'protan') return linearToOklab(simulate(rgb, PROTAN));
  if (vision === 'deutan') return linearToOklab(simulate(rgb, DEUTAN));
  return linearToOklab(rgb);
}

/** Luminosidade e croma de uma cor em OKLCH. Exportada do arquivo só para os testes, fora de `src/theme/index.ts`. */
export function toOklch(hex: string): { l: number; c: number } {
  const [l, a, b] = oklabFor(hex, 'normal');
  return { l, c: Math.hypot(a, b) };
}

/** Distância euclidiana em OKLab × 100 entre duas cores na visão dada. Exportada só para os testes. */
export function deltaE(a: string, b: string, vision: ChartVision): number {
  const [l1, a1, b1] = oklabFor(a, vision);
  const [l2, a2, b2] = oklabFor(b, vision);
  return Math.hypot(l1 - l2, a1 - a2, b1 - b2) * 100;
}

// Vizinhas são os pares 1–2 a 7–8, sem 8–1 (RF-05).
const NEIGHBORS: readonly (readonly [ChartToken, ChartToken])[] = [
  ['chart1', 'chart2'],
  ['chart2', 'chart3'],
  ['chart3', 'chart4'],
  ['chart4', 'chart5'],
  ['chart5', 'chart6'],
  ['chart6', 'chart7'],
  ['chart7', 'chart8'],
];

// O tipo garante a paleta inteira ou ausente; sem ela, vale a do Ishtar Sink, a mesma das `--chart-*` do `tokens.css`.
function paletteOf(tokens: ThemeTokens, name: ThemeName): Record<ChartToken, string> {
  const fallback = name === 'light' ? light : dark;
  return Object.fromEntries(
    CHART_TOKENS.map((token) => [token, tokens[token] ?? fallback[token]]),
  ) as Record<ChartToken, string>;
}

function checkColors(
  name: ThemeName,
  palette: Record<ChartToken, string>,
): ChartPaletteViolation[] {
  const violations: ChartPaletteViolation[] = [];
  const [min, max] = LIGHTNESS_RANGE[name];
  for (const token of CHART_TOKENS) {
    const { l, c } = toOklch(palette[token]);
    if (l < min || l > max) {
      violations.push({
        theme: name,
        check: 'lightness',
        token,
        value: l,
        range: LIGHTNESS_RANGE[name],
      });
    }
    if (c < CHROMA_RANGE[0]) {
      violations.push({ theme: name, check: 'chroma', token, value: c, range: CHROMA_RANGE });
    }
  }
  return violations;
}

function checkNeighbors(
  name: ThemeName,
  palette: Record<ChartToken, string>,
): ChartPaletteViolation[] {
  const violations: ChartPaletteViolation[] = [];
  for (const [a, b] of NEIGHBORS) {
    for (const vision of ['normal', 'protan', 'deutan'] as const) {
      const value = deltaE(palette[a], palette[b], vision);
      if (value < SEPARATION_MINIMUM[vision]) {
        violations.push({
          theme: name,
          check: 'separation',
          a,
          b,
          vision,
          deltaE: value,
          minimum: SEPARATION_MINIMUM[vision],
        });
      }
    }
  }
  return violations;
}

/**
 * Confere a paleta categórica de gráficos dos dois temas. Cada cor fica na faixa de luminosidade
 * OKLCH do tema (claro 0,43–0,78; escuro 0,48–0,70) e acima do croma 0,10; cada par de vizinhas
 * (1–2 a 7–8, sem 8–1) tem ΔE em OKLab × 100 de pelo menos 15 na visão normal e 8 em protan e
 * deutan. Um tema sem paleta é conferido com a paleta do Ishtar Sink. Devolve a lista de violações,
 * vazia quando tudo passa; lança `TypeError` para valor que não é cor hexadecimal.
 */
export function checkChartPalette(theme: Theme): ChartPaletteViolation[] {
  return (['light', 'dark'] as const).flatMap((name) => {
    const palette = paletteOf(theme[name], name);
    return [...checkColors(name, palette), ...checkNeighbors(name, palette)];
  });
}
