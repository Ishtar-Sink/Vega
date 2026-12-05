### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-07, RF-08, RF-12, RF-17, RF-19, RF-20, RF-21, RF-25, CT-08, CT-12, CB-04, RN-01, RN-02, RN-05, RNF-04, RNF-05, RNF-06, RNF-08, "Contratos e interfaces": `ScatterChartProps`)
- `vostok/work/tasks/SPEC-007/TASK-10/tecnico.md`
- `src/chart-core/chart-core.types.ts`, `src/chart-core/chart-core.constants.ts` (`ChartSeries`, `ChartLabels`, `ResolvedSeries`, `ResolvedPalette`, `DEFAULT_CHART_LABELS`, `OTHERS_KEY`, `OTHERS_COLOR`, `CHART_HEIGHT`, `CHART_MARGIN`)
- `src/chart-core/series.utils.ts` (`resolveSeries`), `src/chart-core/scale.utils.ts` (`niceDomain`, `linearScale`), `src/chart-core/format.utils.ts` (`defaultFormatValue`, `markLabel`)
- `src/chart-core/use-chart-width.ts`, `src/chart-core/use-chart-keyboard.ts`, `src/chart-core/chart-frame-context.ts` (`useChartFrameWarning`), `src/chart-core/chart-axis.tsx` (props de `ChartAxis` e o significado de `length`), `src/chart-core/chart-core.module.css` (classes `mark` e `dimmed`)
- `src/test/chart.ts` (`mockResizeObserver`, `restoreResizeObserver`)
- `src/chart-tooltip/chart-tooltip.types.ts` e `src/chart-tooltip/chart-tooltip.tsx` (`ChartTooltipProps`: `title`, `items`, `x`, `y`, `id`)
- `src/progress-bar/progress-bar.test.tsx` (leitura do `*.module.css` com `readFileSync(join(import.meta.dirname, ...))` e o teste do bloco `prefers-reduced-motion`)
- `src/theme/tokens.css` (`--border-strong`, `--motion-fast`, `--motion-ease-standard`)
- `docs/figma.md` (seção "## Componentes") e `docs/figma-retrato.json`
- `vostok/skills/custom/figma-to-spec/SKILL.md` (passo 4: o script da assinatura FNV-1a)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução do CSS para variáveis e estilos)
- `vostok/work/tasks/SPEC-007/figma/variaveis-chart.json` (variáveis `chart/1` a `chart/8` criadas pela TASK-04)

### Mudar

- `src/scatter-chart/scatter-chart.types.ts` (criar): `ScatterChartProps<D, K>` do contrato da spec, com `aria-label` obrigatório e as props nativas do `div`, em JSDoc pt-br (RF-12, RF-19, RF-21).
- `src/scatter-chart/scatter-chart.constants.ts` (criar): raio do ponto (RF-12).
- `src/scatter-chart/scatter-chart.utils.ts` (criar): pontos visíveis com a série resolvida, em ordem de x, e o intervalo dos valores (RF-08, RF-12, RF-19, RN-01).
- `src/scatter-chart/scatter-chart.tsx` (criar): `ScatterChart` em SVG com eixos, pontos focáveis em ordem de x e dica (RF-12, RF-19, RF-20).
- `src/scatter-chart/scatter-chart.module.css` (criar): raiz e movimento só com tokens (RNF-04, RNF-06).
- `src/scatter-chart/scatter-chart.utils.test.ts` (criar): testes das funções puras (CT-08, CT-12).
- `src/scatter-chart/scatter-chart.test.tsx` (criar): testes do componente (CT-08, CT-12, CB-04, RNF-05, RNF-06, RNF-08).
- `docs/figma.md` (alterar): linha `| ScatterChart | 5 | <nó> | em dia |` no fim da tabela "## Componentes" (RF-25).
- `docs/figma-retrato.json` (alterar): entrada do `ScatterChart` em `componentes`, na ordem por nome, e `gerado_em` do dia (RF-25).
- `vostok/work/tasks/SPEC-007/figma/scatter-chart.json` (criar): leitura de volta do componente no Figma, com `unbound` e a assinatura, lida pela Verificação (RF-25).

### Passos

