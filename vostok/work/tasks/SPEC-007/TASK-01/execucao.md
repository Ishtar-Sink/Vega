### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-01 a RF-04, RF-06, CT-01 a CT-04, CT-06, CB-07, RN-06, FA-01, FA-05, "Contratos e interfaces": bloco "Tokens", decisões 2, 7, 9, 14, 17, 18, 21 e 26)
- `vostok/work/tasks/SPEC-007/TASK-01/tecnico.md`
- `src/theme/tokens.ts` (objetos `light` e `dark`: os tokens de gráfico entram entre `infoSoft` e `shadowSm`)
- `src/theme/tokens.css` (blocos `:root,\n[data-theme='light']` e `[data-theme='dark']`)
- `src/theme/tokens.test.ts` (`toKebab`, que já faz `chart1` → `chart-1`; `block`; `expected`; o `describe('brand layer')`, modelo da sobrescrita por CSS)
- `src/theme/theme.ts` (`ThemeTokens`, `Theme`, `defineTheme`)
- `src/theme/theme.test.ts` (padrão dos testes de tipo com `// @ts-expect-error`)
- `src/theme/contrast.ts` (`ContrastRequirement` e `req`, que hoje usam `keyof ThemeTokens`)
- `src/theme/contrast.test.ts` (usa `tokens[foreground]` com `light` e `dark`; não pode quebrar)
- `vostok/rules/project/theme.md` ([project/theme-02] e [project/theme-04])

### Mudar

- `src/theme/tokens.test.ts` (alterar): paleta clara e escura na ordem, comentário de provisória, `--chart-1` a `--chart-8` sob cada tema e sobrescrita das `--chart-*` por CSS em tempo de execução (CT-01, CT-02, CT-03, RF-06).
- `src/theme/theme.test.ts` (alterar): tema sem paleta aceito; paleta parcial e tema sem `primary` recusados pelo tipo (CT-04, CB-07).
- `src/theme/tokens.ts` (alterar): `chart1` a `chart8` em `light` e `dark` (escuro com o comentário de provisória), `CHART_TOKENS` e `ChartToken` (RF-01, RF-02).
- `src/theme/tokens.css` (alterar): `--chart-1` a `--chart-8` nos dois temas (RF-03).
- `src/theme/theme.ts` (alterar): `ThemeTokens` com a paleta de gráficos inteira ou ausente (RF-04, CB-07).
- `src/theme/contrast.ts` (alterar): `ContrastRequirement` tipado sem as chaves de gráfico, que podem faltar (RF-04).
- `vostok/rules/project/theme.md` (alterar): exceção da paleta de gráficos na [project/theme-02] e as `--chart-*` na [project/theme-04] (RF-06).

### Passos

1. `src/theme/tokens.test.ts` (alterar): acrescente `CHART_TOKENS` ao `import { ... } from './tokens'` e, dentro do `describe('tokens', ...)`, depois do teste `light and dark have the same keys`, os testes abaixo. Nenhum nome de teste novo contém as palavras `error` nem `warning`.
   - `it('CHART_TOKENS lists chart1 to chart8 in order')`: `expect(CHART_TOKENS).toEqual(['chart1', 'chart2', 'chart3', 'chart4', 'chart5', 'chart6', 'chart7', 'chart8'])`.
   - `it('light chart palette has the eight colors in order')` (CT-01): `expect(CHART_TOKENS.map((t) => light[t])).toEqual(['#6D4CE2', '#F47230', '#0891B2', '#F2A600', '#EE7FAC', '#008A17', '#257DE0', '#EC4647'])`.
   - `it('dark chart palette has the eight provisional colors in order')` (CT-02): `expect(CHART_TOKENS.map((t) => dark[t])).toEqual(['#9887EF', '#E76624', '#06A3C4', '#D28E05', '#E24D8B', '#0AAC23', '#338CED', '#EB6263'])`.
   - `it('marks the dark chart palette as provisional in tokens.ts')` (CT-02): `const source = readFileSync(join(import.meta.dirname, 'tokens.ts'), 'utf8');`, `const darkBlock = source.slice(source.indexOf('export const dark'), source.indexOf('export const radii'));`, `const lines = darkBlock.split('\n');`, `const at = lines.findIndex((line) => line.trim().startsWith('chart1:'));`, `expect(at).toBeGreaterThan(0);` e `expect(lines[at - 1]).toMatch(/^\s*\/\/.*provisória/);`.
   - `it('tokens.css declares --chart-1 to --chart-8 under each theme')` (CT-03, RF-03): para `[":root,\n[data-theme='light']", light]` e `["[data-theme='dark']", dark]`, `const vars = block(selector);` e, para cada `CHART_TOKENS[i]`, `expect(vars[`--chart-${String(i + 1)}`]).toBe(normalize(tokens[token]))`. Os testes de espelho existentes (`tokens.css mirrors tokens.ts in the light theme ...` e `... in the dark theme`) passam a cobrir as chaves novas sem mudança, porque `toKebab('chart1')` dá `chart-1`.
   - Depois do `describe('brand layer', ...)`, um `describe('chart layer', ...)` com a mesma montagem do `brand layer` (`style`, `created` e o mesmo `afterEach`) e `it.each(['light', 'dark'] as const)('chart palette is overridable by CSS variables at runtime in %s', ...)` (RF-06): `const chartVars = Object.fromEntries(CHART_TOKENS.map((_, i) => [`--chart-${String(i + 1)}`, `#0${String(i + 1)}0${String(i + 1)}0${String(i + 1)}`]));` aplicados com `box.style.setProperty` no `div`; o `span` filho lê o valor sobrescrito (`expect(read(child, name)).toBe(value)`) e o `span` irmão lê o valor do tema (`expect(compact(read(sibling, `--chart-${String(i + 1)}`))).toBe(compact(tokens[token]))`, com `tokens` igual a `light` ou `dark`).
   Confira: `pnpm vitest run src/theme/tokens.test.ts` falha porque `CHART_TOKENS` e as chaves `chart*` ainda não existem.
