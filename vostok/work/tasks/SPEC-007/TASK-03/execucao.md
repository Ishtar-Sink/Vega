### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-07, RF-08, RF-19, RF-20, RF-21, RN-01, RN-02, RN-05, RNF-03, RNF-06, RNF-08, CT-08, CT-18, CT-19, CB-02, CB-04, CB-08, CB-09, "Contratos e interfaces": `ChartSeries` e `ChartLabels`, decisão 6)
- `vostok/work/tasks/SPEC-007/TASK-03/tecnico.md` (decisões e assinaturas: os gráficos das tarefas 05 a 12 usam exatamente os nomes e as assinaturas dos passos abaixo)
- `src/app-shell/bottom-nav.tsx` (função `isDevelopment` e o `console.warn` fora de produção num `useEffect`)
- `src/countdown/countdown.test.tsx` (padrão de `vi.spyOn(console, 'warn')`, `vi.stubEnv('NODE_ENV', 'production')` e `vi.unstubAllEnvs()`)
- `src/progress-bar/progress-bar.test.tsx` (testes `animates the indeterminate fill with motion tokens` e `stops the indeterminate animation with reduced motion`: leitura do CSS com `readFileSync(join(import.meta.dirname, ...))`)
- `src/date-field/date-field.test.tsx` (`userEvent.setup()`, `user.tab()` e `user.keyboard('{ArrowRight}')`)
- `src/button/button.module.css` (anel de foco: `outline: calc(var(--space) / 2) solid var(--primary)` e `outline-offset`)
- `src/theme/tokens.css` (`--border`, `--border-strong`, `--text-muted`, `--font-body`, `--font-size-xs`, `--space`, `--primary`, `--motion-fast`, `--motion-ease-standard` e `--chart-1` a `--chart-8`, da TASK-01)
- `src/test/setup.ts` e `vite.config.ts` (o Vitest usa CSS Modules com `classNameStrategy: 'non-scoped'`: a classe `axisText` aparece com esse nome no DOM; o `dts` exclui `src/test`)
- `eslint.config.js` (`strictTypeChecked`: número em template string só com `String(n)`; sem `!` de não nulo)

### Mudar

- `src/chart-core/chart-core.types.ts` (criar): `ChartSeries`, `ColorSlot`, `ChartLabels`, `ResolvedSeries`, `ResolvedPalette`, `TimeBucket` e os tipos internos de pontos, escalas, teclado e eixo (RF-07, RF-21).
- `src/chart-core/chart-core.constants.ts` (criar): `DEFAULT_CHART_LABELS` em pt-br, `MAX_COLOR_SLOTS`, `OTHERS_KEY`, `OTHERS_COLOR`, `CHART_HEIGHT`, `CHART_MARGIN`, `AXIS_LABEL_GAP` e `DEFAULT_LOCALE` (RF-08, RF-21, RN-02).
- `src/chart-core/chart-core.constants.test.ts` (criar): textos padrão e constantes de cor (RF-21, RN-02).
- `src/chart-core/series.utils.ts` (criar): `seriesColor`, `resolveSeries`, `othersValue` e `isDevelopment` (RF-07, RF-08, RN-01, RN-02, CB-08).
- `src/chart-core/series.utils.test.ts` (criar): cor pela posição, posição fixa, repetida com aviso, "Outros" com 10 séries e esconder sem mudar cor (RF-07, RF-08, CT-08, CB-08, RN-01).
- `src/chart-core/scale.utils.ts` (criar): `niceDomain`, `linearScale`, `bandScale` e `stackValues` (RN-05, CB-02).
- `src/chart-core/scale.utils.test.ts` (criar): domínios, marcas do eixo, faixas e empilhamento com negativos (CB-02).
- `src/chart-core/time.utils.ts` (criar): `timeBuckets`, `bucketStart` e `formatBucket` em hora local (CB-09).
- `src/chart-core/time.utils.test.ts` (criar): grade regular com hora faltando e virada de dia, com fuso fixo (CB-09).
- `src/chart-core/path.utils.ts` (criar): `linePath`, `areaPath` e `arcPath` (CB-09).
- `src/chart-core/path.utils.test.ts` (criar): quebra no `null`, área fechada e arcos da rosca (CB-09).
- `src/chart-core/format.utils.ts` (criar): `defaultFormatValue` e `markLabel` (RF-19, RF-21).
- `src/chart-core/format.utils.test.ts` (criar): formatação no `locale` e nome acessível da marca (RF-19, RF-21).
- `src/chart-core/keyboard.utils.ts` (criar): `nextPosition` e `clampPosition`, funções puras do teclado (RF-19).
- `src/chart-core/keyboard.utils.test.ts` (criar): setas, Home, End e limites (RF-19).
- `src/chart-core/use-chart-width.ts` (criar): `useChartWidth` com `ResizeObserver` (RF-20, CB-04).
- `src/chart-core/use-chart-width.test.tsx` (criar): largura medida, mudança de largura e largura zero (RF-20, CT-19, CB-04).
- `src/chart-core/use-chart-keyboard.ts` (criar): `useChartKeyboard` com tabindex itinerante (RF-19).
- `src/chart-core/use-chart-keyboard.test.tsx` (criar): uma parada de Tab e navegação com `user-event` num componente de teste (RF-19).
- `src/chart-core/chart-frame-context.ts` (criar): `ChartFrameContext` e `useChartFrameWarning` (RF-18).
- `src/chart-core/chart-frame-context.test.tsx` (criar): aviso fora do contexto e silêncio dentro dele e em produção (RF-18).
- `src/chart-core/chart-axis.tsx` (criar): componente interno `ChartAxis`, com grade e rótulos (RNF-08, RN-05).
- `src/chart-core/chart-axis.test.tsx` (criar): rótulos e linhas por marca, `aria-hidden` e classe de texto (RNF-08).
- `src/chart-core/chart-core.module.css` (criar): `axisText`, `gridLine`, `mark`, `dimmed` e o bloco de movimento reduzido, só com tokens (RNF-06, RNF-08).
- `src/chart-core/chart-core.styles.test.ts` (criar): movimento só com `--motion-*`, bloco `prefers-reduced-motion`, foco e texto com token de texto (RNF-06, RNF-08).
- `src/test/chart.ts` (criar): `mockResizeObserver` e `restoreResizeObserver`, helper dos testes de gráfico (CT-19).

