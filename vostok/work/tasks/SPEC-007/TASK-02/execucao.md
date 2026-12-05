### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-05, RNF-01, RNF-02, CT-05, FA-03, FA-05, "Contratos e interfaces": blocos "Tokens" e "Checagem", decisões 13, 16, 17 e 18)
- `vostok/work/tasks/SPEC-007/TASK-02/tecnico.md`
- `src/theme/tokens.ts` (`light`, `dark`, `CHART_TOKENS` e `ChartToken`, criados pela TASK-01)
- `src/theme/theme.ts` (`Theme`, `ThemeName`, `ThemeTokens` com a paleta inteira ou ausente, da TASK-01)
- `src/theme/contrast.ts` (modelo de checagem exportada: `HEX_COLOR`, `toFullHex`, `checkThemeContrast`)
- `src/theme/contrast.test.ts` (modelo dos testes de checagem com `defineTheme` e `toContainEqual(expect.objectContaining(...))`)
- `src/theme/theme.test.ts` (auxiliar `withoutChartPalette`, da TASK-01)
- `src/theme/index.ts` (exportações do tema)

### Mudar

- `src/theme/chart-palette.test.ts` (criar): ΔE de referência, OKLCH, paleta padrão, tema sem paleta e as violações de separação, luminosidade e croma (CT-05, RNF-01, RNF-02).
- `src/theme/chart-palette.ts` (criar): `checkChartPalette`, `ChartPaletteViolation` e as conversões sRGB → OKLab/OKLCH com a simulação de protan e deutan (RF-05).
- `src/theme/index.ts` (alterar): exporta `checkChartPalette`, `CHART_TOKENS` e os tipos `ChartPaletteViolation`, `ChartVision` e `ChartToken` (RF-05).

### Passos

1. `src/theme/chart-palette.test.ts` (criar): importe `describe, expect, it` de `vitest`; `checkChartPalette, deltaE, toOklch` de `./chart-palette`; `defineTheme, ishtarSinkTheme` de `./theme`; `CHART_TOKENS, dark, light, type ChartToken` de `./tokens`. Copie o auxiliar `withoutChartPalette` de `src/theme/theme.test.ts` (com `chartKeys`). Nenhum nome de teste contém as palavras `error` nem `warning`. Testes:
   - `it.each([['light', 'chart4', 'chart5', 'normal', 20.5], ['light', 'chart4', 'chart5', 'protan', 19.8], ['light', 'chart4', 'chart5', 'deutan', 17.0], ['dark', 'chart5', 'chart6', 'normal', 38.2], ['dark', 'chart5', 'chart6', 'protan', 22.5], ['dark', 'chart5', 'chart6', 'deutan', 10.1]] as const)('%s %s–%s in %s vision matches the reference ΔE %s', (mode, a, b, vision, reference) => { const tokens = mode === 'light' ? light : dark; expect(Math.abs(deltaE(tokens[a], tokens[b], vision) - reference)).toBeLessThanOrEqual(0.1); })` (CT-05).
   - `it('reads lightness and chroma in OKLCH')`: `toOklch('#FFFFFF')` tem `l` `toBeCloseTo(1, 3)` e `c` `toBeCloseTo(0, 3)`; `toOklch(light.chart1)` tem `l` `toBeCloseTo(0.54, 2)` e `c` `toBeCloseTo(0.215, 2)`; `toOklch('#fff')` é igual a `toOklch('#FFFFFF')`.
   - `it('finds nothing wrong in the default palettes')` (RNF-01, RNF-02, CT-05): `expect(checkChartPalette(ishtarSinkTheme)).toEqual([])`.
   - `it('checks the Ishtar Sink palette when a theme has none')` (CT-05, FA-01): `expect(checkChartPalette(defineTheme({ light: withoutChartPalette(light), dark: withoutChartPalette(dark) }))).toEqual([])`.
   - `it('points two nearly equal neighbors')` (CT-05): `const violations = checkChartPalette(defineTheme({ light: { ...light, chart2: '#6E4DE3' }, dark }));`; `expect(violations).toHaveLength(3)`; para cada `vision` de `['normal', 'protan', 'deutan']`, `expect(violations).toContainEqual(expect.objectContaining({ theme: 'light', check: 'separation', a: 'chart1', b: 'chart2', vision, minimum: vision === 'normal' ? 15 : 8 }))`; e todo `deltaE` dessas violações é menor que 1.
   - `it('points a color out of the lightness range')` (CT-05): `checkChartPalette(defineTheme({ light: { ...light, chart4: '#FFF37A' }, dark }))` tem exatamente um item, `{ theme: 'light', check: 'lightness', token: 'chart4', value: expect.closeTo(0.95, 2), range: [0.43, 0.78] }` (comparar com `toEqual([expect.objectContaining(...)])`).
   - `it('points a gray color below the minimum chroma')` (CT-05): `checkChartPalette(defineTheme({ light: { ...light, chart3: '#808080' }, dark }))` tem exatamente um item, `{ theme: 'light', check: 'chroma', token: 'chart3', value: expect.closeTo(0, 3), range: [0.1, Number.POSITIVE_INFINITY] }`.
   - `it('points violations in the dark palette too')` (CT-05): `checkChartPalette(defineTheme({ light, dark: { ...dark, chart6: '#E34E8C' } }))` tem exatamente 3 itens, todos com `theme: 'dark'`, `check: 'separation'`, `a: 'chart5'` e `b: 'chart6'`.
   - `it('does not compare the last color with the first')` (RF-05): com `light: { ...light, chart8: light.chart1 }`, a lista não contém `expect.objectContaining({ a: 'chart8', b: 'chart1' })` nem `expect.objectContaining({ a: 'chart1', b: 'chart8' })` (as vizinhas 7–8 podem aparecer).
   - `it('throws on a value that is not a hex color')`: `expect(() => checkChartPalette(defineTheme({ light: { ...light, chart1: 'rgb(0, 0, 0)' }, dark }))).toThrow(TypeError)`.
   - `it('lists the chart tokens in slot order')`: `expect(CHART_TOKENS).toHaveLength(8)` (garante o import de `CHART_TOKENS` e `ChartToken` no arquivo; use `ChartToken` no tipo do auxiliar).
   Confira: `pnpm vitest run src/theme/chart-palette.test.ts` falha porque `./chart-palette` não existe.
