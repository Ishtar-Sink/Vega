### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-16, RF-18, RF-19, RF-21, RF-25, RN-01, RN-03, CB-01, CB-03, FA-04, CT-07, CT-15, CT-17, RNF-04, RNF-05, RNF-06, RNF-08, "Contratos e interfaces": `ChartFrameProps`, `DonutChartProps` e o parágrafo da rosca no `ChartFrame`)
- `vostok/work/tasks/SPEC-007/TASK-12/tecnico.md`
- `vostok/work/tasks/SPEC-007/TASK-03/tecnico.md`, `vostok/work/tasks/SPEC-007/TASK-05/tecnico.md`, `vostok/work/tasks/SPEC-007/TASK-07/tecnico.md` e `vostok/work/tasks/SPEC-007/TASK-09/tecnico.md` (nomes reais entregues: `ChartFrameContext`, `DEFAULT_CHART_LABELS`, `resolveSeries`, `defaultFormatValue`, `ChartLegend`, `BarChart`, `DonutChart`, e qualquer mudança registrada no "O que foi feito")
- `src/chart-core/chart-frame-context.ts`, `src/chart-core/chart-core.types.ts`, `src/chart-core/chart-core.constants.ts`, `src/chart-core/series.utils.ts`, `src/chart-core/format.utils.ts`
- `src/test/chart.ts` (`mockResizeObserver` e `restoreResizeObserver`)
- `src/chart-legend/chart-legend.tsx` e `src/chart-legend/chart-legend.types.ts` (`series`, `hiddenKeys`, `onToggle(keys)`, `labels`; `<ul aria-label={labels.legend}>` com um `button` `aria-pressed` por série)
- `src/bar-chart/bar-chart.types.ts` e `src/bar-chart/bar-chart.test.tsx` (como montar um `BarChart` de 3 séries nos testes e onde a marca grava `data-series` e `style.fill`)
- `src/donut-chart/donut-chart.types.ts` e `src/donut-chart/donut-chart.test.tsx` (`categories`, `category`, `value`, `hiddenKeys` e o `<text>` do total no centro)
- `src/button/button.tsx` (`variant` `ghost`, `type="button"` padrão) e `src/empty-state/empty-state.tsx` (`title` e `description` obrigatórias)
- `src/app-shell/bottom-nav.tsx` (`isDevelopment`, para entender o aviso em desenvolvimento que o `BarChart` emite)
- `src/progress-bar/progress-bar.test.tsx` (testes `animates the indeterminate fill with motion tokens` e `stops the indeterminate animation with reduced motion`: padrão de leitura do CSS)
- `src/period-field/period-field.module.css` (classe `.srOnly`, texto só para leitor de tela feito com tokens)
- `src/card/card.module.css` (superfície com borda, raio e sombra só com tokens)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução CSS → variáveis e estilos do Figma; script de leitura com `unbound`)
- `vostok/skills/custom/figma-to-spec/SKILL.md` (passo 4: funções `fnv`, `linha` e `assinatura`)
- `docs/figma.md` (tabela "## Componentes") e `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-007/figma/chart-legend.json` e `vostok/work/tasks/SPEC-007/figma/bar-chart.json` (nós de `ChartLegend` e `BarChart` no Figma, gravados pelas TASK-05 e TASK-07)

### Mudar

