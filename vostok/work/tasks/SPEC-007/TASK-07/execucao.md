### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-07, RF-08, RF-09, RF-17, RF-18, RF-19, RF-20, RF-21, RF-25, CT-06, CT-08, CT-09, CT-16, CT-17, CT-18, CB-02, CB-04, CB-09, RN-01, RN-02, RN-03, RNF-04, RNF-05, RNF-06, RNF-08, "Contratos e interfaces": `ChartSeries` e `BarChartProps`)
- `vostok/work/tasks/SPEC-007/TASK-07/tecnico.md`
- `src/chart-core/chart-core.types.ts`, `src/chart-core/chart-core.constants.ts`, `src/chart-core/series.utils.ts`, `src/chart-core/scale.utils.ts`, `src/chart-core/time.utils.ts`, `src/chart-core/format.utils.ts` (criados pela TASK-03: `ChartSeries`, `ChartLabels`, `ResolvedSeries`, `ResolvedPalette`, `TimeBucket`, `DEFAULT_CHART_LABELS`, `OTHERS_KEY`, `OTHERS_COLOR`, `CHART_HEIGHT`, `CHART_MARGIN`, `resolveSeries`, `othersValue`, `niceDomain`, `linearScale`, `bandScale`, `stackValues`, `timeBuckets`, `bucketStart`, `formatBucket`, `defaultFormatValue`, `markLabel`; confira nos testes ao lado se `bandScale(...).map(key)` devolve o início da faixa e em que ordem `stackValues` recebe as linhas)
- `src/chart-core/use-chart-width.ts`, `src/chart-core/use-chart-keyboard.ts`, `src/chart-core/chart-frame-context.ts`, `src/chart-core/chart-axis.tsx`, `src/chart-core/chart-core.module.css` (TASK-03: `useChartWidth`, `useChartKeyboard`, `ChartFrameContext`, `useChartFrameWarning`, `ChartAxis` e as classes `mark`, `dimmed`, `axisText`, `gridLine`)
- `src/chart-tooltip/chart-tooltip.tsx` e `src/chart-tooltip/chart-tooltip.types.ts` (TASK-05: `ChartTooltip` com `id`, `title`, `items`, `x`, `y`)
- `src/test/chart.ts` (TASK-03: `mockResizeObserver` e `restoreResizeObserver`)
- `src/progress-bar/progress-bar.test.tsx` (teste que lê o `*.module.css` e confere `--motion-*` e `prefers-reduced-motion`)
- `src/disclosure/accordion.test.tsx` (teste `passes className, style, data attributes and ref to the root`)
- `src/app-shell/sidebar.tsx` (precedente de `eslint-disable-next-line jsx-a11y/...` com motivo)
- `src/theme/tokens.css` (seletores `:root, [data-theme='light']` e `[data-theme='dark']`)
- `docs/figma.md` (seção `## Componentes`) e `docs/figma-retrato.json`
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução CSS → variáveis e montagem do conjunto; passo 6: script de leitura com `unbound`)
- `vostok/skills/custom/figma-to-spec/SKILL.md` (passo 4: funções `fnv`, `linha` e `assinatura`)

### Mudar

- `src/bar-chart/bar-chart.types.ts` (criar): `BarChartProps` do contrato da spec, mais `'aria-label': string` e as props nativas do `div`, com JSDoc em pt-br, e os tipos internos `BarCategory`, `BarRect` e `BarGeometry` (RF-09, RF-19, RF-21).
- `src/bar-chart/bar-chart.constants.ts` (criar): folgas das faixas e valores padrão de `orientation` e `layout` (RF-09).
- `src/bar-chart/bar-chart.utils.ts` (criar): funções puras de categorias (texto ou balde de tempo), matriz de valores com "Outros" somado e geometria das barras nos seis modos, com negativos abaixo do zero (RF-08, RF-09, CB-02, CB-09).
- `src/bar-chart/use-bar-chart.ts` (criar): hook que junta largura, cores, geometria, teclado, dica e o aviso fora do `ChartFrame` (RF-07, RF-17, RF-18, RF-19, RF-20).
- `src/bar-chart/bar-chart.tsx` (criar): componente `BarChart` com o SVG, os eixos, as marcas focáveis e a `ChartTooltip` (RF-09, RF-17, RF-19).
- `src/bar-chart/bar-chart.module.css` (criar): raiz que ancora a dica e área do gráfico, só com tokens (RNF-04, RNF-06).
- `src/bar-chart/bar-chart.test.tsx` (criar): testes do componente (CT-06, CT-08, CT-09, CT-16, CT-18, CB-02, CB-09, RNF-05, RNF-06, RNF-08).
- `src/bar-chart/bar-chart.utils.test.ts` (criar): testes das funções puras (RF-08, RF-09, CB-02, CB-09).
- `docs/figma.md` (alterar): linha `| BarChart | 5 | <nó> | em dia |` no fim da tabela `## Componentes` (RF-25).
- `docs/figma-retrato.json` (alterar): entrada do `BarChart` em `componentes` e `gerado_em` do dia (RF-25).
- `vostok/work/tasks/SPEC-007/figma/bar-chart.json` (criar): leitura de volta do componente no Figma, com `unbound` e a assinatura, lida pela Verificação (RF-25).