1. `src/scatter-chart/scatter-chart.utils.test.ts` (criar): importe `scatterPoints` e `extent` de `./scatter-chart.utils` e `resolveSeries` de `../chart-core/series.utils`. Fixture: `const series = [{ key: 'a', name: 'Série A' }, { key: 'b', name: 'Série B' }]` e `const data = [{ s: 'a', x: 10, y: 10 }, { s: 'b', x: 5, y: 2 }, { s: 'a', x: 0, y: 0 }, { s: 'b', x: 2, y: 8 }]`; acessores `(d) => d.x`, `(d) => d.y`, `(d) => d.s`. Testes:
   - `it('orders the points by x')` (RF-19): `scatterPoints(data, x, y, seriesOf, resolveSeries(series), [])` devolve x `[0, 2, 5, 10]`, e cada ponto guarda `index` (a posição em `data`) e a `series` resolvida (`a` com `var(--chart-1)`, `b` com `var(--chart-2)`).
   - `it('breaks ties by y and then by index')`: dois pontos com o mesmo x saem pelo menor y; com x e y iguais, pela ordem em `data`.
   - `it('drops the points of hidden series and keeps the colors')` (RN-01): com `hiddenKeys` `['a']`, só os 2 pontos de `b`, ainda em `var(--chart-2)`.
   - `it('moves the points of the 9th series on into Others')` (CT-08, RF-08): 10 séries `s1` a `s10`, um ponto cada; os pontos de `s9` e `s10` têm `series.key` igual a `OTHERS_KEY` e `series.color` `var(--border-strong)`; com `hiddenKeys` `['s9']`, sobra só o ponto de `s10` em "Outros".
   - `it('skips points of unknown series')`: um ponto com `s: 'z'` não entra.
   - `it('returns the extent of the values')`: `extent([3, -1, 7])` é `[-1, 7]`; `extent([])` é `[0, 0]`.
   Confira: `pnpm vitest run src/scatter-chart` falha porque `./scatter-chart.utils` não existe.
2. `src/scatter-chart/scatter-chart.test.tsx` (criar): importe `ScatterChart` de `./scatter-chart`, `CHART_HEIGHT` e `CHART_MARGIN` de `../chart-core/chart-core.constants`, `linearScale` e `niceDomain` de `../chart-core/scale.utils`, `mockResizeObserver` e `restoreResizeObserver` de `../test/chart`, `userEvent` e `axe` de `vitest-axe`; `beforeEach(() => { resize = mockResizeObserver(480); })` e `afterEach(restoreResizeObserver)`. Fixture do passo 1, com `aria-label="Tempo por tamanho"`. Os pontos são `getAllByRole('img')` dentro de `getByRole('group', { name: 'Tempo por tamanho' })`. Testes:
   - `it('has no axe violations')` (RNF-05).
   - `it('places the points by the scales with the series colors')` (CT-12): `const cx = linearScale(niceDomain(0, 10), [CHART_MARGIN.left, 480 - CHART_MARGIN.right])` e `const cy = linearScale(niceDomain(0, 10), [CHART_HEIGHT - CHART_MARGIN.bottom, CHART_MARGIN.top])`; há 4 `circle`; para cada ponto da fixture, o `circle` de nome `Série A, 10: 10` (e os demais) tem `Number(cx)` próximo de `cx.map(10)` e `Number(cy)` próximo de `cy.map(10)` (`toBeCloseTo`, 1 casa); os de `a` com `style` `fill: var(--chart-1)` e os de `b` com `fill: var(--chart-2)`; `data-series` igual à chave.
   - `it('puts the points beyond eight series into Others')` (CT-08): 10 séries `s1` a `s10` (nomes `Agente 1` a `Agente 10`), um ponto cada com x = número da série; os `circle` de `s1` a `s8` têm `fill: var(--chart-1)` a `var(--chart-8)`; os de `s9` e `s10` têm `data-series="__others__"`, `fill: var(--border-strong)` e nome que começa com `Outros, `.
   - `it('walks the points in x order with the arrow keys')` (RF-19): com um `<button>Depois</button>` após o gráfico, `await user.tab()` foca o ponto de x 0 (único com `tabIndex=0`); `{ArrowRight}` foca o de x 2; `{ArrowRight}` o de x 5; `{End}` o de x 10; `{Home}` o de x 0; `await user.tab()` foca `Depois`.
   - `it('opens the tooltip on focus and on hover')` (RF-17): com o foco no ponto de x 0, `getByRole('tooltip')` tem `0`, `Série A` e `0`, e o SVG tem `aria-describedby` igual ao `id` da dica; `await user.hover` no ponto de x 5 mostra `Série B` e `2`; `unhover` e `blur` fecham.
   - `it('hides the points of hidden series')` (RN-01): `hiddenKeys={['a']}` deixa 2 `circle`, ambos `fill: var(--chart-2)`.
   - `it('accepts labels and formatValue')` (RF-21): com 10 séries, `labels={{ others: 'Demais' }}` e `formatValue={(v) => String(v) + ' s'}`, o ponto de `s9` tem nome que começa com `Demais, ` e termina em ` s`.
   - `it('follows the container width')` (RF-20, CB-04): o `svg` tem `width="480"`; `resize.resize(320)` muda para `320` e o ponto de x 10 vai para perto de `320 - CHART_MARGIN.right`; `resize.resize(0)` remove o `svg` sem erro.
   - `it('warns outside a ChartFrame')` (RF-18): `vi.spyOn(console, 'warn').mockImplementation(() => undefined)`; o aviso contém `ScatterChart: com duas ou mais séries`; nenhuma legenda é desenhada.
   - `it('never paints text with a series color')` (RNF-08): nenhum `text` do `container` tem `style` ou `fill` com `--chart-`.
   - `it('animates only with motion tokens and stops with reduced motion')` (RNF-06): lê `scatter-chart.module.css`; toda declaração `transition:` ou `animation:` contém `var(--motion-` e nenhum número com `ms` ou `s`; o CSS casa com `/@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*transition:\s*none/`.
   - `it('passes className, style, data attributes and ref to the root')`: `className="extra"`, `style={{ marginTop: 4 }}`, `data-testid="raiz"` e um `ref` de `createRef<HTMLDivElement>()`.
   Confira: `pnpm vitest run src/scatter-chart` falha porque `./scatter-chart` e `./scatter-chart.utils` não existem.