- `src/chart-frame/chart-frame.types.ts` (criar): `ChartFrameColumn<D>`, `ChartFrameProps<D, K>` (contrato da spec mais as props nativas de `figure`) e `ChartFrameTableProps<D>`, com JSDoc em pt-br (RF-18, RF-21).
- `src/chart-frame/chart-frame.constants.ts` (criar): o valor fixo do contexto do quadro (RF-18).
- `src/chart-frame/chart-frame.utils.ts` (criar): `toggleKeys`, `allSeriesHidden` e `formatCell`, funções puras (RF-16, RF-18, CB-01).
- `src/chart-frame/use-chart-frame.ts` (criar): `useHiddenKeys`, estado das séries desligadas controlado ou não (RF-16).
- `src/chart-frame/chart-frame-table.tsx` (criar): `ChartFrameTable`, a tabela com as colunas declaradas (RF-18, CT-17).
- `src/chart-frame/chart-frame.tsx` (criar): `ChartFrame` com título, descrição, legenda, alternância gráfico ↔ tabela, estado vazio e o contexto (RF-18, RN-03, CB-01, CB-03).
- `src/chart-frame/chart-frame.module.css` (criar): quadro, cabeçalho, barra de legenda e botão, tabela e texto só para leitor de tela, só com tokens (RNF-04, RNF-06, RNF-08).
- `src/chart-frame/chart-frame.utils.test.ts` (criar): testes das funções puras (RF-16, CB-01).
- `src/chart-frame/chart-frame.test.tsx` (criar): testes do componente com `BarChart` e `DonutChart` dentro do quadro (CT-07, CT-15, CT-17, CB-01, CB-03, RNF-05, RNF-06, RNF-08).
- `vostok/work/tasks/SPEC-007/figma/chart-frame.json` (criar): leitura de volta do componente `ChartFrame` no Figma, com `unbound`, instâncias e assinatura (RF-25).
- `docs/figma.md` (alterar): linha `| ChartFrame | 5 | <nó> | em dia |` no fim da tabela "## Componentes" (RF-25).
- `docs/figma-retrato.json` (alterar): entrada `ChartFrame` em `componentes`, na ordem por nome, e `gerado_em` do dia (RF-25).

### Passos

1. `src/chart-frame/chart-frame.utils.test.ts` (criar): importe `toggleKeys`, `allSeriesHidden` e `formatCell` de `./chart-frame.utils`. Testes:
   - `it('hides keys that are visible')`: `toggleKeys(['a'], ['b'])` é `['a', 'b']`.
   - `it('shows keys that are all hidden')`: `toggleKeys(['a', 'b'], ['b'])` é `['a']`.
   - `it('hides the whole group when part of it is visible')`: `toggleKeys(['x'], ['x', 'y'])` é `['x', 'y']`, sem repetir `x` (o item "Outros" da legenda passa várias chaves).
   - `it('knows when every series is hidden')` (CB-01): com `SERIES` de chaves `a`, `b`, `c`, `allSeriesHidden(SERIES, ['a', 'b', 'c'])` é `true`, `allSeriesHidden(SERIES, ['a', 'b'])` é `false` e `allSeriesHidden([], [])` é `false`.
   - `it('formats number cells and keeps text cells')`: `formatCell({ key: 'n', header: 'N', value: (d) => d.n }, { n: 1234.5, t: 'seg' }, (v) => new Intl.NumberFormat('pt-BR').format(v))` é `'1.234,5'`; com `format: (v) => v.toFixed(0) + ' h'` na coluna, `'1235 h'`; com `value: (d) => d.t`, `'seg'`.
   Confira: `pnpm vitest run src/chart-frame` falha porque `./chart-frame.utils` não existe.