### Passos

1. Dependências (conferir): rode `ls src/chart-core/series.utils.ts src/chart-core/scale.utils.ts src/chart-core/time.utils.ts src/chart-core/use-chart-keyboard.ts src/chart-core/chart-axis.tsx src/chart-core/chart-frame-context.ts src/chart-tooltip/chart-tooltip.tsx src/test/chart.ts`. Confira: os oito caminhos existem; se faltar algum, **pare** e avise que a TASK-03 ou a TASK-05 não terminou. Anote, pelos testes de `src/chart-core/scale.utils.test.ts`, se `bandScale(...).map(key)` devolve o início da faixa (os passos abaixo supõem que sim; se devolver o centro, subtraia `bandwidth / 2`).

2. `src/bar-chart/bar-chart.utils.test.ts` (criar): importe de `./bar-chart.utils` as funções `barCategories`, `barMatrix` e `barGeometry`. `beforeAll` grava `process.env.TZ = 'America/Sao_Paulo'` e guarda o valor anterior; `afterAll` restaura. Dados de apoio: `const S = [{ key: 'a', name: 'Leitura' }, { key: 'b', name: 'Escrita' }, { key: 'c', name: 'Revisão' }] as const` e `const D = [{ k: 'Seg', a: 4, b: 2, c: 1 }, { k: 'Ter', a: 3, b: 3, c: 2 }, { k: 'Qua', a: 5, b: 1, c: 2 }, { k: 'Qui', a: 2, b: 4, c: 3 }]`. Testes:
   - `it('keeps text categories in order of first appearance')`: `barCategories(D, (d) => d.k)` devolve os rótulos `['Seg', 'Ter', 'Qua', 'Qui']`, todos com `hasData: true`.
   - `it('sums repeated categories')`: com dois itens `Seg` (`a: 1` e `a: 2`), `barMatrix` dá `3` na célula de `a` em `Seg`.
   - `it('fills missing days and hours with empty buckets')` (CB-09): datas `new Date(2026, 11, 1)`, `new Date(2026, 11, 2)` e `new Date(2026, 11, 4)` com `'day'` dão os rótulos `['01/12', '02/12', '03/12', '04/12']` e `hasData` `[true, true, false, true]`; horas 8, 9 e 11 de `new Date(2026, 11, 5, h)` com `'hour'` dão `['08:00', '09:00', '10:00', '11:00']` e `10:00` sem dado. Uma `Date` sem `timeBucket` usa `'day'`.
   - `it('leaves empty buckets out of the matrix')` (CB-09): na matriz do caso de horas, a coluna de `10:00` é `null` em todas as séries.
   - `it('sums the overflow series per category')` (RF-08): com 10 séries `s1` a `s10`, valor `i` para `si`, `resolveSeries` de `src/chart-core/series.utils.ts` e `barMatrix`, a linha da série `OTHERS_KEY` vale `19` em cada categoria.
   - `it('places single bars from zero')`: `barGeometry` vertical, `single`, uma série, largura 480: 4 retângulos, `x` crescente, larguras iguais, todos com a mesma base (`y + height`), e `height` de `Qua` dividido pelo de `Seg` próximo de `5 / 4` (`toBeCloseTo(1.25, 2)`).
   - `it('stacks negatives below zero')` (CB-02): uma categoria com `a: 3`, `b: -2`, `c: 4`, `stacked` vertical: todas as alturas positivas; `y` de `b` igual a `y + height` de `a` (a linha do zero) e `b` abaixo dela; `y + height` de `c` igual ao `y` de `a`. Em horizontal: `x + width` de `b` igual ao `x` de `a`.
   - `it('treats single with several series as grouped')`: a geometria de `single` com 3 séries é igual à de `grouped`.
   - `it('formats the value ticks')`: com `formatValue: (v) => String(v) + ' h'`, os `valueTicks` têm `value` terminado em ` h` e começam em `0 h`.
   Confira: `pnpm vitest run src/bar-chart` falha porque `./bar-chart.utils` não existe.