3. `src/scatter-chart/scatter-chart.types.ts` (criar): `export interface ScatterChartProps<D, K extends string> extends Omit<ComponentPropsWithRef<'div'>, 'children'>` com os campos exatos do contrato (`data`, `series`, `x`, `y`, `seriesOf`, `hiddenKeys?`, `formatValue?`, `labels?: Partial<ChartLabels>`) e `'aria-label': string`, com JSDoc em pt-br (um item de `data` por ponto; da 9ª série em diante os pontos vão para "Outros"; `formatValue` formata x e y). Também `export interface ScatterPoint<K extends string> { index: number; x: number; y: number; series: ResolvedSeries<K> }`.
4. `src/scatter-chart/scatter-chart.constants.ts` (criar): `export const POINT_RADIUS = 4;`.
5. `src/scatter-chart/scatter-chart.utils.ts` (criar), funções puras:
   - `scatterPoints<D, K extends string>(data, x, y, seriesOf, palette: ResolvedPalette<K>, hiddenKeys: readonly K[]): ScatterPoint<K>[]`: monta um `Map` de cada chave para a série de `palette.all` cujas `keys` a contêm; ignora o ponto cuja chave está em `hiddenKeys` ou não está no mapa; ordena por x, depois y, depois `index`.
   - `extent(values: readonly number[]): [number, number]`: menor e maior; `[0, 0]` sem valores.
   Confira: `pnpm vitest run src/scatter-chart/scatter-chart.utils.test.ts` passa.