2. `src/chart-frame/chart-frame.test.tsx` (criar): importe `ChartFrame` de `./chart-frame`, `BarChart` de `../bar-chart/bar-chart`, `DonutChart` de `../donut-chart/donut-chart`, `mockResizeObserver` e `restoreResizeObserver` de `../test/chart`, `axe` de `vitest-axe`, `userEvent`, `render`, `screen` e `within` da Testing Library, e `readFileSync`/`join` para o CSS (`const css = readFileSync(join(import.meta.dirname, 'chart-frame.module.css'), 'utf8')`). `beforeEach(() => { mockResizeObserver(480); })` e `afterEach(() => { restoreResizeObserver(); vi.restoreAllMocks(); })`. Dados fixos: `type Row = { day: string; a: number; b: number; c: number }`; `DATA` com 4 linhas (`seg` 12/5/8, `ter` 9/7/4, `qua` 14/3/6, `qui` 6/9/10); `SERIES` com `{ key: 'a', name: 'Revisão' }`, `{ key: 'b', name: 'Retrabalho' }`, `{ key: 'c', name: 'Novo' }` (tipadas `as const` ou `ChartSeries<'a' | 'b' | 'c'>[]`); `COLUMNS` com `day`/`Dia`, `a`/`Revisão`, `b`/`Retrabalho`, `c`/`Novo` e `value` lendo o campo. Uma função `renderFrame(props?)` renderiza `<ChartFrame title="Tarefas por dia" description="Semana de 30/11 a 03/12" series={SERIES} data={DATA} columns={COLUMNS} {...props}>{({ hiddenKeys }) => <BarChart aria-label="Tarefas por dia" data={props?.data ?? DATA} series={props?.series ?? SERIES} x={(d) => d.day} value={(d, k) => d[k]} layout="grouped" hiddenKeys={hiddenKeys} />}</ChartFrame>`. Testes:
   - `it('has no axe violations in the chart and the table views')` (RNF-05): `axe(container)` sem violações; clique em `Ver tabela`; `axe(container)` de novo sem violações.
   - `it('shows the title and the description in the caption')` (RF-18): `getByRole('figure', { name: /Tarefas por dia/ })` existe e contém os textos `Tarefas por dia` e `Semana de 30/11 a 03/12`.
   - `it('keeps the series colors when a series is hidden and values are reordered')` (CT-07, RN-01): clique no botão `Revisão` da legenda; `rerender` com os valores trocados entre as séries (`seg` 1/9/5, `ter` 2/8/6, `qua` 3/7/4, `qui` 4/6/3); nenhuma marca `[data-series="a"]`; toda `[data-series="b"]` tem `style.fill` igual a `var(--chart-2)` e toda `[data-series="c"]`, `var(--chart-3)`, com 4 marcas em cada.
   - `it('toggles a series with the mouse and the keyboard')` (CT-15): o botão `Retrabalho` da lista `Legenda` começa com `aria-pressed="true"`; `user.click` deixa `false` e tira as marcas `[data-series="b"]`; `user.tab()` até o botão (ou `focus()`) e `user.keyboard('{Enter}')` volta a `true` e as marcas voltam; `user.keyboard(' ')` deixa `false` de novo.
   - `it('removes a hidden slice and its value from the donut total')` (CT-15): `ChartFrame` com `series={CATEGORIES}` (`pix` "Pix", `card` "Cartão", `cash` "Dinheiro") e `data` `[{ k: 'pix', v: 1200 }, { k: 'card', v: 300 }, { k: 'cash', v: 500 }]`, filho `<DonutChart aria-label="Pagamentos" data={...} categories={CATEGORIES} category={(d) => d.k} value={(d) => d.v} hiddenKeys={hiddenKeys} />`; o grupo `Pagamentos` mostra o texto `2.000`; clique no botão `Cartão` da legenda; o grupo mostra `1.700`, não mostra `2.000` e não tem `[data-series="card"]`.
   - `it('switches between the chart and the table')` (CT-17): clique em `Ver tabela`; `getByRole('table', { name: 'Tarefas por dia' })` existe, `getAllByRole('columnheader')` tem os nomes `Dia`, `Revisão`, `Retrabalho`, `Novo`, há 5 `row` (cabeçalho e 4 linhas) e a linha `seg` tem as células `seg`, `12`, `5`, `8`; o grupo `Tarefas por dia` (SVG) sumiu; o botão agora se chama `Ver gráfico`; clique nele; a tabela some e o grupo volta, com o botão `Ver tabela`. O botão tem `aria-controls` igual ao `id` da área que troca.
   - `it('formats table numbers with the column format')` (CT-17, RF-21): coluna `a` com `format: (v) => String(v) + ' h'` mostra `12 h` na tabela; um valor `1234.5` sem `format` aparece como `1.234,5`.
   - `it('warns when a chart with two series is used outside a frame')` (CT-17, RF-18): `const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)`; `render(<BarChart aria-label="Avulso" data={DATA} series={SERIES.slice(0, 2)} x={(d) => d.day} value={(d, k) => d[k]} />)`; nenhum `list` com nome `Legenda`; `warn` chamado com um texto que contém `BarChart` e `ChartFrame`; `warn.mockClear()`; `renderFrame()` não chama `warn`.
   - `it('shows the empty state with the legend when every series is hidden')` (CB-01): clique nos três botões da legenda; aparece o texto `Sem dados para mostrar`; nenhum `group` com nome `Tarefas por dia`; a lista `Legenda` continua com os três botões em `aria-pressed="false"`; clique em `Novo` volta o gráfico só com as marcas `[data-series="c"]`.
   - `it('shows the empty state when there is no data')` (FA-04, CB-01): `renderFrame({ data: [] })` mostra `Sem dados para mostrar`, sem `group` e sem o botão `Ver tabela`.
   - `it('has no legend with a single series')` (CB-03): `renderFrame({ series: SERIES.slice(0, 1) })` não tem `list` com nome `Legenda`, mostra o título e o botão `Ver tabela`.
   - `it('works uncontrolled and reports changes')` (RF-16): com `onHiddenKeysChange={spy}` e sem `hiddenKeys`, clique em `Novo` chama `spy` com `['c']` e o botão fica `aria-pressed="false"`.
   - `it('follows the hidden keys of a controlled frame')` (RF-16): com `hiddenKeys={['a']}` e `onHiddenKeysChange={spy}`, `Revisão` começa `false`; clique em `Retrabalho` chama `spy` com `['a', 'b']` e o botão continua `aria-pressed="true"` (o produto não atualizou a prop); `rerender` com `hiddenKeys={['a', 'b']}` deixa `false` e tira as marcas `b`.
   - `it('accepts other labels')` (RF-21): `labels={{ showTable: 'Show table', showChart: 'Show chart', legend: 'Legend', empty: 'Nothing here' }}` mostra o botão `Show table`, a lista `Legend` e, com as três séries desligadas, `Nothing here`; depois de `Show table`, o botão `Show chart`.
   - `it('passes className, style, data attributes and ref to the figure')`: o elemento é uma `FIGURE` com a classe `extra`, `data-testid`, `style` e o `ref`.
   - `it('uses motion tokens and stops motion when reduced')` (RNF-06): toda declaração `transition` ou `animation` do CSS usa `var(--motion-` e nenhum número com `ms`; o CSS tem o bloco `@media (prefers-reduced-motion: reduce)` com `transition: none`.
   - `it('colors text only with text tokens')` (RNF-08, RNF-04): o CSS não contém `--chart-`; toda declaração `color:` do CSS é `var(--text)` ou `var(--text-muted)`; no DOM renderizado, nenhum elemento de texto (`figcaption`, `th`, `td`, `text`) tem `style.color` ou `style.fill` com `--chart-`.
   Confira: `pnpm vitest run src/chart-frame` falha porque `./chart-frame` e `./chart-frame.utils` não existem.