3. `src/bar-chart/bar-chart.test.tsx` (criar): importe `BarChart` de `./bar-chart`, `ChartFrameContext` de `../chart-core/chart-frame-context`, `mockResizeObserver` e `restoreResizeObserver` de `../test/chart`, `axe` de `vitest-axe`, `userEvent` de `@testing-library/user-event`, `readFileSync` e `join`. `beforeEach(() => mockResizeObserver(480))` (guarde o retorno para o teste de largura), `afterEach(restoreResizeObserver)`, e o mesmo `TZ` do passo 2 em `beforeAll`/`afterAll`. Use `S` e `D` do passo 2 e `const value = (d: (typeof D)[number], k: 'a' | 'b' | 'c') => d[k]`. Função de apoio `marks(container)` = `[...container.querySelectorAll('[data-series]')]` e `attr(el, name)` = `Number(el.getAttribute(name))`. Todos com `aria-label="Horas por dia"`. Testes:
   - `it('has no axe violations')` (RNF-05): `stacked` vertical e, noutro render, `grouped` horizontal; `expect(await axe(container)).toHaveNoViolations()`.
   - `it('names the chart as a group')` (RF-19): `getByRole('group', { name: 'Horas por dia' })` é um `svg`.
   - `it('paints series 1 with the chart-1 variable')` (CT-06): a primeira marca de `data-series="a"` tem `style.fill` igual a `var(--chart-1)`, o atributo `style` sem `#`, `rgb` nem `hsl`; o texto de `readFileSync(join(import.meta.dirname, '../theme/tokens.css'), 'utf8')` casa com `/\[data-theme='light'\]\s*\{[^}]*--chart-1:/` e com `/\[data-theme='dark'\]\s*\{[^}]*--chart-1:/`.
   - `it('groups the ninth series on into Outros summed per category')` (CT-08): 10 séries `s1` a `s10` (nomes `Série 1` a `Série 10`), categorias `A` e `B`, valor `i` em `A` e `2 * i` em `B`, `layout="stacked"`: há 9 valores distintos de `data-series`; `s1` a `s8` com `fill` `var(--chart-1)` a `var(--chart-8)`; `data-series="__others__"` com `fill` `var(--border-strong)` e as marcas nomeadas `Outros, A: 19` e `Outros, B: 38` (`getByRole('img', { name: ... })`). Com `labels={{ others: 'Demais' }}`, a marca se chama `Demais, A: 19`.
   - `it.each(['vertical', 'horizontal'] as const)('draws single bars %s')` (CT-09): uma série, 4 marcas; com `along` = `x` no vertical e `y` no horizontal, e `size` = `height` no vertical e `width` no horizontal: `along` crescente pela ordem das categorias, `size` de `Qua` dividido pelo de `Seg` próximo de `1.25`, e a mesma base no eixo de valor.
   - `it.each(['vertical', 'horizontal'] as const)('draws stacked bars %s')` (CT-09): 3 × 4 = 12 marcas; em cada `data-column`, o mesmo `along` e a mesma espessura; no vertical, `y + height` da série `r + 1` igual ao `y` da série `r`; no horizontal, `x` da série `r + 1` igual a `x + width` da série `r` (`toBeCloseTo(..., 5)`).
   - `it.each(['vertical', 'horizontal'] as const)('draws grouped bars %s')` (CT-09): 12 marcas; em cada coluna, `along` crescente pela ordem das séries, espessuras iguais e a mesma base; `layout="single"` com as 3 séries dá os mesmos atributos `x`, `y`, `width` e `height` que `grouped`.
   - `it('keeps a regular day axis')` (CT-09, CB-09): datas 01/12, 02/12 e 04/12 de 2026, `timeBucket="day"`, uma série: 3 marcas; os `text` do SVG, na ordem, contêm `01/12`, `02/12`, `03/12` e `04/12`; `x` da marca de 04/12 menos a de 02/12 é o dobro de 02/12 menos 01/12.
   - `it('leaves a missing hour empty on a regular axis')` (CT-09, CB-09): horas 8, 9 e 11, `timeBucket="hour"`: 3 marcas, os rótulos `08:00`, `09:00`, `10:00` e `11:00` e nenhuma marca com `data-category="10:00"`; espaçamento dobrado entre 09:00 e 11:00. Repita com `orientation="horizontal"` e confira o mesmo espaçamento em `y`.
   - `it('stacks negative values below zero')` (CB-02): uma categoria com `a: 3`, `b: -2`, `c: 4`, `stacked` vertical: as três alturas maiores que 0; `y` de `b` igual a `y + height` de `a`; `y + height` de `c` igual ao `y` de `a`.
   - `it('shows the tooltip on hover with formatted values')` (CT-16): `formatValue={(v) => String(v) + ' h'}`, `stacked`; `await user.hover(getByRole('img', { name: 'Leitura, Ter: 3 h' }))`; `getByRole('tooltip')` contém `Ter`, `Leitura`, `Escrita`, `Revisão`, `3 h` e `2 h`; o SVG tem `aria-describedby` igual ao `id` da dica; `await user.unhover(...)` remove a dica.
   - `it('moves between marks with the keyboard and opens the tooltip on focus')` (CT-16, CT-18): `stacked` com 3 séries × 4 categorias, seguido de `<button type="button">Depois</button>`; `await user.tab()`: o foco está em `Leitura, Seg: 4` e a dica mostra `Seg`; `{ArrowRight}`: `Leitura, Ter: 3`; `{ArrowDown}`: `Escrita, Ter: 3`; `{End}`: `Escrita, Qui: 4`, e a dica mostra `Qui`; só uma marca tem `tabindex="0"`; `await user.tab()`: o foco está no botão `Depois` e a dica sumiu.
   - `it('hides series in hiddenKeys without changing the other colors')` (RF-07, RN-01): `hiddenKeys={['a']}`: nenhuma marca `a`, e a primeira `b` com `fill` `var(--chart-2)`.
   - `it('warns outside a ChartFrame with two or more series')` (RF-18): `vi.spyOn(console, 'warn').mockImplementation(() => undefined)`; com 2 séries, `warn` chamado com um texto que contém `BarChart` e `ChartFrame`, e `queryByRole('list')` é `null` (sem legenda); dentro de `<ChartFrameContext.Provider value={{ inFrame: true }}>`, ou com 1 série, `warn` não é chamado; `mockRestore()`.
   - `it('follows the container width')` (RF-20, CB-04): o SVG tem `width="480"`; `act` + `resize(320)` do retorno de `mockResizeObserver` muda para `320`; com `mockResizeObserver(0)` não há `group`.
   - `it('passes className, style, data attributes and ref to the root')`: `ref` de `createRef<HTMLDivElement>()`, `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="raiz"`; a raiz é um `DIV` com a classe, o estilo e o `ref`.
   - `it('animates only with motion tokens and stops with reduced motion')` (RNF-06): leia `bar-chart.module.css` e `../chart-core/chart-core.module.css`; em cada um, todo valor de `transition` e `animation` só usa `var(--motion-...)`, nomes de propriedade e `none`; o texto dos dois juntos casa com `/@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*(transition|animation):\s*none/`; e toda marca renderizada tem a classe `mark`.
   - `it('never paints text with a series color')` (RNF-08): nenhum `text` do SVG tem `--chart-` no `fill` nem no `style`; `bar-chart.module.css` não tem `--chart-`.
   Confira: `pnpm vitest run src/bar-chart` falha porque `./bar-chart` e `./bar-chart.utils` não existem.