6. `src/scatter-chart/scatter-chart.tsx` (criar): `export function ScatterChart<D, K extends string>({ data, series, x, y, seriesOf, hiddenKeys = [], formatValue, labels, className, ref, ...rest }: ScatterChartProps<D, K>)`:
   - `const texts = { ...DEFAULT_CHART_LABELS, ...labels }`, `const format = formatValue ?? defaultFormatValue()`; `useChartFrameWarning('ScatterChart', series.length)`; `const { ref: widthRef, width } = useChartWidth<HTMLDivElement>()` e um ref combinado (callback que chama `widthRef` e repassa ao `ref` da prop, objeto ou função).
   - `const points = scatterPoints(data, x, y, seriesOf, resolveSeries(series, [], texts.others), hiddenKeys)`; os domínios vêm de todos os pontos de `data` (não só os visíveis, para os eixos não pularem ao esconder uma série): `niceDomain(...extent(data.map(x)))` e `niceDomain(...extent(data.map(y)))`; `const cx = linearScale(domínio x, [CHART_MARGIN.left, width - CHART_MARGIN.right])` e `const cy = linearScale(domínio y, [CHART_HEIGHT - CHART_MARGIN.bottom, CHART_MARGIN.top])` (um só eixo vertical, RN-05).
   - `const keyboard = useChartKeyboard({ rows: 1, columns: points.length })`; estado da dica `useState<{ index: number } | null>(null)` e `const tooltipId = useId()`.
   - JSX: `<div {...rest} ref={ref combinado} className={[styles.root, className].filter(Boolean).join(' ')}>`; com `width > 0`, `<svg role="group" aria-label={rest['aria-label']} aria-describedby={dica aberta ? tooltipId : undefined} width={width} height={CHART_HEIGHT}>` com `<ChartAxis orientation="bottom" ticks={cx.ticks().map((t) => ({ value: format(t), position: cx.map(t) }))} … />` e `<ChartAxis orientation="left" ticks={cy.ticks().map(...)} … />` (o `length` segue o JSDoc de `ChartAxis`), e um `<circle>` por ponto `i` de `points`: `cx={cx.map(p.x)}`, `cy={cy.map(p.y)}`, `r={POINT_RADIUS}`, `role="img"`, `aria-label={markLabel(p.series.name, format(p.x), format(p.y))}`, `tabIndex={keyboard.tabIndexOf(0, i)}`, `data-row={0}`, `data-column={i}`, `data-series={p.series.key}`, `style={{ fill: p.series.color }}`, `className` com `core.mark`, `styles.point` e `core.dimmed` quando a dica está aberta em outro ponto; `onKeyDown={keyboard.onKeyDown}`; `onFocus` faz `keyboard.setActive({ row: 0, column: i })` e abre a dica; `onMouseEnter` abre; `onBlur` e `onMouseLeave` fecham.
   - Dica aberta: `<ChartTooltip id={tooltipId} title={format(p.x)} items={[{ key: p.series.key, name: p.series.name, color: p.series.color, value: format(p.y) }]} x={cx.map(p.x)} y={cy.map(p.y) - POINT_RADIUS} />` dentro do `div`.
   - Sem legenda: a legenda é do `ChartFrame` (TASK-12).
   - Reexporte `export type { ScatterChartProps } from './scatter-chart.types';`. Se o arquivo passar de 200 linhas, mova os pontos para `scatter-chart-points.tsx` com os próprios tipos ([project/code-style-09]).