3. `src/chart-frame/chart-frame.types.ts` (criar), com JSDoc em pt-br em cada prop:
   - `export interface ChartFrameColumn<D> { key: string; header: string; value: (d: D) => string | number; format?: (v: number) => string }`.
   - `export interface ChartFrameProps<D, K extends string> extends Omit<ComponentPropsWithRef<'figure'>, 'children' | 'title'>` com `title: string`, `description?: string`, `series: readonly ChartSeries<K>[]`, `data: readonly D[]`, `columns: readonly ChartFrameColumn<D>[]`, `hiddenKeys?: readonly K[]`, `onHiddenKeysChange?: (keys: readonly K[]) => void`, `children: (state: { hiddenKeys: readonly K[] }) => ReactNode` e `labels?: Partial<ChartLabels>` (contrato da spec; `ChartSeries` e `ChartLabels` de `../chart-core/chart-core.types`). JSDoc: `title` nomeia o quadro e a tabela; a legenda aparece só com duas ou mais séries; com `hiddenKeys`, o quadro é controlado.
   - `export interface ChartFrameTableProps<D> { title: string; data: readonly D[]; columns: readonly ChartFrameColumn<D>[]; formatValue: (v: number) => string; id?: string }`.
4. `src/chart-frame/chart-frame.constants.ts` (criar): `export const FRAME_CONTEXT_VALUE = { inFrame: true } as const;` (valor estável, para o `Provider` não mudar a cada render).
5. `src/chart-frame/chart-frame.utils.ts` (criar), funções puras:
   - `export function toggleKeys<K extends string>(hidden: readonly K[], keys: readonly K[]): K[]`: se todas as `keys` estão em `hidden`, devolve `hidden` sem elas; senão, `hidden` mais as que faltam, sem repetir, na ordem.
   - `export function allSeriesHidden<K extends string>(series: readonly ChartSeries<K>[], hidden: readonly K[]): boolean`: `series.length > 0 && series.every((s) => hidden.includes(s.key))`.
   - `export function formatCell<D>(column: ChartFrameColumn<D>, d: D, formatValue: (v: number) => string): string`: com número, `(column.format ?? formatValue)(v)`; com texto, o próprio texto.
   - `export function isNumericColumn<D>(column: ChartFrameColumn<D>, data: readonly D[]): boolean`: `data.length > 0 && typeof column.value(data[0]) === 'number'` (com `noUncheckedIndexedAccess`, confira `data[0]` antes).