4. `src/bar-chart/bar-chart.types.ts` (criar): `BarChartProps<D, K extends string> extends Omit<ComponentPropsWithRef<'div'>, 'children' | 'aria-label'>` com `'aria-label': string` e exatamente os campos do contrato da spec (`data`, `series`, `x`, `orientation?: 'vertical' | 'horizontal'`, `layout?: 'single' | 'stacked' | 'grouped'`, `timeBucket?: 'hour' | 'day'`, `value`, `hiddenKeys?`, `formatValue?`, `labels?: Partial<ChartLabels>`), com as uniões escritas por extenso nessa forma (a Verificação do Figma as lê), cada prop com JSDoc em pt-br e os padrões (`orientation`: `vertical`; `layout`: `single`, que com duas ou mais séries visíveis se comporta como `grouped`; `x` com `Date` sem `timeBucket` usa `day`). Tipos internos: `BarCategory { key: string; label: string; hasData: boolean }`, `BarRect { row: number; column: number; x: number; y: number; width: number; height: number; value: number }` (`row` = índice da série visível, `column` = índice da categoria) e `BarGeometry { rects: BarRect[]; categoryTicks: { value: string; position: number }[]; valueTicks: { value: string; position: number }[] }`.

5. `src/bar-chart/bar-chart.constants.ts` (criar): `export const BAR_BAND_PADDING = 0.2;`, `export const BAR_GROUP_PADDING = 0.1;`, `export const DEFAULT_BAR_ORIENTATION = 'vertical';` e `export const DEFAULT_BAR_LAYOUT = 'single';` (com `as const` ou tipados pelas uniões de `BarChartProps`).