### Passos

Regras de todos os passos: textos de `it(...)` em inglês; JSDoc e mensagens em pt-br; em template string, número só com `String(n)`; nada de `!` de não nulo; nenhum arquivo de `src/chart-core` é importado por `src/index.ts`. Os nomes e as assinaturas exportadas abaixo são o contrato usado pelas tarefas 05 a 12: não os mude; funções auxiliares internas (não exportadas) são livres.

1. `src/test/chart.ts` (criar): helper de teste, fora do pacote (o `dts` exclui `src/test`). Conteúdo:
   - `import { act } from '@testing-library/react';`
   - Comentário: o jsdom não implementa o `ResizeObserver`; os testes de gráfico instalam este, com a largura controlada.
   - `const original: typeof ResizeObserver | undefined = 'ResizeObserver' in globalThis ? globalThis.ResizeObserver : undefined;`
   - `function entry(target: Element, width: number): ResizeObserverEntry` devolve `{ target, contentRect: { x: 0, y: 0, top: 0, left: 0, width, height: 0, right: width, bottom: 0 } } as unknown as ResizeObserverEntry`.
   - `export function mockResizeObserver(width = 480): { resize: (width: number) => void }`: guarda `let current = width` e um `Set` de observadores; declara `class FakeResizeObserver implements ResizeObserver` com `targets: Set<Element>`, o `callback` no construtor (que se registra no `Set`), `observe(target)` que guarda o alvo e chama o `callback` na hora com `[entry(target, current)]` (o navegador também informa a largura logo depois de observar), `unobserve(target)`, `disconnect()` (limpa os alvos e sai do `Set`) e `notify()` (chama o `callback` com uma entrada por alvo, se houver alvo); instala com `globalThis.ResizeObserver = FakeResizeObserver`; devolve `{ resize(next) { current = next; act(() => { for (const observer of observers) observer.notify(); }); } }`.
   - `export function restoreResizeObserver(): void`: com `original`, `globalThis.ResizeObserver = original`; senão `Reflect.deleteProperty(globalThis, 'ResizeObserver')`.
   - JSDoc em pt-br nas duas funções exportadas. Confira: `pnpm exec eslint src/test/chart.ts --max-warnings 0` e `pnpm exec prettier --check src/test/chart.ts` passam (esse conteúdo foi conferido no ESLint do projeto no planejamento).
2. `src/chart-core/chart-core.constants.test.ts` (criar), testes:
   - `it('has the default labels in Portuguese')` (RF-21): `DEFAULT_CHART_LABELS` é igual a `{ showTable: 'Ver tabela', showChart: 'Ver gráfico', others: 'Outros', empty: 'Sem dados para mostrar', legend: 'Legenda', increase: 'Alta', decrease: 'Queda', noChange: 'Estável' }`.
   - `it('caps the palette at eight colors with a neutral Others')` (RN-02): `MAX_COLOR_SLOTS` é `8`, `OTHERS_KEY` é `'__others__'` e `OTHERS_COLOR` é `'var(--border-strong)'`.