7. `src/scatter-chart/scatter-chart.module.css` (criar), só com tokens: `.root { position: relative; width: 100%; }`; `.point { transition: opacity var(--motion-fast) var(--motion-ease-standard); }`; `@media (prefers-reduced-motion: reduce) { .point { transition: none; } }`. Confira: `pnpm vitest run src/scatter-chart` passa.
8. Rode `pnpm exec prettier --write src/scatter-chart` e os comandos de código da Verificação (testes, tsc, ESLint, Prettier, cor literal e 200 linhas). Confira: todos com código 0.
9. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1` ("Fundamentos e componentes"); `loadAllPagesAsync` não funciona no conector: use `await figma.setCurrentPageAsync(figma.root.children.find((p) => p.id === '0:1'))`. Confira: as duas skills carregadas.
10. Figma, seção `Gráficos` (ler): com `use_figma`, procure na página o nó `SECTION` chamado `Gráficos` (criado pela TASK-05), as variáveis `chart/1` a `chart/3`, `color/border` e `color/text-muted` e o estilo de texto `body/xs`. Sem a seção ou sem alguma variável, **pare** e avise que a TASK-04 ou a TASK-05 não terminou. Confira: o script devolve o id da seção e os ids das variáveis.
11. Figma, seção `Gráficos` (criar): com `use_figma`, crie o componente simples (`figma.createComponent()`, sem conjunto de variantes nem eixo, RF-25) chamado `ScatterChart`, de 480 × 240, sem preenchimento, dentro da seção e à direita do último nó dela (`x` = maior `x + width` dos filhos + 64, `y` = 64), ampliando a seção com `resizeWithoutConstraints` se ele não couber. Com a área útil das margens do código (esquerda 44, direita 8, topo 8, base 28) e domínio 0 a 10 nos dois eixos:
    - 6 linhas de grade horizontais (`figma.createLine()`, largura da área útil) nos valores 0, 2, 4, 6, 8 e 10, com traço ligado a `color/border` e `strokeWeight = 1`; os rótulos `0` a `10` à esquerda e `0`, `2`, `4`, `6`, `8` e `10` embaixo, como textos com `textStyleId` de `body/xs` e preenchimento ligado a `color/text-muted`.
    - Dados de exemplo fixos, 3 séries × 4 pontos: série 1 em (1, 2), (3, 4), (6, 5), (9, 8); série 2 em (2, 7), (4, 3), (7, 9), (8, 2); série 3 em (1, 9), (5, 6), (6, 1), (10, 4). Cada ponto é uma elipse de 8 × 8 centrada na posição da escala, com preenchimento ligado a `chart/1`, `chart/2` ou `chart/3`.
    - Descrição com exatamente duas linhas: `@ishtar-sink/vega · ScatterChart` e `src/scatter-chart/`.
    Tire `get_screenshot` do componente e compare com o print da Verificação (grade, rótulos em cor suave, pontos nas cores das séries); corrija a diferença. Confira: `get_metadata` da seção mostra `ScatterChart`.
12. `vostok/work/tasks/SPEC-007/figma/scatter-chart.json` (criar): rode com `use_figma` o script abaixo, sem mudar nada além do que a skill `figma-use` exigir para devolver o valor, e grave o JSON devolvido, sem edição, nesse caminho (crie a pasta `figma/` se ela não existir). O `unbound` soma os preenchimentos e traços sem variável nem estilo, os raios, paddings e gaps sem variável e os textos sem estilo; a `assinatura` é a do script da skill `figma-to-spec`, restrita ao nó. Confira: `node -e 'const [c] = require("./vostok/work/tasks/SPEC-007/figma/scatter-chart.json"); console.log(c.name, c.type, c.unbound, c.assinatura)'` imprime `ScatterChart COMPONENT 0` e uma assinatura de 8 dígitos hexadecimais.

    ```js
    const NOMES = ["ScatterChart"];
    await figma.setCurrentPageAsync(figma.root.children.find((p) => p.id === "0:1"));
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
    const saida = [];
    for (const nome of NOMES) {
      const c = figma.currentPage.findOne((n) => n.name === nome && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
      if (!c) continue;
      const set = c.type === "COMPONENT_SET";
      const eixos = set ? Object.fromEntries(Object.entries(c.componentPropertyDefinitions).filter(([, d]) => d.type === "VARIANT").map(([k, d]) => [k, d.variantOptions])) : {};
      saida.push({ name: c.name, id: c.id, type: c.type, description: c.description, variantAxes: eixos, variants: set ? c.children.map((v) => v.name) : [], unbound: set ? c.children.reduce((s, v) => s + conta(v), 0) : conta(c), assinatura: assinatura(c) });
    }
    return saida;
    ```
13. `docs/figma.md` (alterar): no fim da tabela da seção `## Componentes` (depois da última linha que começa com `| `, antes da linha em branco e de `## Do Figma para o código`), acrescente `| ScatterChart | 5 | <id> | em dia |`, com o `id` de `scatter-chart.json` sem crases. Não mude as outras linhas. Confira: `grep -c '^| ScatterChart | 5 | ' docs/figma.md` imprime `1`.
14. `docs/figma-retrato.json` (alterar): rode `node -e 'const fs = require("fs"); const f = "docs/figma-retrato.json"; const r = JSON.parse(fs.readFileSync(f, "utf8")); const [c] = require("./vostok/work/tasks/SPEC-007/figma/scatter-chart.json"); const novo = { nome: c.name, no: c.id, variantes: 1, assinatura: c.assinatura }; const resto = r.componentes.filter((x) => x.nome !== c.name); const i = resto.findIndex((x) => x.nome.localeCompare(c.name) > 0); resto.splice(i < 0 ? resto.length : i, 0, novo); r.componentes = resto; r.gerado_em = process.argv[1]; fs.writeFileSync(f, JSON.stringify(r, null, 2) + "\n");' "$(date +%F)"`. Confira: `git diff -- docs/figma-retrato.json` mostra só a entrada nova, antes do primeiro nome que vem depois dela na ordem alfabética, e `gerado_em` do dia, sem reordenar as demais.
15. Verificação (rodar): rode o bloco inteiro da Verificação. Com `faltando=1`, `descricao_errada=1` ou `sem_variavel` maior que 0, corrija no Figma e repita os passos 12 a 14; com `mapa_faltando=1` ou `retrato_faltando=1`, repita o passo 13 ou 14. Confira: código 0.
16. Evidência manual (gerar): tire `get_screenshot` do componente `ScatterChart` (node-id de `scatter-chart.json`) e anexe a imagem como `scatter-chart-figma.png`. Confira: a imagem mostra a grade, os rótulos e os 12 pontos nas três cores.