6. `src/chart-frame/use-chart-frame.ts` (criar): `export function useHiddenKeys<K extends string>(controlled: readonly K[] | undefined, onChange: ((keys: readonly K[]) => void) | undefined): [readonly K[], (keys: readonly K[]) => void]`: `useState<readonly K[]>([])` para o modo não controlado; `hiddenKeys = controlled ?? internal`; `toggle(keys)` calcula `next = toggleKeys(hiddenKeys, keys)`, chama `onChange?.(next)` e, só sem `controlled`, grava `next` no estado. Use `useCallback` com as dependências certas (o ESLint `react-hooks` confere).
7. `src/chart-frame/chart-frame-table.tsx` (criar): `export function ChartFrameTable<D>({ title, data, columns, formatValue, id }: ChartFrameTableProps<D>)` devolve `<div className={styles.tableWrap} role="region" aria-label={title} tabIndex={0} id={id}><table className={styles.table}><caption className={styles.srOnly}>{title}</caption><thead><tr>{columns.map((c) => <th key={c.key} scope="col" data-numeric={isNumericColumn(c, data) || undefined}>{c.header}</th>)}</tr></thead><tbody>{data.map((d, i) => <tr key={i}>{columns.map((c) => <td key={c.key} data-numeric={...}>{formatCell(c, d, formatValue)}</td>)}</tr>)}</tbody></table></div>`. O `region` com `tabIndex` deixa a tabela larga rolar pelo teclado a 360 px. Se o ESLint recusar a chave pelo índice, use `` `${String(i)}` `` com um comentário de que as linhas não têm chave própria e não são reordenadas.
8. `src/chart-frame/chart-frame.tsx` (criar): `export function ChartFrame<D, K extends string>({ title, description, series, data, columns, hiddenKeys: controlled, onHiddenKeysChange, children, labels, className, ...rest }: ChartFrameProps<D, K>)`:
   - `const texts = { ...DEFAULT_CHART_LABELS, ...labels };`, `const formatValue = useMemo(() => defaultFormatValue(), []);`, `const [hiddenKeys, toggle] = useHiddenKeys(controlled, onHiddenKeysChange);`, `const [view, setView] = useState<'chart' | 'table'>('chart');`, `const contentId = useId();`.
   - `const empty = data.length === 0;` e `const showEmpty = empty || (view === 'chart' && allSeriesHidden(series, hiddenKeys));`.
   - JSX: `<figure {...rest} data-view={view} className={[styles.root, className].filter(Boolean).join(' ')}>` com `<figcaption className={styles.caption}><span className={styles.title}>{title}</span>{description ? <span className={styles.description}>{description}</span> : null}</figcaption>`; depois `<div className={styles.toolbar}>` com `{series.length >= 2 ? <ChartLegend className={styles.legend} series={series} hiddenKeys={hiddenKeys} onToggle={toggle} labels={texts} /> : null}` e `{empty ? null : <Button variant="ghost" className={styles.toggle} aria-controls={contentId} onClick={() => { setView(view === 'chart' ? 'table' : 'chart'); }}>{view === 'chart' ? texts.showTable : texts.showChart}</Button>}`; depois `<div id={contentId} className={styles.content}>` com, nesta ordem: `showEmpty` → `<EmptyState title={texts.empty} description="" />`; `view === 'table'` → `<ChartFrameTable title={title} data={data} columns={columns} formatValue={formatValue} />`; senão `<ChartFrameContext.Provider value={FRAME_CONTEXT_VALUE}>{children({ hiddenKeys })}</ChartFrameContext.Provider>`.
   - Reexporte `export type { ChartFrameProps, ChartFrameColumn } from './chart-frame.types';`.
   - Sem `aria-pressed` no botão de alternância: o texto já diz o que ele faz (decisão D-03 do técnico). Confira: `pnpm vitest run src/chart-frame` com só os testes de CSS falhando.