3. `src/chart-core/series.utils.test.ts` (criar). `const series = (n: number) => Array.from({ length: n }, (_, i) => ({ key: 's' + String(i + 1), name: 'Série ' + String(i + 1) }));` Testes:
   - `it('maps a slot to its chart variable')`: `seriesColor(3)` é `'var(--chart-3)'`.
   - `it('colors series by their position in the list')` (RF-07): `resolveSeries(series(3)).all` tem `color` `var(--chart-1)`, `var(--chart-2)`, `var(--chart-3)`, `slot` `1`, `2`, `3` e `keys` `['s1']`, `['s2']`, `['s3']`.
   - `it('honors a fixed color slot')` (RF-07): `[{ key: 'a', name: 'A' }, { key: 'b', name: 'B', colorSlot: 1 }, { key: 'c', name: 'C' }]` dá `b` na posição 1, `a` na 2 e `c` na 3.
   - `it('warns and gives a repeated slot the next free one')` (CB-08): `const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)`; `[{ key: 'a', name: 'Alfa', colorSlot: 2 }, { key: 'b', name: 'Beta', colorSlot: 2 }, { key: 'c', name: 'Gama' }]` dá `a` na 2, `b` na 1 e `c` na 3; `warn` é chamado uma vez com `'ChartSeries: a posição de cor 2 já é da série Alfa; a série Beta recebe a próxima livre.'`; `warn.mockRestore()`.
   - `it('does not warn in production')` (CB-08): `vi.stubEnv('NODE_ENV', 'production')`, o mesmo caso, `warn` não é chamado e `b` continua na 1; `vi.unstubAllEnvs()`.
   - `it('groups series from the ninth on into Others')` (RF-08, RN-02, CT-08): com `series(10)`, `all` tem 9 itens; os 8 primeiros com `var(--chart-1)` a `var(--chart-8)`; o 9º é igual a `{ key: '__others__', name: 'Outros', color: 'var(--border-strong)', slot: null, keys: ['s9', 's10'] }`; `overflow` é `['s9', 's10']`; nenhum `color` contém `--chart-9`.
   - `it('names Others with the given label')` (RF-21): `resolveSeries(series(9), [], 'Other').all[8]?.name` é `'Other'`.
   - `it('sends the ninth series to Others even with a fixed slot')`: com `series(10)` e a 9ª com `colorSlot: 3`, a 3ª série continua com `var(--chart-3)` e `overflow` é `['s9', 's10']`.
   - `it('keeps the colors when a series is hidden')` (RN-01): `resolveSeries(series(3), ['s1'])`: `visible` tem `s2` com `var(--chart-2)` e `s3` com `var(--chart-3)`; `all` continua com as três cores.
   - `it('hides Others only when all its series are hidden')`: com `series(10)`, `hiddenKeys` `['s9']` deixa 9 itens em `visible`; `['s9', 's10']` deixa 8.
   - `it('sums the overflow values per datum')` (RF-08): `const value = (d: Record<string, number>, key: string) => d[key] ?? 0`; `othersValue(value, ['s9', 's10'])({ s1: 5, s9: 3, s10: 4 })` é `7`; `othersValue(value, [])({ s1: 5 })` é `0`.
4. `src/chart-core/scale.utils.test.ts` (criar), testes:
   - `it('rounds the domain to nice numbers and includes zero')`: `niceDomain(0, 87)` é `[0, 100]`; `niceDomain(3, 7)` é `[0, 8]`; `niceDomain(0, 12)` é `[0, 12.5]`; `niceDomain(0, 0.9)` é `[0, 1]`.
   - `it('extends the domain below zero for negative values')` (CB-02): `niceDomain(-12, 30)` é `[-20, 30]`; `niceDomain(-5, -1)` é `[-5, 0]`.
   - `it('falls back to zero to one without data')`: `niceDomain(0, 0)` e `niceDomain(Infinity, -Infinity)` são `[0, 1]`.
   - `it('maps values linearly')`: `linearScale([0, 100], [200, 0])`: `map(25)` é `150`, `map(0)` é `200`, `map(100)` é `0`; `linearScale([-20, 30], [0, 100]).map(0)` é `40`; `linearScale([5, 5], [0, 100]).map(5)` é `0`.
   - `it('makes nice ticks')`: `linearScale([0, 100], [200, 0]).ticks()` é `[0, 20, 40, 60, 80, 100]`; `.ticks(2)` é `[0, 50, 100]`; `linearScale([-20, 30], [0, 100]).ticks()` é `[-20, -10, 0, 10, 20, 30]`; `linearScale([0, 1], [0, 1]).ticks()` é `[0, 0.2, 0.4, 0.6, 0.8, 1]` (sem erro de ponto flutuante); `linearScale([0, 12.5], [0, 1]).ticks()` é `[0, 2.5, 5, 7.5, 10, 12.5]`.
   - `it('splits a range into bands')`: `bandScale(['a', 'b', 'c', 'd'], [0, 400])` tem `bandwidth` `80`, `map('a')` `10`, `map('b')` `110` e `map('d')` `310`; com `padding` `0`, `bandwidth` `100` e `map('b')` `100`; `map('x')` é `NaN`; `bandScale([], [0, 400]).bandwidth` é `0`.
   - `it('stacks positives up and negatives down')` (CB-02): `stackValues([[3, -2, 4], [-1, -1, 2]])` é `[[[0, 3], [0, -2], [3, 7]], [[0, -1], [-1, -2], [0, 2]]]`; `stackValues([[0, 5]])` é `[[[0, 0], [0, 5]]]`.
5. `src/chart-core/time.utils.test.ts` (criar): `const tz = process.env.TZ; beforeAll(() => { process.env.TZ = 'America/Sao_Paulo'; }); afterAll(() => { process.env.TZ = tz; });` (o Vitest roda cada arquivo em processo próprio, e o Node aplica a troca do `TZ` na hora; conferido no planejamento). Testes:
   - `it('keeps a regular hourly grid when an hour is missing')` (CB-09): `timeBuckets([new Date(2026, 11, 5, 8, 15), new Date(2026, 11, 5, 10, 40), new Date(2026, 11, 5, 8, 50)], 'hour').map((d) => formatBucket(d, 'hour'))` é `['08:00', '09:00', '10:00']`.
   - `it('walks days across the year')` (CB-09): `timeBuckets([new Date(2026, 11, 30, 14), new Date(2027, 0, 2, 3)], 'day').map((d) => formatBucket(d, 'day'))` é `['30/12', '31/12', '01/01', '02/01']`.
   - `it('returns no bucket without dates')`: `timeBuckets([], 'hour')` é `[]`.
   - `it('starts buckets at the local hour')`: `bucketStart(new Date('2026-12-05T11:47:00Z'), 'hour')` é `Date.parse('2026-12-05T11:00:00Z')`.
   - `it('buckets by local day, not UTC')`: `bucketStart(new Date('2026-12-05T02:30:00Z'), 'day')` é `Date.parse('2026-12-04T03:00:00Z')` (23h30 do dia 4 em São Paulo).
   - `it('formats with the locale')` (RF-21): `formatBucket(new Date(2026, 11, 5, 8), 'day', 'en-US')` é `'12/05'`.