6. `src/bar-chart/bar-chart.utils.ts` (criar), funções puras:
   - `barCategories<D>(data, x, timeBucket?)` → `{ categories: BarCategory[]; indexOf: (d: D) => number }`. Se `x(data[0])` é `Date`: `bucket = timeBucket ?? 'day'`, `timeBuckets(data.map(x), bucket)` de `src/chart-core/time.utils.ts`, `key = String(b.getTime())`, `label = formatBucket(b, bucket)`, `indexOf(d)` pelo `bucketStart(x(d), bucket)` e `hasData` se algum item cai no balde. Senão, rótulos de texto na ordem da primeira aparição, todos com dado. `data` vazio devolve `categories: []`.
   - `barMatrix<D, K>(data, columns, indexOf, visible, value, overflow)` → `(number | null)[][]` com uma linha por série visível e uma coluna por categoria: soma dos itens da categoria, lendo cada série com `value(d, key)` ou, para `OTHERS_KEY`, com `othersValue(value, overflow)`; coluna sem item fica `null`.
   - `barGeometry({ matrix, categories, layout, orientation, width, height, formatValue })` → `BarGeometry`. Área útil pelo `CHART_MARGIN` (`left` a `width - right`, `top` a `height - bottom`). `layout` efetivo: `single` com mais de uma linha vira `grouped`. Pares de valor: `[0, v]` em `single` e `grouped`; em `stacked`, `stackValues` com uma linha por categoria (os valores das séries na ordem), negativos abaixo do zero (CB-02). Domínio por `niceDomain(menor, maior)` dos pares. Vertical: `bandScale(chaves das categorias, [left, right], BAR_BAND_PADDING)` em `x` e `linearScale(domínio, [bottom, top])` em `y`; horizontal: faixas em `[top, bottom]` e valores em `[left, right]`. Em `grouped`, sub-faixas `bandScale(índices das linhas, [0, bandwidth], BAR_GROUP_PADDING)`. O retângulo usa o menor dos dois pontos do par e a diferença absoluta como tamanho; célula `null` não gera retângulo. `categoryTicks` no centro de cada faixa; `valueTicks` = `ticks(5)` da escala de valores, formatados com `formatValue`.
   Confira: `pnpm vitest run src/bar-chart/bar-chart.utils.test.ts` passa. Se o arquivo passar de 200 linhas, mova `barGeometry` para `src/bar-chart/bar-chart-layout.utils.ts` e importe-a de lá.