9. `src/chart-frame/chart-frame.module.css` (criar), só com tokens:
   - `.root { margin: 0; min-width: 0; display: flex; flex-direction: column; gap: calc(var(--space) * 3); padding: calc(var(--space) * 4); border: calc(var(--space) / 4) solid var(--border); border-radius: var(--radius-lg); background: var(--surface); color: var(--text); font-family: var(--font-body); }`
   - `.caption { display: flex; flex-direction: column; gap: var(--space); }`; `.title { color: var(--text); font-family: var(--font-display); font-size: var(--font-size-md); font-weight: var(--font-weight-semibold); line-height: var(--line-height-tight); }`; `.description { color: var(--text-muted); font-size: var(--font-size-sm); }`.
   - `.toolbar { display: flex; flex-wrap: wrap; align-items: flex-start; gap: calc(var(--space) * 3); }`; `.legend { flex: 1 1 auto; min-width: 0; }`; `.toggle { margin-inline-start: auto; }`; `.content { min-width: 0; }`.
   - `.tableWrap { overflow-x: auto; border-radius: var(--radius-md); }` e `.tableWrap:focus-visible { outline: calc(var(--space) / 2) solid var(--primary); outline-offset: calc(var(--space) / 2); }`.
   - `.table { width: 100%; border-collapse: collapse; color: var(--text); font-size: var(--font-size-sm); font-variant-numeric: tabular-nums; }`; `.table th { color: var(--text-muted); font-weight: var(--font-weight-semibold); text-align: start; }`; `.table th, .table td { padding: calc(var(--space) * 2) calc(var(--space) * 3); border-bottom: calc(var(--space) / 4) solid var(--border); }`; `.table [data-numeric] { text-align: end; }`; `.table tbody tr { transition: background-color var(--motion-fast) var(--motion-ease-standard); }`; `.table tbody tr:hover { background: var(--surface-hover); }`.
   - `.srOnly` igual ao de `src/period-field/period-field.module.css`.
   - `@media (prefers-reduced-motion: reduce) { .table tbody tr { transition: none; } }`.
   Confira: `pnpm vitest run src/chart-frame` passa inteiro.
10. Rode `pnpm exec prettier --write src/chart-frame` e os seis primeiros comandos do bloco da Verificação (testes, `tsc`, ESLint, Prettier, cores literais e limite de linhas). Confira: todos com código 0.
11. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas. Confira: `node -e 'const n = ["chart-legend", "bar-chart"].map((p) => require("./vostok/work/tasks/SPEC-007/figma/" + p + ".json").name); console.log(n.join(" "))'` imprime `ChartLegend BarChart`; com erro, **pare** e avise que a TASK-05 ou a TASK-07 não gravou a leitura de volta.
12. Figma, página `0:1` "Fundamentos e componentes", seção `Gráficos` (criar): com `use_figma`, `figma.setCurrentPageAsync` na página (o `loadAllPagesAsync` não funciona no conector), ache a seção `Gráficos` pelo nome e crie o `COMPONENT` simples `ChartFrame` à direita do último nó dela, sem sobrepor. Estrutura em auto-layout vertical, largura fixa de 480, espelhando o JSX e o CSS do passo 9 pela tabela de tradução da SPEC-005 TASK-12 (passo 5):
    - raiz: padding `space/4`, gap `space/3`, preenchimento `color/surface`, traço `color/border` com largura 1, raio `radius/lg`;
    - `caption` (vertical, gap `space/1`): texto `Tarefas por dia` no estilo `display-semibold/md` com `color/text`, e `Semana de 30/11 a 03/12` no estilo `body/sm` com `color/text-muted`;
    - `toolbar` (horizontal, quebra de linha, gap `space/3`): uma instância de `ChartLegend` (o componente da TASK-05) e uma instância de `Button` na variante `variant=ghost, size=md, state=default` com o texto `Ver tabela`;
    - `content`: uma instância de `BarChart` na variante `orientation=vertical, layout=grouped`.
    Nenhum preenchimento, traço, raio, padding, gap ou texto sem variável ou estilo (largura de traço fica número). Descrição com duas linhas: `@ishtar-sink/vega · ChartFrame` e `src/chart-frame/`. Tire `get_screenshot` do componente e compare com o print do passo 16; corrija a diferença. Confira: `get_metadata` da seção `Gráficos` lista `ChartFrame`.
