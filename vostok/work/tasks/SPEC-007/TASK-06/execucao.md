### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-14, RF-15, RF-19, RF-21, RF-25, RN-04, RNF-04, RNF-05, RNF-06, RNF-08, CT-14, "Contratos e interfaces")
- `vostok/work/tasks/SPEC-007/TASK-06/tecnico.md`
- `src/chart-core/chart-core.types.ts` (`ColorSlot`, `ChartLabels`), `src/chart-core/chart-core.constants.ts` (`DEFAULT_CHART_LABELS`), `src/chart-core/series.utils.ts` (`seriesColor`), `src/chart-core/path.utils.ts` (`linePath`), `src/chart-core/format.utils.ts` (`defaultFormatValue`), criados pela TASK-03
- `src/icons/icon.tsx` (`createIcon`), `src/icons/icon.types.ts` (`IconProps`, `size` 16, 20 ou 24) e `src/icons/interface-icons.tsx` (`MinusIcon`)
- `src/connection-status/connection-status.constants.ts` (mapa de estado para ícone) e `src/connection-status/connection-status.tsx` (ícone com `size={16}`)
- `src/card/card.module.css` (caixa com borda, raio e sombra só com tokens)
- `src/progress-bar/progress-bar.test.tsx` (leitura do `*.module.css` com `readFileSync(join(import.meta.dirname, ...))`)
- `src/focus-header/focus-header.test.tsx` (teste `passes className, style, data attributes and ref to the header`)
- `src/theme/tokens.css` (`--surface`, `--border`, `--text`, `--text-muted`, `--shadow-sm`, `--radius-lg`, `--font-display`, `--font-size-xxl`, `--font-size-sm`, `--font-weight-bold`, `--font-weight-semibold`, `--line-height-tight`)
- `docs/figma.md` (tabela "## Componentes", já com as linhas da TASK-05)
- `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-007/TASK-05/execucao.md` (passos 11 a 16: seção "Gráficos", tradução CSS → variáveis e script de leitura de volta)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução CSS → variáveis e instâncias)

### Mudar

- `src/sparkline/sparkline.types.ts` (criar): `SparklineProps`, com JSDoc em pt-br (RF-15).
- `src/sparkline/sparkline.constants.ts` (criar): medidas do `viewBox` e a posição de cor padrão (RF-15).
- `src/sparkline/sparkline.utils.ts` (criar): `TrendDirection`, `directionOf` e `sparkPoints`, funções puras (RF-15, RF-14).
- `src/sparkline/sparkline.tsx` (criar): `Sparkline`, SVG `role="img"` com a linha, o último ponto marcado e o nome com a tendência e o último valor (RF-15, RF-19, RF-21).
- `src/sparkline/sparkline.module.css` (criar): largura do contêiner, traço sem escala e sem movimento (RF-15, RNF-06).
- `src/sparkline/sparkline.test.tsx` (criar): testes do componente (RF-15, RF-19, RNF-05, RNF-06, RNF-08).
- `src/sparkline/sparkline.utils.test.ts` (criar): testes de `sparkPoints` e `directionOf` (RF-15).
- `src/stat-card/stat-card.types.ts` (criar): `StatCardProps`, com JSDoc em pt-br (RF-14).
- `src/stat-card/stat-card.constants.ts` (criar): ícones internos de alta e queda e o mapa de direção para ícone (RF-14, RN-04).
- `src/stat-card/stat-card.utils.ts` (criar): `describeDelta`, o texto e a direção da variação (RF-14, RN-04).
- `src/stat-card/stat-card.tsx` (criar): `StatCard` com rótulo, valor, variação com ícone e texto e o `Sparkline` opcional (RF-14).
- `src/stat-card/stat-card.module.css` (criar): cartão só com tokens, variação em `--text-muted` (RN-04, RNF-08).
- `src/stat-card/stat-card.test.tsx` (criar): testes do cartão com variação positiva, negativa e nula e com tendência (CT-14, RNF-05, RNF-06, RNF-08).
- `vostok/work/tasks/SPEC-007/figma/sparkline.json` (criar): leitura de volta do `Sparkline` no Figma (RF-25).
- `vostok/work/tasks/SPEC-007/figma/stat-card.json` (criar): leitura de volta do `StatCard` no Figma (RF-25).
- `docs/figma.md` (alterar): linhas `Sparkline` e `StatCard` do lote 5 na tabela "## Componentes" (RF-25).
- `docs/figma-retrato.json` (alterar): entradas `Sparkline` e `StatCard` e `gerado_em` do dia (RF-25).