7. `src/bar-chart/use-bar-chart.ts` (criar): `useBarChart<D, K extends string>(props)` recebe as props de dados e devolve o que o JSX precisa:
   - `texts = { ...DEFAULT_CHART_LABELS, ...labels }`, `format = formatValue ?? defaultFormatValue()`.
   - `const { ref: widthRef, width } = useChartWidth<HTMLDivElement>()`.
   - `palette = resolveSeries(series, hiddenKeys ?? [], texts.others)`; matriz e geometria pelas funções do passo 6, com `height = CHART_HEIGHT`.
   - `dataColumns` = índices das categorias com `hasData`; `keyboard = useChartKeyboard({ rows: palette.visible.length, columns: dataColumns.length })`. A marca usa `data-column` = posição da categoria em `dataColumns` (a hora vazia fica fora do teclado).
   - Estado `tip: { column: number; x: number; y: number } | null`; `open(rect)` grava a coluna e o ponto de ancoragem (centro da barra no eixo das categorias e o topo, no vertical, ou o fim, no horizontal); `close()` limpa. Os `items` da dica são as séries visíveis com valor na coluna: `{ key, name, color, value: format(valor) }`; o `title` é o `label` da categoria.
   - `useChartFrameWarning('BarChart', series.length)`.
   Confira: `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/bar-chart/use-bar-chart'` não imprime nada.

8. `src/bar-chart/bar-chart.tsx` (criar): `export function BarChart<D, K extends string>({ data, series, x, value, orientation = DEFAULT_BAR_ORIENTATION, layout = DEFAULT_BAR_LAYOUT, timeBucket, hiddenKeys, formatValue, labels, 'aria-label': ariaLabel, className, ref, ...rest }: BarChartProps<D, K>)`:
   - Raiz `<div {...rest} ref={ref} className={[styles.root, className].filter(Boolean).join(' ')}>`; dentro, `<div ref={widthRef} className={styles.plot}>` (a medição fica num `div` interno para não fundir o `ref` de quem usa com o do `useChartWidth`).
   - Com `width > 0`: `<svg width={width} height={CHART_HEIGHT} role="group" aria-label={ariaLabel} aria-describedby={tip ? tooltipId : undefined}>` com `const tooltipId = useId()`; os dois `ChartAxis` (no vertical, `bottom` com `categoryTicks` e `left` com `valueTicks`; no horizontal, o contrário), conforme o JSDoc de `src/chart-core/chart-axis.tsx`; e um `rect` por `BarRect` com `role="img"`, `aria-label={markLabel(série.name, categoria.label, format(rect.value))}`, `tabIndex={keyboard.tabIndexOf(rect.row, dc)}`, `data-row`, `data-column={dc}`, `data-series={série.key}`, `data-category={categoria.label}`, `x`, `y`, `width`, `height`, `className` com `core.mark` e, com a dica aberta noutra coluna, `core.dimmed`, `style={{ fill: série.color }}`, `onFocus` (ativa a célula com `keyboard.setActive` e abre a dica), `onBlur` e `onMouseLeave` (fecham), `onMouseEnter` (abre) e `onKeyDown={keyboard.onKeyDown}`. Se o ESLint recusar o `tabIndex` ou o `onKeyDown` num `role="img"`, ponha antes do `rect` `{/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex, jsx-a11y/no-noninteractive-element-interactions -- marca do gráfico com tabindex itinerante (RF-19) */}`, com só as regras que ele acusar.
   - Fora do `svg`, dentro da raiz: `{tip ? <ChartTooltip id={tooltipId} title={...} items={...} x={tip.x} y={tip.y} /> : null}`.
   - Sem legenda. Reexporte `export type { BarChartProps } from './bar-chart.types';` e `export type { ChartLabels, ChartSeries } from '../chart-core/chart-core.types';`.
   Confira: `pnpm vitest run src/bar-chart` passa, salvo os testes de CSS.

9. `src/bar-chart/bar-chart.module.css` (criar), só com tokens: `.root { position: relative; width: 100%; }` (ancora a dica) e `.plot { width: 100%; }`. Sem `transition` próprio: a transição das marcas é a da classe `mark` do núcleo, com o bloco de `prefers-reduced-motion` de lá. Sem cor de texto. Confira: `pnpm vitest run src/bar-chart` passa inteiro.

10. Rode `pnpm exec prettier --write src/bar-chart` e os comandos da Verificação até o `prettier --check` e a contagem de linhas. Confira: todos com código 0 e `OK: arquivos de produção com até 200 linhas`.

11. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1` ("Fundamentos e componentes"), aberta com `figma.setCurrentPageAsync` (o `loadAllPagesAsync` não funciona no conector). Confira: `get_metadata` da página mostra a seção `Gráficos` (criada pela TASK-05) e as variáveis `chart/1` a `chart/8` existem na coleção "Vega" (TASK-04); sem elas, **pare** e avise.

12. Figma, seção `Gráficos` (criar o conjunto `BarChart`): à direita do último nó da seção, sem sobrepor nada, monte 6 variantes, `orientation` × `layout`, nomeadas `orientation=<valor>, layout=<valor>` (vertical e horizontal; single, stacked e grouped). Cada variante é um `COMPONENT` de 360 × 240, sem preenchimento e sem auto-layout, desenhado com os dados fixos `Seg`, `Ter`, `Qua`, `Qui` e as séries Leitura `[4, 3, 5, 2]`, Escrita `[2, 3, 1, 4]` e Revisão `[1, 2, 2, 3]`; em `single`, só a série Leitura (com três séries o modo simples desenha como o agrupado). Calcule as posições no próprio script com as mesmas contas de `barGeometry` e das funções de `src/chart-core/scale.utils.ts`, copiadas sem os tipos, para largura 360. Tradução (a da TASK-12 da SPEC-005, mais as cores de gráfico):

    | No código | No Figma |
    |---|---|
    | `fill: var(--chart-N)` da barra | `RECTANGLE` com o preenchimento ligado à variável `chart/N` |
    | linha de grade, `stroke: var(--border)` | `LINE` com o traço ligado a `color/border`, largura 1 |
    | rótulo do eixo, `var(--font-body)` e `var(--font-size-xs)`, `fill: var(--text-muted)` | `TEXT` com o estilo `body/xs` e o preenchimento ligado a `color/text-muted` |

    Junte com `figma.combineAsVariants`, dê o nome `BarChart`, zere o raio do conjunto (`cornerRadius = 0`, KNW-002) e grave a descrição com as duas linhas `@ishtar-sink/vega · BarChart` e `src/bar-chart/`. Tire `get_screenshot` do conjunto e compare com o print `bar-chart-360.png` (barras, eixos e cores); corrija a diferença. Confira: `get_metadata` da seção lista `BarChart` com 6 filhos.

13. `vostok/work/tasks/SPEC-007/figma/bar-chart.json` (criar): rode com `use_figma` o script abaixo, sem mudar nada além do que a skill `figma-use` exigir para devolver o valor, e grave o objeto devolvido, sem edição, nesse caminho (crie a pasta `figma/` se ela não existir). Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-007/figma/bar-chart.json"); console.log(c.name, c.variants.length, c.unbound, c.assinatura)'` imprime `BarChart 6 0` e a assinatura.

    ```js
    const NOME = "BarChart";
    function fnv(s) {
      let h = 0x811c9dc5;
      for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
      return h.toString(16).padStart(8, "0");
    }
    const pinta = (p) => p === figma.mixed ? "mixed" : JSON.stringify(p);
    function linha(n, nivel) {
      const partes = [nivel, n.type, n.name, Math.round(n.width), Math.round(n.height)];
      if ("fills" in n) partes.push(pinta(n.fills));
      if ("strokes" in n) partes.push(pinta(n.strokes));
      if ("cornerRadius" in n) partes.push(String(n.cornerRadius === figma.mixed ? "mixed" : n.cornerRadius));
      if ("layoutMode" in n) partes.push(n.layoutMode, n.paddingLeft, n.paddingRight, n.paddingTop, n.paddingBottom, n.itemSpacing);
      if (n.boundVariables) partes.push(JSON.stringify(n.boundVariables));
      if (n.type === "TEXT") partes.push(n.characters, String(n.textStyleId === figma.mixed ? "mixed" : n.textStyleId));
      if ("effectStyleId" in n) partes.push(n.effectStyleId);
      if ("description" in n) partes.push(n.description);
      if (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && !(n.parent && n.parent.type === "COMPONENT_SET")))
        partes.push(JSON.stringify(n.componentPropertyDefinitions));
      return partes.join("|");
    }
    function assinatura(raiz) {
      const linhas = [];
      (function andar(n, nivel) {
        linhas.push(linha(n, nivel));
        if ("children" in n) for (const f of n.children) andar(f, nivel + 1);
      })(raiz, 0);
      return fnv(linhas.join("\n"));
    }
    const solto = (n) => {
      let u = 0;
      const bv = n.boundVariables || {};
      const tintas = (lista, estilo) => {
        if (estilo || !Array.isArray(lista)) return;
        for (const p of lista) {
          if (p.visible === false) continue;
          if (p.type === "SOLID" && !(p.boundVariables && p.boundVariables.color)) u++;
          if (p.type.startsWith("GRADIENT") && p.gradientStops.some((s) => !(s.boundVariables && s.boundVariables.color))) u++;
        }
      };
      if ("fills" in n) tintas(n.fills, n.fillStyleId);
      if ("strokes" in n) tintas(n.strokes, n.strokeStyleId);
      for (const k of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) if (n[k] > 0 && !bv[k]) u++;
      if ("layoutMode" in n && n.layoutMode !== "NONE") {
        for (const k of ["paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "itemSpacing"]) if (n[k] !== 0 && !bv[k]) u++;
      }
      if (n.type === "TEXT" && (typeof n.textStyleId !== "string" || n.textStyleId === "")) u++;
      return u;
    };
    const conta = (n) => solto(n) + ("children" in n ? n.children.reduce((s, c) => s + conta(c), 0) : 0);
    const pagina = figma.root.children.find((p) => p.id === "0:1");
    await figma.setCurrentPageAsync(pagina);
    const c = pagina.findOne((n) => n.name === NOME && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
    if (!c) return null;
    const set = c.type === "COMPONENT_SET";
    const eixos = set ? Object.fromEntries(Object.entries(c.componentPropertyDefinitions).filter(([, d]) => d.type === "VARIANT").map(([k, d]) => [k, d.variantOptions])) : {};
    return { name: c.name, id: c.id, type: c.type, description: c.description, variantAxes: eixos, variants: set ? c.children.map((v) => v.name) : [], unbound: set ? c.children.reduce((s, v) => s + conta(v), 0) : conta(c), assinatura: assinatura(c) };
    ```