13. `vostok/work/tasks/SPEC-007/figma/chart-frame.json` (criar): rode com `use_figma` o script abaixo, mudando só a forma de devolver o valor se a `figma-use` exigir, e grave o JSON devolvido, sem edição. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-007/figma/chart-frame.json"); console.log(c.name, c.type, c.unbound, c.instancias.join(","))'` imprime `ChartFrame COMPONENT 0 BarChart,Button,ChartLegend` (podem aparecer outros nomes de instâncias internas, como ícones).

    ```js
    const NOME = "ChartFrame";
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
    if (!c) return JSON.stringify({ name: NOME, faltando: true });
    const instancias = new Set();
    for (const i of c.findAll((n) => n.type === "INSTANCE")) {
      const m = await i.getMainComponentAsync();
      if (m) instancias.add(m.parent && m.parent.type === "COMPONENT_SET" ? m.parent.name : m.name);
    }
    return JSON.stringify({
      name: c.name, id: c.id, type: c.type, description: c.description,
      secao: c.parent && c.parent.type === "SECTION" ? c.parent.name : null,
      variants: c.type === "COMPONENT_SET" ? c.children.map((v) => v.name) : [],
      unbound: c.type === "COMPONENT_SET" ? c.children.reduce((s, v) => s + conta(v), 0) : conta(c),
      instancias: [...instancias].sort(),
      assinatura: assinatura(c),
    });
    ```
14. `docs/figma.md` (alterar): no fim da tabela da seção `## Componentes`, acrescente `| ChartFrame | 5 | <id> | em dia |`, com o `id` de `chart-frame.json`, sem crases. Não mude as outras linhas nem as outras seções. Confira: `grep -c '^| ChartFrame | 5 | ' docs/figma.md` imprime `1`.
15. `docs/figma-retrato.json` (alterar): acrescente em `componentes` a entrada `{ "nome": "ChartFrame", "no": "<id>", "variantes": 1, "assinatura": "<assinatura>" }` com os valores de `chart-frame.json`, reordene `componentes` por `nome` com `localeCompare`, troque `gerado_em` pela data de `date +%F` e grave com `JSON.stringify(r, null, 2)` mais a quebra de linha final; depois `pnpm exec prettier --write docs/figma-retrato.json`. Confira: o comando `figma-chart-frame.txt` da Verificação termina com código 0.
16. Rode o bloco da Verificação inteiro e o comando do print `chart-frame-360.png` com `VOSTOK_EVIDENCE` apontando para uma pasta temporária; abra a imagem e confira, nos dois temas a 360 px, o quadro com o gráfico, o quadro com a tabela e o quadro vazio com a legenda. Se a legenda e o botão não couberem na mesma linha, o botão desce para a linha de baixo, alinhado à direita, sem rolagem horizontal da página. Confira: Verificação com código 0 e a imagem sem texto cortado.
17. Evidência manual (gerar): tire `get_screenshot` do componente `ChartFrame` no Figma e anexe como `chart-frame-figma.png`. Confira: a imagem mostra o título, a legenda, o botão `Ver tabela` e o gráfico de barras agrupadas.