6. `src/chart-core/path.utils.test.ts` (criar), testes:
   - `it('draws a line through the points')`: `linePath([{ x: 0, y: 10 }, { x: 10, y: 20 }])` é `'M0,10L10,20'`; `linePath([])` é `''`.
   - `it('breaks the line at a missing point')` (CB-09): `linePath([{ x: 0, y: 10 }, { x: 10, y: 20 }, null, { x: 30, y: 5 }, { x: 40, y: 15 }])` é `'M0,10L10,20M30,5L40,15'`.
   - `it('rounds coordinates to two decimals')`: `linePath([null, { x: 1.234, y: 5.678 }])` é `'M1.23,5.68'`.
   - `it('closes the area down to its base')`: `areaPath([{ x: 0, y: 10 }, { x: 10, y: 20 }], [{ x: 0, y: 50 }, { x: 10, y: 50 }])` é `'M0,10L10,20L10,50L0,50Z'`.
   - `it('splits the area at a missing point')` (CB-09): topo `[{0,10}, {10,20}, null, {30,5}, {40,15}]` e base com `y: 50` nos mesmos `x` e `null` no índice 2 dão `'M0,10L10,20L10,50L0,50ZM30,5L40,15L40,50L30,50Z'`.
   - `it('draws a donut slice clockwise from the top')`: `arcPath(50, 50, 30, 40, 0, Math.PI / 2)` é `'M50,10A40,40,0,0,1,90,50L80,50A30,30,0,0,0,50,20Z'`; `arcPath(50, 50, 30, 40, 0, 1.5 * Math.PI)` é `'M50,10A40,40,0,1,1,10,50L20,50A30,30,0,1,0,50,20Z'`.
   - `it('draws a full ring in two halves')`: `arcPath(50, 50, 30, 40, 0, 2 * Math.PI)` tem duas ocorrências de `A40,40`, duas de `A30,30` e não contém `NaN`.
7. `src/chart-core/format.utils.test.ts` (criar), testes:
   - `it('formats numbers in pt-BR by default')` (RF-21): `defaultFormatValue()(1234.5)` é `'1.234,5'`; `defaultFormatValue('en-US')(1234.5)` é `'1,234.5'`.
   - `it('names a mark with series, category and value')` (RF-19): `markLabel('Retrabalho', '08:00', '12')` é `'Retrabalho, 08:00: 12'`.
8. `src/chart-core/keyboard.utils.test.ts` (criar), com grade de 3 linhas × 4 colunas:
   - `it('moves across columns and rows')`: de `{ row: 0, column: 0 }`, `ArrowRight` dá `{ row: 0, column: 1 }`, `ArrowDown` dá `{ row: 1, column: 0 }`; de `{ row: 1, column: 1 }`, `ArrowLeft` dá `{ row: 1, column: 0 }` e `ArrowUp` dá `{ row: 0, column: 1 }`.
   - `it('jumps to the first and last column')`: de `{ row: 2, column: 1 }`, `End` dá `{ row: 2, column: 3 }` e `Home` dá `{ row: 2, column: 0 }`.
   - `it('stops at the edges without wrapping')`: de `{ row: 0, column: 0 }`, `ArrowLeft` e `ArrowUp` devolvem `{ row: 0, column: 0 }`; de `{ row: 2, column: 3 }`, `ArrowRight` e `ArrowDown` devolvem `{ row: 2, column: 3 }`.
   - `it('ignores other keys')`: `Enter`, `a` e `Tab` devolvem `null`.
   - `it('clamps a position to a smaller grid')`: `clampPosition({ row: 2, column: 3 }, 2, 2)` é `{ row: 1, column: 1 }`; `clampPosition({ row: 1, column: 1 }, 0, 0)` é `{ row: 0, column: 0 }`.
9. `src/chart-core/use-chart-width.test.tsx` (criar): `beforeEach` nada; cada teste chama `mockResizeObserver` de `../test/chart`; `afterEach(() => { restoreResizeObserver(); })`. Componente de teste `function Probe() { const { ref, width } = useChartWidth<HTMLDivElement>(); return <div ref={ref} data-testid="box">{width > 0 ? <svg data-testid="chart" width={width} /> : null}</div>; }`. Testes:
   - `it('measures the container width')` (RF-20): `mockResizeObserver(480)`; o `svg` tem `width="480"`.
   - `it('redraws when the width changes')` (RF-20, CT-19): `const observer = mockResizeObserver(480)`; render; `observer.resize(320)`; o `svg` tem `width="320"`.
   - `it('rounds the width down')`: `observer.resize(320.7)` dá `width="320"`.
   - `it('draws nothing while the width is zero')` (CB-04): `mockResizeObserver(0)`; `queryByTestId('chart')` é `null`, sem erro; `observer.resize(200)` faz o `svg` aparecer com `width="200"`.
   - `it('stops observing on unmount')`: `const disconnect = vi.spyOn(globalThis.ResizeObserver.prototype, 'disconnect')`; `unmount()`; `disconnect` foi chamado.