### Passos

1. `src/sparkline/sparkline.utils.test.ts` (criar): importe `sparkPoints` e `directionOf` de `./sparkline.utils`. Testes:
   - `it('spreads the points across the width')`: `sparkPoints([0, 10])` é `[{ x: 0, y: 22 }, { x: 100, y: 2 }]`; `sparkPoints([0, 5, 10])[1]` é `{ x: 50, y: 12 }`.
   - `it('draws a flat line for equal values')`: em `sparkPoints([4, 4, 4])`, todo `y` é `12`.
   - `it('centers a single point')`: `sparkPoints([7])` é `[{ x: 50, y: 12 }]`.
   - `it('returns no points without data')`: `sparkPoints([])` é `[]`.
   - `it('gives the direction of a change')`: `directionOf(2)` é `'increase'`, `directionOf(-0.5)` é `'decrease'`, `directionOf(0)` é `'noChange'`.
   Confira: `pnpm vitest run src/sparkline` falha porque `./sparkline.utils` não existe.
2. `src/sparkline/sparkline.test.tsx` (criar): importe `Sparkline` de `./sparkline` e `userEvent`; `const css = readFileSync(join(import.meta.dirname, 'sparkline.module.css'), 'utf8')`. Testes:
   - `it('has no axe violations')`: `label="Sessões"`, `data={[3, 5, 8]}`.
   - `it('names the trend and the last value')` (RF-15, RF-19): `getByRole('img', { name: 'Sessões: Alta, último valor 8' })`.
   - `it('names a decrease and no change')` (RF-15): `[8, 5, 3]` dá `Sessões: Queda, último valor 3`; `[4, 9, 4]` dá `Sessões: Estável, último valor 4`.
   - `it('formats the last value with formatValue')` (RF-21): `[1000, 1234.5]` dá `último valor 1.234,5`; com `formatValue={(v) => String(v) + ' ms'}`, `último valor 1234.5 ms`.
   - `it('accepts other labels')` (RF-21): `labels={{ increase: 'Up' }}` dá `Sessões: Up, último valor 8`.
   - `it('lets the product name the chart')`: com `aria-label="Sessions trending up"`, o `img` tem esse nome.
   - `it('draws the line with the series color')` (RF-07): o `path[data-line]` tem `style` com `stroke: var(--chart-1)`; com `colorSlot={3}`, `var(--chart-3)`; o `[data-last]` tem a mesma cor.
   - `it('marks the last point')` (RF-15): para `[3, 5, 8]`, `[data-last]` tem `d="M100,2h0"`.
   - `it('draws without axes or text')` (RF-15, RNF-08): o `container` não tem `text`, `line` nem `g[aria-hidden]`.
   - `it('stretches to the container width')` (RF-15): o `svg` tem `viewBox="0 0 100 24"` e `preserveAspectRatio="none"`; o bloco `.root` do `css` tem `width: 100%`.
   - `it('has no tab stop')` (RF-19): nenhum `[tabindex]`; depois de `user.tab()`, `document.body` tem o foco.
   - `it('renders nothing without data')`: `data={[]}` deixa o `container` vazio.
   - `it('passes className, style, data attributes and ref to the svg')`: `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="tendencia"` e `ref` (`createRef<SVGSVGElement>()`) chegam ao `svg`, que mantém `role="img"`.
   - `it('has no motion')` (RNF-06): `css` não contém `transition` nem `animation`.
   - `it('uses token measures and no series color in the stylesheet')` (RNF-04, RNF-08): `css` não contém `--chart-`; os `stroke-width` usam `var(--space)`.
   Confira: `pnpm vitest run src/sparkline` falha porque `./sparkline` e `./sparkline.utils` não existem.