2. `src/theme/theme.test.ts` (alterar): troque o import de `./tokens` por `import { CHART_TOKENS, dark, light, type ChartToken } from './tokens';` e acrescente, antes do `describe`, o auxiliar:

   ```ts
   const chartKeys: readonly string[] = CHART_TOKENS;

   function withoutChartPalette<T extends Record<ChartToken, string>>(tokens: T): Omit<T, ChartToken> {
     return Object.fromEntries(
       Object.entries(tokens).filter(([key]) => !chartKeys.includes(key)),
     ) as Omit<T, ChartToken>;
   }
   ```

   Testes novos, dentro do `describe('theme', ...)`:
   - `it('accepts a theme without the chart palette')` (RF-04, CT-04, FA-01): `const theme = defineTheme({ light: withoutChartPalette(light), dark: withoutChartPalette(dark) });`, `expect(theme.light).not.toHaveProperty('chart1');`, `expect(theme.dark).not.toHaveProperty('chart8');` e `expect(theme.light.primary).toBe(light.primary);`. Compila sem `@ts-expect-error`.
   - `it('ishtarSinkTheme carries the full chart palette')`: `expect(CHART_TOKENS.map((t) => ishtarSinkTheme.light[t])).toEqual(CHART_TOKENS.map((t) => light[t]));` e o mesmo para `dark`.
   - `it('rejects, at type level, a partial chart palette')` (CB-07, CT-04): `const partial = { ...withoutChartPalette(light), chart1: '#6D4CE2' };`, na linha seguinte `// @ts-expect-error a paleta de gráficos é inteira ou ausente` e, na linha logo abaixo, `defineTheme({ light: partial, dark });`.
   - `it('rejects, at type level, a theme without primary')` (CT-04): `const noPrimary: Omit<ThemeTokens, 'primary'> = light;`, `// @ts-expect-error o tema claro não tem primary` e `defineTheme({ light: noPrimary, dark });`.
   Confira: `pnpm vitest run src/theme/theme.test.ts` falha porque `CHART_TOKENS` ainda não existe.
3. `src/theme/tokens.ts` (alterar):
   - Em `light`, depois de `infoSoft: '#DAEEFB',`, uma linha em branco, o comentário `// Paleta categórica dos gráficos: a cor de cada série vem da posição dela (chart1 a chart8).` e `chart1: '#6D4CE2',`, `chart2: '#F47230',`, `chart3: '#0891B2',`, `chart4: '#F2A600',`, `chart5: '#EE7FAC',`, `chart6: '#008A17',`, `chart7: '#257DE0',`, `chart8: '#EC4647',`, antes da linha em branco que precede `shadowSm`.
   - Em `dark`, no mesmo lugar (depois de `infoSoft: '#0C2C42',`), uma linha em branco, o comentário `// Paleta de gráficos provisória: será revista quando o tema escuro for refeito (RN-06).` na linha imediatamente acima de `chart1`, e `chart1: '#9887EF',`, `chart2: '#E76624',`, `chart3: '#06A3C4',`, `chart4: '#D28E05',`, `chart5: '#E24D8B',`, `chart6: '#0AAC23',`, `chart7: '#338CED',`, `chart8: '#EB6263',`.
   - Depois do objeto `dark` e antes de `radii`:

     ```ts
     /** Chaves da paleta categórica dos gráficos, na ordem das posições de cor 1 a 8. */
     export const CHART_TOKENS = ['chart1', 'chart2', 'chart3', 'chart4', 'chart5', 'chart6', 'chart7', 'chart8'] as const;

     /** Uma chave da paleta de gráficos. */
     export type ChartToken = (typeof CHART_TOKENS)[number];
     ```

   Confira: `pnpm vitest run src/theme/tokens.test.ts` ainda falha só nos testes do CSS (`tokens.css mirrors ...`, `tokens.css declares --chart-1 ...` e `chart palette is overridable ...`).