10. `src/chart-core/use-chart-keyboard.test.tsx` (criar): componente de teste `Grid({ rows = 3, columns = 4 })` com `<button type="button">Antes</button>`, um `<svg role="group" aria-label="Grade">` com um `<rect>` por célula (`role="img"`, `aria-label={'Série ' + String(r + 1) + ', Categoria ' + String(c + 1)}`, `tabIndex={tabIndexOf(r, c)}`, `data-row={r}`, `data-column={c}`, `onKeyDown={onKeyDown}`) e `<button type="button">Depois</button>`. `const user = userEvent.setup()` em cada teste. Testes (RF-19):
    - `it('has a single tab stop')`: só um `rect` tem `tabindex="0"`; `user.tab()` foca `Antes`, o segundo `user.tab()` foca `Série 1, Categoria 1` e o terceiro foca `Depois`.
    - `it('moves between categories with left and right')`: com o foco na 1ª marca, `{ArrowRight}` foca `Série 1, Categoria 2` e `{ArrowLeft}` volta a `Série 1, Categoria 1`.
    - `it('moves between series with up and down')`: `{ArrowDown}` foca `Série 2, Categoria 1` e `{ArrowUp}` volta.
    - `it('jumps with Home and End')`: `{ArrowDown}{End}` foca `Série 2, Categoria 4`; `{Home}` foca `Série 2, Categoria 1`.
    - `it('stops at the edges without wrapping')`: `{ArrowLeft}{ArrowUp}` mantém `Série 1, Categoria 1`; `{End}{ArrowRight}` mantém `Série 1, Categoria 4`; `{ArrowDown}{ArrowDown}{ArrowDown}` para em `Série 3, Categoria 4`.
    - `it('returns to the last active mark on the next Tab')`: `{ArrowRight}`, `user.tab()` foca `Depois`, `user.tab({ shift: true })` volta a `Série 1, Categoria 2`.
    - `it('prevents scrolling only on handled keys')`: `fireEvent.keyDown(marca, { key: 'ArrowRight' })` devolve `false` (padrão impedido) e `fireEvent.keyDown(marca, { key: 'a' })` devolve `true`.
    - `it('works with a single row')`: `Grid rows={1} columns={3}`; `{ArrowDown}` mantém `Série 1, Categoria 1` e `{ArrowRight}` foca `Série 1, Categoria 2`.
    - `it('keeps the tab stop inside a smaller grid')`: `{End}`, depois `rerender(<Grid columns={2} />)`: o `rect` `Série 1, Categoria 2` tem `tabindex="0"` e é o único.
11. `src/chart-core/chart-frame-context.test.tsx` (criar): `function Probe({ count }: { count: number }) { useChartFrameWarning('BarChart', count); return null; }`; `warn` com `vi.spyOn(console, 'warn').mockImplementation(() => undefined)` em cada teste e `mockRestore` no fim. Testes (RF-18):
    - `it('warns outside a ChartFrame with two or more series')`: `render(<Probe count={2} />)`; `warn` chamado com `'BarChart: com duas ou mais séries, use o gráfico dentro de um ChartFrame, que mostra a legenda e a tabela.'`.
    - `it('does not warn with a single series')`: `count={1}`, `warn` não chamado.
    - `it('does not warn inside a ChartFrame')`: `<ChartFrameContext value={{ inFrame: true }}><Probe count={3} /></ChartFrameContext>`, `warn` não chamado.
    - `it('does not warn in production')`: `vi.stubEnv('NODE_ENV', 'production')`, `count={2}`, `warn` não chamado; `vi.unstubAllEnvs()`.
12. `src/chart-core/chart-axis.test.tsx` (criar): renderiza dentro de `<svg>`; `const css = readFileSync(join(import.meta.dirname, 'chart-core.module.css'), 'utf8')`. Testes:
    - `it('draws a label and a grid line per tick on the left axis')`: `orientation="left"`, `length={400}`, `ticks={[{ value: '0', position: 200 }, { value: '50', position: 100 }, { value: '100', position: 0 }]}`: 3 `text` com `0`, `50`, `100`; 3 `line` com `x1="0"` e `x2="400"`; a 1ª `line` com `y1="200"` e `y2="200"`; o 1º `text` com `y="200"`, `x="-8"` e `text-anchor="end"`.
    - `it('places bottom labels below the plot')`: `orientation="bottom"`, `length={200}`, `ticks={[{ value: 'Seg', position: 40 }]}`: `text` com `x="40"` e `y="208"`; `line` com `x1="40"`, `x2="40"`, `y1="0"` e `y2="200"`.
    - `it('hides the axis from assistive technology')`: o `g` raiz tem `aria-hidden="true"`.
    - `it('uses text tokens for labels, never series colors')` (RNF-08): todo `text` tem a classe `axisText` e nenhum `style` com `--chart-`; o bloco `.axisText` do CSS contém `fill: var(--text-muted)`, `font-family: var(--font-body)` e `font-size: var(--font-size-xs)` e não contém `--chart-`.
    - `it('draws grid lines with the border token')`: toda `line` tem a classe `gridLine`; o bloco `.gridLine` contém `stroke: var(--border)`.