3. `src/stat-card/stat-card.test.tsx` (criar): importe `StatCard` de `./stat-card` e `userEvent`; `const css = readFileSync(join(import.meta.dirname, 'stat-card.module.css'), 'utf8')`. Testes:
   - `it('has no axe violations')`: `label="Sessões"`, `value={1234}`, `delta={12}`, `trend={[3, 5, 8]}`.
   - `it('shows the label and the formatted value')` (RF-14): `Sessões` e `1.234`.
   - `it('shows an increase with an icon and the direction text')` (CT-14, RN-04): `delta={12}` mostra `Alta 12`; o elemento `[data-direction="increase"]` contém um `svg.lucide-trending-up` com `aria-hidden="true"`.
   - `it('shows a decrease with an icon and the direction text')` (CT-14, RN-04): `delta={-3}` mostra `Queda 3` e `[data-direction="decrease"] svg.lucide-trending-down`.
   - `it('shows no change with an icon and the direction text')` (CT-14, RN-04): `delta={0}` mostra `Estável` (sem número) e `[data-direction="noChange"] svg.lucide-minus`.
   - `it('hides the variation without delta')`: sem `delta`, não há `[data-direction]`.
   - `it('formats the delta with formatDelta or formatValue')` (RF-21): `formatDelta={(v) => new Intl.NumberFormat('pt-BR').format(v) + '%'}` e `delta={12.5}` mostram `Alta 12,5%`; sem `formatDelta` e com `formatValue={(v) => String(v) + ' h'}`, `value={3}` e `delta={-1}` mostram `3 h` e `Queda 1 h`.
   - `it('accepts other labels')` (RF-21): `labels={{ increase: 'Up', noChange: 'Flat' }}` mostra `Up 12` com `delta={12}` e `Flat` com `delta={0}`.
   - `it('shows the sparkline of the trend')` (CT-14, RF-14): `trend={[3, 5, 8]}` dá `getByRole('img', { name: 'Sessões: Alta, último valor 8' })`; sem `trend`, não há `img`.
   - `it('has no tab stop')` (RF-19): nenhum `[tabindex]`; depois de `user.tab()`, `document.body` tem o foco.
   - `it('never relies on status colors')` (RN-04): `css` não contém `--success`, `--danger`, `--warning` nem `--info`; o bloco `.delta` tem `color: var(--text-muted)`.
   - `it('passes className, style, data attributes and ref to the root')`: `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="cartao"` e `ref` chegam ao `div` raiz.
   - `it('has no motion')` (RNF-06): `css` não contém `transition` nem `animation`.
   - `it('colors text only with text tokens')` (RNF-08): `css` não contém `--chart-`; todo `color:` do `css` é `var(--text)` ou `var(--text-muted)`.
   Confira: `pnpm vitest run src/stat-card` falha porque `./stat-card` não existe.
4. `src/sparkline/sparkline.types.ts` (criar): `export interface SparklineProps extends Omit<ComponentPropsWithRef<'svg'>, 'children' | 'role'> { data: readonly number[]; label: string; colorSlot?: ColorSlot; formatValue?: (v: number) => string; labels?: Partial<ChartLabels> }`, com `ColorSlot` e `ChartLabels` de `../chart-core/chart-core.types` e JSDoc em pt-br (`label`: o que a série mede, início do nome acessível; `colorSlot`: posição da cor, padrão 1; `formatValue`: padrão `Intl.NumberFormat('pt-BR')`; um `aria-label` passado pelo produto substitui o nome montado).
5. `src/sparkline/sparkline.constants.ts` (criar): `export const VIEWBOX_WIDTH = 100;`, `export const VIEWBOX_HEIGHT = 24;`, `export const VIEWBOX_PADDING = 2;`, `export const DEFAULT_SPARKLINE_SLOT = 1;` e `export const LAST_VALUE_TEXT = 'último valor';`.
6. `src/sparkline/sparkline.utils.ts` (criar): `export type TrendDirection = 'increase' | 'decrease' | 'noChange';`; `export function directionOf(change: number): TrendDirection` (`> 0` alta, `< 0` queda, senão estável); `export function sparkPoints(data: readonly number[]): { x: number; y: number }[]`: sem dados, `[]`; `x = n === 1 ? VIEWBOX_WIDTH / 2 : (i * VIEWBOX_WIDTH) / (n - 1)`; com `max === min`, `y = VIEWBOX_HEIGHT / 2`; senão `y = VIEWBOX_HEIGHT - VIEWBOX_PADDING - ((v - min) / (max - min)) * (VIEWBOX_HEIGHT - 2 * VIEWBOX_PADDING)`. Confira: `pnpm vitest run src/sparkline/sparkline.utils.test.ts` passa.
7. `src/sparkline/sparkline.tsx` (criar): `export function Sparkline({ data, label, colorSlot = DEFAULT_SPARKLINE_SLOT, formatValue, labels, className, ...rest }: SparklineProps)`:
   - `const texts = { ...DEFAULT_CHART_LABELS, ...labels };`, `const format = formatValue ?? defaultFormatValue();`, `const points = sparkPoints(data);`, `const last = points.at(-1);`, `const first = data[0];`, `const lastValue = data.at(-1);`; em seguida `if (last === undefined || first === undefined || lastValue === undefined) return null;` (cobre a lista vazia, sem `!`); depois `const trend = texts[directionOf(lastValue - first)];` e `const stroke = seriesColor(colorSlot);`.
   - JSX: `<svg aria-label={`${label}: ${trend}, ${LAST_VALUE_TEXT} ${format(lastValue)}`} {...rest} role="img" viewBox={`0 0 ${String(VIEWBOX_WIDTH)} ${String(VIEWBOX_HEIGHT)}`} preserveAspectRatio="none" className={[styles.root, className].filter(Boolean).join(' ')}><path data-line className={styles.line} d={linePath(points)} style={{ stroke }} /><path data-last className={styles.end} d={`M${String(last.x)},${String(last.y)}h0`} style={{ stroke }} /></svg>` (o `aria-label` antes do `...rest` deixa o produto trocar o nome; o `role` depois, para nunca ser trocado).
   - Reexporte `export type { SparklineProps } from './sparkline.types';`.