4. `src/theme/tokens.css` (alterar): no bloco `:root,\n[data-theme='light']`, depois de `--info-soft: #daeefb;`, as linhas `--chart-1: #6d4ce2;`, `--chart-2: #f47230;`, `--chart-3: #0891b2;`, `--chart-4: #f2a600;`, `--chart-5: #ee7fac;`, `--chart-6: #008a17;`, `--chart-7: #257de0;`, `--chart-8: #ec4647;`. No bloco `[data-theme='dark']`, depois de `--info-soft: #0c2c42;`, as linhas `--chart-1: #9887ef;`, `--chart-2: #e76624;`, `--chart-3: #06a3c4;`, `--chart-4: #d28e05;`, `--chart-5: #e24d8b;`, `--chart-6: #0aac23;`, `--chart-7: #338ced;`, `--chart-8: #eb6263;`. Confira: `pnpm vitest run src/theme/tokens.test.ts` passa.
5. `src/theme/theme.ts` (alterar): importe `type ChartToken` de `./tokens` junto de `dark` e `light`, e troque o `ThemeTokens` por:

   ```ts
   /** Paleta de gráficos de um tema: as oito cores ou nenhuma ([project/theme-02]). */
   type ChartPaletteTokens = { [K in ChartToken]: string } | { [K in ChartToken]?: never };

   /**
    * Tokens de um tema: todas as chaves do tema claro do Ishtar Sink, com valor de cor ou sombra.
    * A paleta de gráficos (`chart1` a `chart8`) é inteira ou ausente; sem ela, valem as cores do
    * Ishtar Sink, que o `tokens.css` declara em `--chart-1` a `--chart-8`.
    */
   export type ThemeTokens = { [K in Exclude<keyof typeof light, ChartToken>]: string } &
     ChartPaletteTokens;
   ```

   Mantenha `Theme`, `ThemeName`, `defineTheme` e `ishtarSinkTheme` como estão (o Prettier pode reformatar a quebra do tipo; aceite o que ele gravar). Confira: `pnpm vitest run src/theme/theme.test.ts` passa.
6. `src/theme/contrast.ts` (alterar): acrescente `import type { ChartToken } from './tokens';`, declare logo abaixo de `HEX_COLOR` o tipo `/** Tokens que entram nas checagens de contraste: a paleta de gráficos fica fora, porque pode faltar. */ type ContrastToken = Exclude<keyof ThemeTokens, ChartToken>;` e troque `keyof ThemeTokens` por `ContrastToken` nos campos `foreground` e `background` de `ContrastRequirement` e nos parâmetros de `req`. Nada mais muda em `checkThemeContrast`. Confira: `pnpm exec tsc --noEmit --pretty false` termina sem erro (inclusive sem `Unused '@ts-expect-error' directive` em `theme.test.ts`) e `pnpm vitest run src/theme/contrast.test.ts` passa.
7. `vostok/rules/project/theme.md` (alterar): troque as duas linhas por, exatamente:

   ```markdown
   [project/theme-02]: A API de tema exige o conjunto completo de tokens nos dois temas; o tipo recusa um tema incompleto. Exceção: a paleta de gráficos (`chart1` a `chart8`) é inteira ou ausente; sem ela, valem as cores do Ishtar Sink, e uma paleta parcial é recusada pelo tipo.
   [project/theme-04]: A camada de marca (`primary`, `primaryHover`, `primaryBright`, `primarySoft`, `primaryOn` e o gradiente `brand`) e a paleta de gráficos (`--chart-1` a `--chart-8`) podem ser sobrescritas em tempo de execução por variáveis CSS, sem rebuild; o padrão vem do `tokens.css`.
   ```

   Confira: `grep -c -- '--chart-1' vostok/rules/project/theme.md` imprime `1` e `grep -c 'Exceção: a paleta de gráficos' vostok/rules/project/theme.md` imprime `1`.
8. Rode `pnpm exec prettier --write src/theme` e depois a Verificação inteira. Confira: todos os comandos terminam com código 0 e `src/theme/tokens.ts` fica com até 200 linhas.