13. `src/chart-core/chart-core.styles.test.ts` (criar): lê `chart-core.module.css` como no passo 12. Testes:
    - `it('fades marks only with motion tokens')` (RNF-06): o bloco `.mark` casa com `/transition:\s*opacity var\(--motion-fast\) var\(--motion-ease-standard\)/`; toda declaração `transition:` e `animation:` do arquivo (fora de `none`) contém `var(--motion-`.
    - `it('turns transitions off with reduced motion')` (RNF-06): o CSS casa com `/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.mark\s*\{[^}]*transition:\s*none/`.
    - `it('shows a focus ring on the focused mark')`: o bloco `.mark:focus-visible` contém `outline: calc(var(--space) / 2) solid var(--primary)`.
    - `it('dims a mark without changing its color')` (RN-01): o bloco `.dimmed` contém `opacity:` e não contém `fill`.
    - `it('declares no literal color')`: o CSS não casa com `/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/`.
    Confira: `pnpm vitest run src/chart-core` falha porque os módulos de produção ainda não existem.
14. `src/chart-core/chart-core.types.ts` (criar), com JSDoc em pt-br nos campos públicos:
    - `export type ColorSlot = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;`
    - `export interface ChartSeries<K extends string = string> { key: K; name: string; colorSlot?: ColorSlot; }` (JSDoc: `key` identifica a série nos dados; `name` aparece na legenda, na dica e na tabela; `colorSlot` fixa a posição de cor, de 1 a 8, senão vale a posição na lista).
    - `export interface ChartLabels { showTable: string; showChart: string; others: string; empty: string; legend: string; increase: string; decrease: string; noChange: string; }`
    - `export type OthersKey = '__others__';`
    - `export interface ResolvedSeries<K extends string = string> { key: K | OthersKey; name: string; color: string; slot: ColorSlot | null; keys: readonly K[]; }` (`keys`: as chaves que a série representa, `[key]` ou, em "Outros", todas as excedentes).
    - `export interface ResolvedPalette<K extends string = string> { all: readonly ResolvedSeries<K>[]; visible: readonly ResolvedSeries<K>[]; overflow: readonly K[]; }`
    - `export type TimeBucket = 'hour' | 'day';`
    - Internos: `export interface ChartPoint { x: number; y: number }`, `export interface LinearScale { map: (value: number) => number; ticks: (count?: number) => number[] }`, `export interface BandScale { map: (key: string) => number; bandwidth: number }`, `export interface ChartPosition { row: number; column: number }`, `export interface ChartKeyboardOptions { rows: number; columns: number }`, `export interface ChartKeyboard { active: ChartPosition; setActive: (position: ChartPosition) => void; onKeyDown: (event: KeyboardEvent<Element>) => void; tabIndexOf: (row: number, column: number) => 0 | -1; isActive: (row: number, column: number) => boolean }` (com `import type { KeyboardEvent } from 'react'`), `export interface ChartTick { value: string; position: number }`, `export interface ChartAxisProps { orientation: 'bottom' | 'left'; ticks: readonly ChartTick[]; length: number }` e `export interface ChartFrameContextValue { inFrame: true }`.
15. `src/chart-core/chart-core.constants.ts` (criar): `DEFAULT_CHART_LABELS: ChartLabels` com os textos do passo 2; `export const MAX_COLOR_SLOTS = 8;`; `export const OTHERS_KEY: OthersKey = '__others__';`; `export const OTHERS_COLOR = 'var(--border-strong)';`; `export const CHART_HEIGHT = 240;`; `export const CHART_MARGIN = { top: 8, right: 8, bottom: 28, left: 44 } as const;`; `export const AXIS_LABEL_GAP = 8;` (distância do rótulo ao eixo, em unidades do SVG); `export const DEFAULT_LOCALE = 'pt-BR';`. Comentário: as medidas são coordenadas do SVG, não estilo, por isso ficam aqui e não em tokens.
16. `src/chart-core/series.utils.ts` (criar):
    - `export function isDevelopment(): boolean` igual a `src/app-shell/bottom-nav.tsx`, com o mesmo comentário.
    - `export function seriesColor(slot: ColorSlot): string` devolve `` `var(--chart-${String(slot)})` ``.
    - `const SLOTS: readonly ColorSlot[] = [1, 2, 3, 4, 5, 6, 7, 8];`
    - Função interna `assignSlots(series)`: percorre a lista na ordem; a série com `colorSlot` livre fica com ele (guarde o dono num `Map<ColorSlot, string>` com o `name`); com `colorSlot` já tomado, se `isDevelopment()`, `console.warn('ChartSeries: a posição de cor ' + String(slot) + ' já é da série ' + dono + '; a série ' + name + ' recebe a próxima livre.')` e a série cai no passo seguinte; depois, as séries sem posição recebem, na ordem da lista, a menor posição de `SLOTS` ainda livre (com no máximo 8 séries sempre há uma; escreva `free.shift() ?? MAX_COLOR_SLOTS` para o tipo).
    - `export function resolveSeries<K extends string>(series: readonly ChartSeries<K>[], hiddenKeys: readonly K[] = [], othersName: string = DEFAULT_CHART_LABELS.others): ResolvedPalette<K>`: `colored = series.slice(0, MAX_COLOR_SLOTS)`; `overflow = series.slice(MAX_COLOR_SLOTS).map((s) => s.key)`; `all` com `{ key, name, color: seriesColor(slot), slot, keys: [key] }` para cada colorida e, com `overflow` não vazio, `{ key: OTHERS_KEY, name: othersName, color: OTHERS_COLOR, slot: null, keys: overflow }` no fim; `visible = all.filter((item) => !item.keys.every((key) => hidden.has(key)))` com `hidden = new Set(hiddenKeys)`. JSDoc: a cor segue a série, e esconder não muda a cor das demais (RN-01); da 9ª em diante, "Outros" (RN-02).
    - `export function othersValue<D, K extends string>(value: (d: D, key: K) => number, overflow: readonly K[]): (d: D) => number` devolve `(d) => overflow.reduce((sum, key) => sum + value(d, key), 0)`.