8. `src/sparkline/sparkline.module.css` (criar), só com tokens, sem `transition` nem `animation`:
   - `.root { display: block; width: 100%; height: calc(var(--space) * 6); overflow: visible; }`
   - `.line { fill: none; stroke-width: calc(var(--space) / 2); stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }`
   - `.end { fill: none; stroke-width: calc(var(--space) * 1.5); stroke-linecap: round; vector-effect: non-scaling-stroke; }` (o subcaminho de comprimento zero com ponta redonda desenha um círculo que não se deforma com o `preserveAspectRatio="none"`).
   Confira: `pnpm vitest run src/sparkline` passa.
9. `src/stat-card/stat-card.types.ts` (criar): `export interface StatCardProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> { label: string; value: number; delta?: number; trend?: readonly number[]; formatValue?: (v: number) => string; formatDelta?: (v: number) => string; labels?: Partial<ChartLabels> }`, com JSDoc em pt-br (`delta`: variação já calculada pelo produto, positiva, negativa ou zero; `formatDelta` recebe o valor absoluto e tem como padrão o `formatValue`; `trend`: série do `Sparkline`, com o `label` do cartão como nome).
10. `src/stat-card/stat-card.constants.ts` (criar): `const TrendUpIcon = createIcon(TrendingUp, 'TrendUpIcon');` e `const TrendDownIcon = createIcon(TrendingDown, 'TrendDownIcon');` (`TrendingUp` e `TrendingDown` de `lucide-react`, `createIcon` de `../icons/icon`), e `export const DELTA_ICONS: Record<TrendDirection, typeof MinusIcon> = { increase: TrendUpIcon, decrease: TrendDownIcon, noChange: MinusIcon };` (`MinusIcon` de `../icons/interface-icons`; `TrendDirection` de `../sparkline/sparkline.utils`). Os dois ícones novos são internos: não entram em `src/icons/index.ts`.
11. `src/stat-card/stat-card.utils.ts` (criar): `export function describeDelta(delta: number, texts: ChartLabels, formatDelta: (v: number) => string): { direction: TrendDirection; text: string }`: `direction = directionOf(delta)`; `text` é `texts.noChange` quando estável e `` `${texts[direction]} ${formatDelta(Math.abs(delta))}` `` nos outros casos (RN-04: a direção sempre em texto).
12. `src/stat-card/stat-card.tsx` (criar): `export function StatCard({ label, value, delta, trend, formatValue, formatDelta, labels, className, ...rest }: StatCardProps)`:
    - `const texts = { ...DEFAULT_CHART_LABELS, ...labels };`, `const format = formatValue ?? defaultFormatValue();`, `const change = delta === undefined ? null : describeDelta(delta, texts, formatDelta ?? format);`, `const Icon = change ? DELTA_ICONS[change.direction] : null;`.
    - JSX: `<div {...rest} className={[styles.root, className].filter(Boolean).join(' ')}><p className={styles.label}>{label}</p><p className={styles.value}>{format(value)}</p>{change && Icon ? (<p className={styles.delta} data-direction={change.direction}><Icon size={16} className={styles.icon} /><span>{change.text}</span></p>) : null}{trend && trend.length > 0 ? (<Sparkline className={styles.trend} data={trend} label={label} formatValue={format} labels={labels} />) : null}</div>`. Sem `tabIndex` nem cor de estado.
    - Reexporte `export type { StatCardProps } from './stat-card.types';`.