2. `src/theme/chart-palette.ts` (criar), com até 200 linhas, nesta ordem:
   - Comentário de topo: `// Checagem da paleta categórica dos gráficos (RF-05): luminosidade e croma em OKLCH e separação entre vizinhas em OKLab, na visão normal e com protan e deutan simulados por Machado, Oliveira e Fernandes (2009), severidade 1,0.`
   - Imports: `import type { Theme, ThemeName, ThemeTokens } from './theme';` e `import { CHART_TOKENS, dark, light, type ChartToken } from './tokens';`.
   - Tipos exportados, com JSDoc em pt-br:
     ```ts
     export type ChartVision = 'normal' | 'protan' | 'deutan';
     export type ChartPaletteViolation =
       | { theme: ThemeName; check: 'separation'; a: ChartToken; b: ChartToken; vision: ChartVision; deltaE: number; minimum: number }
       | { theme: ThemeName; check: 'lightness' | 'chroma'; token: ChartToken; value: number; range: readonly [number, number] };
     ```
   - Constantes de módulo: `const LIGHTNESS_RANGE: Record<ThemeName, readonly [number, number]> = { light: [0.43, 0.78], dark: [0.48, 0.7] };`, `const CHROMA_RANGE: readonly [number, number] = [0.1, Number.POSITIVE_INFINITY];` e `const SEPARATION_MINIMUM: Record<ChartVision, number> = { normal: 15, protan: 8, deutan: 8 };`.
   - Matrizes de Machado 2009, severidade 1,0, aplicadas ao RGB linear (linha × vetor `[r, g, b]`), exatamente com estes números:
     ```ts
     type Matrix = readonly [readonly [number, number, number], readonly [number, number, number], readonly [number, number, number]];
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
     ```
   - `const HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;` e `function parseHex(value: string): [number, number, number]`: fora do formato, `throw new TypeError(`Cor fora do formato #RGB ou #RRGGBB: ${value}`)` (mesma mensagem de `contrast.ts`); `#RGB` vira `#RRGGBB` duplicando cada dígito; devolve `[r, g, b]` em 0–255.
   - `function toLinear(channel: number): number`: `const c = channel / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;` (limiar 0,04045 do sRGB, não o 0,03928 de `contrast.ts`).
   - `function simulate(rgb: readonly [number, number, number], matrix: Matrix): [number, number, number]`: cada canal é `m[0] * r + m[1] * g + m[2] * b` da linha correspondente, preso entre 0 e 1 (`Math.min(1, Math.max(0, x))`).
   - `function linearToOklab([r, g, b]: readonly [number, number, number]): [number, number, number]` (Ottosson), exatamente:
     ```ts
     const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
     const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
     const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
     return [
       0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
       1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
       0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
     ];
     ```
   - `function oklabFor(hex: string, vision: ChartVision): [number, number, number]`: `const [r, g, b] = parseHex(hex); const rgb = [toLinear(r), toLinear(g), toLinear(b)] as const;`; `normal` usa `rgb`, `protan` usa `simulate(rgb, PROTAN)` e `deutan` usa `simulate(rgb, DEUTAN)`; devolve `linearToOklab(...)`.
   - `export function toOklch(hex: string): { l: number; c: number }`: `const [l, a, b] = oklabFor(hex, 'normal'); return { l, c: Math.hypot(a, b) };`. JSDoc: exportada do arquivo só para os testes, fora de `src/theme/index.ts`.
   - `export function deltaE(a: string, b: string, vision: ChartVision): number`: `const [l1, a1, b1] = oklabFor(a, vision); const [l2, a2, b2] = oklabFor(b, vision); return Math.hypot(l1 - l2, a1 - a2, b1 - b2) * 100;`. JSDoc: distância euclidiana em OKLab × 100; exportada só para os testes.
   - `const NEIGHBORS: readonly (readonly [ChartToken, ChartToken])[] = [['chart1', 'chart2'], ['chart2', 'chart3'], ['chart3', 'chart4'], ['chart4', 'chart5'], ['chart5', 'chart6'], ['chart6', 'chart7'], ['chart7', 'chart8']];` com o comentário: vizinhas são os pares 1–2 a 7–8, sem 8–1 (RF-05).
   - `function paletteOf(tokens: ThemeTokens, name: ThemeName): Record<ChartToken, string>`: `const fallback = name === 'light' ? light : dark; return Object.fromEntries(CHART_TOKENS.map((token) => [token, tokens[token] ?? fallback[token]])) as Record<ChartToken, string>;` com o comentário: o tipo garante a paleta inteira ou ausente; sem ela, vale a do Ishtar Sink, a mesma das `--chart-*` do `tokens.css`.
   - `function checkColors(name: ThemeName, palette: Record<ChartToken, string>): ChartPaletteViolation[]`: para cada `token` de `CHART_TOKENS`, com `const { l, c } = toOklch(palette[token])` e `const [min, max] = LIGHTNESS_RANGE[name]`: `l < min || l > max` (limites inclusivos) empurra `{ theme: name, check: 'lightness', token, value: l, range: LIGHTNESS_RANGE[name] }`; `c < CHROMA_RANGE[0]` empurra `{ theme: name, check: 'chroma', token, value: c, range: CHROMA_RANGE }`.
   - `function checkNeighbors(name: ThemeName, palette: Record<ChartToken, string>): ChartPaletteViolation[]`: para cada `[a, b]` de `NEIGHBORS` e cada `vision` de `['normal', 'protan', 'deutan'] as const`, `const value = deltaE(palette[a], palette[b], vision)`; se `value < SEPARATION_MINIMUM[vision]`, empurra `{ theme: name, check: 'separation', a, b, vision, deltaE: value, minimum: SEPARATION_MINIMUM[vision] }`.
   - `export function checkChartPalette(theme: Theme): ChartPaletteViolation[]` com JSDoc (o que confere, as faixas, os mínimos e o tema sem paleta): para `name` de `['light', 'dark'] as const`, `const palette = paletteOf(theme[name], name)` e junta `checkColors(name, palette)` e `checkNeighbors(name, palette)`, nessa ordem, primeiro do claro e depois do escuro.
   Confira: `pnpm vitest run src/theme/chart-palette.test.ts` passa, com os seis casos de ΔE de referência.
3. `src/theme/index.ts` (alterar): acrescente `CHART_TOKENS` à lista do `export { ... } from './tokens'` (depois de `itemPalette`), a linha `export type { ChartToken } from './tokens';`, a linha `export { checkChartPalette } from './chart-palette';` e a linha `export type { ChartPaletteViolation, ChartVision } from './chart-palette';`, depois das exportações de `./contrast`. `deltaE` e `toOklch` não são exportados. Confira: `test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/theme/')"` termina com código 0.
4. Rode `pnpm exec prettier --write src/theme` e depois a Verificação inteira. Confira: todos os comandos terminam com código 0 e `src/theme/chart-palette.ts` tem até 200 linhas.