17. `src/chart-core/scale.utils.ts` (criar):
    - Interna `round12(n) = Number(n.toPrecision(12))` (tira o erro de ponto flutuante de `0.1 * 3`).
    - Interna `niceStep(raw)`: `exp = Math.floor(Math.log10(raw))`, `f = round12(raw / 10 ** exp)`, passo `1`, `2`, `2.5`, `5` ou `10` (o menor que é ≥ `f`), devolve `round12(passo * 10 ** exp)`. Sem ternário aninhado: use um laço sobre `[1, 2, 2.5, 5, 10]`.
    - `export function niceDomain(min: number, max: number, count = 5): [number, number]`: com `min` ou `max` não finito, `[0, 1]`; `lo = Math.min(0, min)`, `hi = Math.max(0, max)`; com `lo === hi`, `[0, 1]`; `step = niceStep((hi - lo) / count)`; devolve `[round12(Math.floor(lo / step) * step), round12(Math.ceil(hi / step) * step)]`. Comentário: incluir o zero mantém um só eixo com a base no zero (RN-05).
    - `export function linearScale(domain: readonly [number, number], range: readonly [number, number]): LinearScale`: `map(v)` = `r0 + ((v - d0) / (d1 - d0)) * (r1 - r0)`, e `r0` quando `d0 === d1`; `ticks(count = 5)`: com `d0 === d1`, `[d0]`; senão `step = niceStep((d1 - d0) / count)` e os valores `round12(i * step)` de `i = Math.ceil(round12(d0 / step))` enquanto `≤ d1`.
    - `export function bandScale(keys: readonly string[], range: readonly [number, number], padding = 0.2): BandScale`: `step = keys.length === 0 ? 0 : (r1 - r0) / keys.length`; `bandwidth = step * (1 - padding)`; `map(key)`: `NaN` se a chave não está em `keys`, senão `r0 + i * step + (step * padding) / 2`.
    - `export function stackValues(rows: readonly (readonly number[])[]): [number, number][][]`: por linha, `pos = 0` e `neg = 0`; valor `≥ 0` vira `[pos, pos + v]` e soma em `pos`; negativo vira `[neg, neg + v]` e soma em `neg` (CB-02).
18. `src/chart-core/time.utils.ts` (criar), tudo em hora local (o fuso de quem vê o gráfico):
    - `export function bucketStart(date: Date, bucket: TimeBucket): number`: copia a data; `hour` zera minutos, segundos e milissegundos com `setMinutes(0, 0, 0)`; `day` usa `setHours(0, 0, 0, 0)`; devolve `getTime()`.
    - `export function timeBuckets(dates: readonly Date[], bucket: TimeBucket): Date[]`: vazio devolve `[]`; início e fim = `bucketStart` do menor e do maior `getTime()`; a partir do início, avança com `setHours(getHours() + 1)` (hora) ou `setDate(getDate() + 1)` (dia) até passar do fim, guardando uma cópia de cada passo; nunca pula um intervalo sem dado (CB-09).
    - `export function formatBucket(date: Date, bucket: TimeBucket, locale: string = DEFAULT_LOCALE): string`: `new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' })` na hora e `{ day: '2-digit', month: '2-digit' }` no dia.
19. `src/chart-core/path.utils.ts` (criar):
    - Interna `num(n) = String(Math.round(n * 100) / 100)` (duas casas, `-0` vira `0`).
    - `export function linePath(points: readonly (ChartPoint | null)[]): string`: percorre os pontos; `null` levanta a caneta; o primeiro ponto depois de levantar usa `M`, os seguintes `L`; formato `M0,10L10,20`, sem espaços (CB-09).
    - `export function areaPath(top: readonly (ChartPoint | null)[], base: readonly (ChartPoint | null)[]): string`: divide em trechos onde `top[i]` e `base[i]` existem; cada trecho é `M` + topo em ordem com `L` + base em ordem inversa com `L` + `Z`.
    - `export function arcPath(cx: number, cy: number, inner: number, outer: number, start: number, end: number): string`: ângulos em radianos, `0` às 12 horas, sentido horário; ponto = `(cx + r * Math.sin(a), cy - r * Math.cos(a))`; `large = end - start > Math.PI ? 1 : 0`; formato `M{externo início}A{outer},{outer},0,{large},1,{externo fim}L{interno fim}A{inner},{inner},0,{large},0,{interno início}Z`. Com `end - start >= 2 * Math.PI - 1e-9`, desenha o anel em duas metades: externo de `start` a `start + π` e de volta, e interno no sentido contrário, como dois subcaminhos fechados (o arco SVG com início igual ao fim não desenha nada).