13. `src/stat-card/stat-card.module.css` (criar), só com tokens, sem `transition` nem `animation`:
    - `.root { display: grid; gap: var(--s2); min-width: 0; padding: var(--s5); border: calc(var(--space) / 4) solid var(--border); border-radius: var(--radius-lg); background: var(--surface); box-shadow: var(--shadow-sm); color: var(--text); font-family: var(--font-body); }`
    - `.label { margin: 0; color: var(--text-muted); font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); }`
    - `.value { margin: 0; color: var(--text); font-family: var(--font-display); font-size: var(--font-size-xxl); font-weight: var(--font-weight-bold); line-height: var(--line-height-tight); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }`
    - `.delta { display: inline-flex; align-items: center; gap: var(--s1); margin: 0; color: var(--text-muted); font-size: var(--font-size-sm); }`
    - `.icon { flex: none; }`
    - `.root .trend { height: calc(var(--space) * 8); }`
    Confira: `pnpm vitest run src/sparkline src/stat-card` passa.
14. Rode `pnpm exec prettier --write src/sparkline src/stat-card` e depois os seis primeiros comandos da Verificação (até o limite de 200 linhas). Confira: todos terminam com código 0.
15. Figma (ler): confira que a TASK-05 terminou a parte do Figma: `grep -cE '^\| Chart(Tooltip|Legend) \| 5 \| ' docs/figma.md` imprime `2` e `grep -o 'chart/[1-8]' vostok/work/tasks/SPEC-007/figma/variaveis-chart.json | sort -u | wc -l` imprime `8`; com outro número, **pare** e avise que a TASK-04 ou a TASK-05 não terminou. Antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`; entre na página com `await figma.setCurrentPageAsync(figma.root.children.find((p) => p.id === '0:1'))`. Confira: `get_metadata` da página mostra a seção `Gráficos`.
16. Figma, seção `Gráficos` (criar): monte o `Sparkline` e depois o `StatCard`, à direita do último nó da seção, com 80 px entre eles, cada um como `COMPONENT` simples (sem `orientation`, `layout` nem `variant`), com a tradução CSS → variáveis do passo 13 da TASK-05 (`var(--chart-N)` → `chart/N`, `var(--<cor>)` → `color/<cor>`, `var(--s<N>)` → `space/<N>`, `var(--radius-lg)` → `radius/lg`, `var(--shadow-sm)` → estilo de efeito `shadow-sm`; fonte do corpo semibold `sm` → `body-strong/sm`, corpo `sm` → `body/sm`, display bold `xxl` → `display/xxl`). Largura de traço e tamanho de ícone ficam como número.
    - `Sparkline`: frame de 120 × 32, sem preenchimento e sem auto-layout, `clipsContent = false`. Filhos: vetor `Linha` com `vectorPaths = [{ windingRule: 'NONE', data: 'M 0 29.33 L 20 22.67 L 40 26 L 60 16 L 80 19.33 L 100 9.33 L 120 2.67' }]` (dados de exemplo `[4, 6, 5, 8, 7, 10, 12]` pela fórmula do passo 6, escalados para 120 × 32), traço de 2 em `chart/1`, pontas e junções redondas, sem preenchimento, restrições `SCALE` nos dois eixos; elipse `Último` de 6 × 6 centrada em (120, 2,67), preenchimento `chart/1`, restrição horizontal `MAX` e vertical `SCALE`.
    - `StatCard`: auto-layout vertical, largura fixa 280, padding `space/5`, gap `space/2`, preenchimento `color/surface`, traço de 1 em `color/border`, raio `radius/lg`, efeito `shadow-sm`. Filhos, preenchendo a largura: texto `Sessões` (`body-strong/sm`, `color/text-muted`); texto `1.234` (`display/xxl`, `color/text`); frame `Variação` (auto-layout horizontal, gap `space/1`, alinhamento ao centro) com o ícone de alta de 16 × 16 e o texto `Alta 12%` (`body/sm`, `color/text-muted`); e uma instância do `Sparkline` com a largura preenchendo o cartão. O ícone de alta não existe no arquivo: crie-o com `figma.createNodeFromSvg` a partir da saída de `node -e 'const { renderToStaticMarkup } = require("react-dom/server"); const { createElement } = require("react"); const { TrendingUp } = require("lucide-react"); console.log(renderToStaticMarkup(createElement(TrendingUp, { size: 16, strokeWidth: 2 })))'`, tire o preenchimento do frame criado e ligue o traço de cada vetor a `color/text-muted`.
    - Descrição de cada componente com exatamente duas linhas: `@ishtar-sink/vega · Sparkline` e `src/sparkline/`; `@ishtar-sink/vega · StatCard` e `src/stat-card/`.
    - Tire `get_screenshot` de cada um e compare com o CSS dos passos 8 e 13; corrija a diferença antes de seguir.
    Confira: `get_metadata` da seção `Gráficos` lista `ChartTooltip`, `ChartLegend`, `Sparkline` e `StatCard`.
17. `vostok/work/tasks/SPEC-007/figma/sparkline.json` e `vostok/work/tasks/SPEC-007/figma/stat-card.json` (criar): rode com `use_figma` o script de leitura do passo 14 de `vostok/work/tasks/SPEC-007/TASK-05/execucao.md`, sem mudança além da primeira linha, uma vez com `const NOME = "Sparkline";` e outra com `const NOME = "StatCard";`, e grave cada JSON devolvido, sem edição, no arquivo da pasta. Confira: `node -e 'for (const p of ["sparkline", "stat-card"]) { const c = require("./vostok/work/tasks/SPEC-007/figma/" + p + ".json"); console.log(c.name, c.type, c.unbound, c.assinatura); }'` imprime `Sparkline COMPONENT 0 <8 hex>` e `StatCard COMPONENT 0 <8 hex>`.
18. `docs/figma.md` (alterar): no fim da tabela da seção `## Componentes` (depois da linha `| ChartLegend | 5 | ...`), acrescente `| Sparkline | 5 | <id> | em dia |` e `| StatCard | 5 | <id> | em dia |`, nessa ordem, com o `id` de cada JSON do passo 17, sem crases. Não mude as outras linhas. Confira: `grep -E '^\| (Sparkline|StatCard) \| 5 \| ' docs/figma.md` imprime as duas linhas.
19. `docs/figma-retrato.json` (alterar): rode o comando abaixo, que insere as duas entradas antes do primeiro nome maior pela `localeCompare`, sem reordenar o resto, e grava `gerado_em` com a data do dia. Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'const r = require("./docs/figma-retrato.json"); console.log(r.componentes.filter((c) => ["Sparkline", "StatCard"].includes(c.nome)).length)'` imprime `2`.

    ```bash
    HOJE=$(date +%F) node -e '
    const fs = require("fs");
    const f = "docs/figma-retrato.json";
    const r = JSON.parse(fs.readFileSync(f, "utf8"));
    for (const p of ["sparkline", "stat-card"]) {
      const c = JSON.parse(fs.readFileSync("vostok/work/tasks/SPEC-007/figma/" + p + ".json", "utf8"));
      r.componentes = r.componentes.filter((x) => x.nome !== c.name);
      const i = r.componentes.findIndex((x) => x.nome.localeCompare(c.name) > 0);
      r.componentes.splice(i < 0 ? r.componentes.length : i, 0, { nome: c.name, no: c.id, variantes: 1, assinatura: c.assinatura });
    }
    r.gerado_em = process.env.HOJE;
    fs.writeFileSync(f, JSON.stringify(r, null, 2) + "\n");
    '
    ```
20. Verificação (rodar): rode o bloco inteiro da Verificação. Se aparecer `faltando`, `variantes_diferentes`, `descricao_errada`, `fora_da_secao`, `mapa_faltando` ou `retrato_faltando`, corrija no Figma, em `docs/figma.md` ou em `docs/figma-retrato.json` e repita os passos 17 a 19; com `sem_variavel` maior que 0, ligue o valor solto e repita o passo 17. Uma linha `codigo_divergente` quer dizer que um tipo ganhou prop de variação: **pare** e avise. Confira: o bloco termina com código 0.
21. Evidência manual (gerar): tire `get_screenshot` do `Sparkline` e do `StatCard` na seção `Gráficos` e anexe a imagem como `cartao-tendencia-figma.png`. Confira: a imagem mostra o cartão com rótulo, valor, ícone de alta com o texto `Alta 12%` e a linha de tendência com o último ponto marcado.