14. `docs/figma.md` (alterar): acrescente, logo depois da última linha da tabela de `## Componentes` (a última linha que começa com `| ` antes de `## Do Figma para o código`), a linha `| BarChart | 5 | <id> | em dia |`, com o `id` de `bar-chart.json`, sem crases. Não mude as outras linhas. Confira: `grep -c '^| BarChart | 5 | ' docs/figma.md` imprime `1`.

15. `docs/figma-retrato.json` (alterar): rode `node --input-type=module -e 'import fs from "node:fs"; const f = "docs/figma-retrato.json"; const r = JSON.parse(fs.readFileSync(f, "utf8")); const c = JSON.parse(fs.readFileSync("vostok/work/tasks/SPEC-007/figma/bar-chart.json", "utf8")); const lista = r.componentes.filter((x) => x.nome !== c.name); const i = lista.findIndex((x) => x.nome.localeCompare(c.name) > 0); lista.splice(i < 0 ? lista.length : i, 0, { nome: c.name, no: c.id, variantes: c.variants.length || 1, assinatura: c.assinatura }); r.componentes = lista; r.gerado_em = process.argv[1]; fs.writeFileSync(f, JSON.stringify(r, null, 2) + "\n");' "$(date +%F)"`. O comando insere a entrada antes do primeiro `nome` que vem depois dela pela `localeCompare` e deixa as demais onde estão, sem reordenar a lista (a ordem atual veio do Figma e não bate com a do Node em pares como `CheckIcon` e `Checkbox`). Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "BarChart").variantes)'` imprime `6`.

16. Verificação (rodar): rode o bloco inteiro. Se aparecer `variantes_diferentes`, `descricao_errada`, `sem_variavel` maior que 0, `mapa_faltando` ou `retrato_faltando`, corrija no Figma ou nos documentos e repita os passos 13 a 15. Confira: o bloco termina com código 0.

17. Evidência manual (gerar): tire `get_screenshot` do conjunto `BarChart` e anexe a imagem como `bar-chart-figma.png`. Confira: a imagem mostra as 6 variantes.