20. `src/chart-core/format.utils.ts` (criar): `export function defaultFormatValue(locale: string = DEFAULT_LOCALE): (value: number) => string` com um `Intl.NumberFormat(locale)` criado uma vez; `export function markLabel(seriesName: string, category: string, formatted: string): string` devolve `` `${seriesName}, ${category}: ${formatted}` `` (nome acessível de cada marca, RF-19).
21. `src/chart-core/keyboard.utils.ts` (criar): `export function clampPosition(position: ChartPosition, rows: number, columns: number): ChartPosition` (cada eixo entre `0` e `Math.max(0, n - 1)`); `export function nextPosition(position: ChartPosition, key: string, rows: number, columns: number): ChartPosition | null`: `ArrowRight`/`ArrowLeft` mudam a coluna em ±1, `ArrowDown`/`ArrowUp` a linha em ±1, `Home` vai à coluna `0`, `End` à `columns - 1`; o resultado passa por `clampPosition` (sem dar a volta); qualquer outra tecla devolve `null`. Use um `switch`.
22. `src/chart-core/use-chart-width.ts` (criar): `export function useChartWidth<T extends HTMLElement>(): { ref: RefCallback<T>; width: number }`: `const [width, setWidth] = useState(0)`; `ref = useCallback((node: T | null) => { if (!node) return; const observer = new ResizeObserver((entries) => { const entry = entries[0]; if (entry) setWidth(Math.floor(entry.contentRect.width)); }); observer.observe(node); return () => { observer.disconnect(); }; }, [])` (o React 19 chama a limpeza devolvida pelo ref). JSDoc: com largura `0` (aba oculta), o gráfico não desenha o SVG até a largura existir (CB-04).
23. `src/chart-core/use-chart-keyboard.ts` (criar): `export function useChartKeyboard({ rows, columns }: ChartKeyboardOptions): ChartKeyboard`: `const [position, setPosition] = useState<ChartPosition>({ row: 0, column: 0 })`; `active = clampPosition(position, rows, columns)` (a grade encolhe quando uma série é escondida); `isActive(r, c)` compara com `active`; `tabIndexOf(r, c)` devolve `0` na ativa e `-1` nas demais (uma só parada de Tab); `onKeyDown(event)`: `next = nextPosition(active, event.key, rows, columns)`; sem `next`, retorna; senão `event.preventDefault()`, `setPosition(next)` e foca `event.currentTarget.closest('svg')?.querySelector<SVGElement>('[data-row="' + String(next.row) + '"][data-column="' + String(next.column) + '"]')`. Devolve `{ active, setActive: setPosition, onKeyDown, tabIndexOf, isActive }`. JSDoc: gráficos de uma dimensão (rosca, dispersão) usam `rows: 1`; a marca leva `data-row` e `data-column`.
24. `src/chart-core/chart-frame-context.ts` (criar): `export const ChartFrameContext = createContext<ChartFrameContextValue | null>(null);` e `export function useChartFrameWarning(componentName: string, seriesCount: number): void`: `const frame = useContext(ChartFrameContext)`; `const shouldWarn = frame === null && seriesCount >= 2`; `useEffect(() => { if (!shouldWarn || !isDevelopment()) return; console.warn(componentName + ': com duas ou mais séries, use o gráfico dentro de um ChartFrame, que mostra a legenda e a tabela.'); }, [shouldWarn, componentName])`. JSDoc: o `ChartFrame` (TASK-12) fornece `{ inFrame: true }` (RF-18, RN-03).
25. `src/chart-core/chart-axis.tsx` (criar): `export function ChartAxis({ orientation, ticks, length }: ChartAxisProps)` devolve `<g aria-hidden="true">` com, por marca: em `left`, `<line className={styles.gridLine} x1={0} x2={length} y1={position} y2={position} />` e `<text className={styles.axisText} x={-AXIS_LABEL_GAP} y={position} textAnchor="end" dominantBaseline="middle">{value}</text>`; em `bottom`, `<line className={styles.gridLine} x1={position} x2={position} y1={0} y2={length} />` e `<text className={styles.axisText} x={position} y={length + AXIS_LABEL_GAP} textAnchor="middle" dominantBaseline="hanging">{value}</text>`. `key` = `value`. Comentário: o eixo fica fora da árvore de acessibilidade porque os valores já estão no nome de cada marca e na tabela. `length` é o tamanho da área do gráfico no sentido das linhas de grade (largura no eixo `left`, altura no `bottom`); quem usa envolve o eixo num `<g transform="translate(margem)">`.
26. `src/chart-core/chart-core.module.css` (criar), só com tokens:
    - `.axisText { fill: var(--text-muted); font-family: var(--font-body); font-size: var(--font-size-xs); font-variant-numeric: tabular-nums; }`
    - `.gridLine { stroke: var(--border); stroke-width: calc(var(--space) / 4); shape-rendering: crispEdges; }`
    - `.mark { transition: opacity var(--motion-fast) var(--motion-ease-standard); }`
    - `.mark:focus-visible { outline: calc(var(--space) / 2) solid var(--primary); outline-offset: calc(var(--space) / 2); }`
    - `.dimmed { opacity: 0.4; }` (não há token de opacidade; é número, não cor)
    - `@media (prefers-reduced-motion: reduce) { .mark { transition: none; } }`
    Confira: `pnpm vitest run src/chart-core` passa.
27. Rode `pnpm exec prettier --write src/chart-core src/test/chart.ts` e depois a Verificação inteira. Confira: todos os comandos terminam com código 0 e `git diff --stat src/index.ts` não mostra mudança.
