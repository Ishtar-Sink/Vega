### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-11, RF-19, RF-20, RF-21, RF-25, CT-11, CT-15, CT-18, CB-04, CB-06, RN-01, RN-02, RNF-04, RNF-05, RNF-06, RNF-08, "Contratos e interfaces": `DonutChartProps`, decisão 23)
- `vostok/work/tasks/SPEC-007/TASK-09/tecnico.md`
- `src/chart-core/chart-core.types.ts`, `src/chart-core/chart-core.constants.ts` (`ChartSeries`, `ChartLabels`, `ColorSlot`, `DEFAULT_CHART_LABELS`, `OTHERS_KEY`, `OTHERS_COLOR`, `CHART_HEIGHT`)
- `src/chart-core/series.utils.ts` (`resolveSeries`, `seriesColor`), `src/chart-core/path.utils.ts` (`arcPath`), `src/chart-core/format.utils.ts` (`defaultFormatValue`, `markLabel`)
- `src/chart-core/use-chart-width.ts`, `src/chart-core/use-chart-keyboard.ts`, `src/chart-core/chart-frame-context.ts` (`useChartFrameWarning`), `src/chart-core/chart-core.module.css` (classes `mark` e `dimmed`)
- `src/test/chart.ts` (`mockResizeObserver`, `restoreResizeObserver`)
- `src/chart-tooltip/chart-tooltip.types.ts` e `src/chart-tooltip/chart-tooltip.tsx` (`ChartTooltipProps`: `title`, `items`, `x`, `y`, `id`)
- `src/progress-bar/progress-bar.test.tsx` (leitura do `*.module.css` com `readFileSync(join(import.meta.dirname, ...))` e o teste do bloco `prefers-reduced-motion`)
- `src/theme/tokens.css` (`--surface`, `--text`, `--font-display`, `--font-size-xl`, `--font-weight-bold`, `--motion-fast`, `--motion-ease-standard`)
- `docs/figma.md` (seção "## Componentes") e `docs/figma-retrato.json`
- `vostok/skills/custom/figma-to-spec/SKILL.md` (passo 4: o script da assinatura FNV-1a)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução do CSS para variáveis e estilos; passo 6: script de leitura com `unbound`)
- `vostok/work/tasks/SPEC-007/figma/variaveis-chart.json` (variáveis `chart/1` a `chart/8` criadas pela TASK-04)

### Mudar

- `src/donut-chart/donut-chart.types.ts` (criar): `DonutChartProps<D, K>` do contrato da spec, com `aria-label` obrigatório e as props nativas do `div`, em JSDoc pt-br (RF-11, RF-19, RF-21).
- `src/donut-chart/donut-chart.constants.ts` (criar): limite de 6 fatias, ângulo mínimo de 0,02 rad, proporção do furo e separação de 2 px (RF-11, CB-06).
- `src/donut-chart/donut-chart.utils.ts` (criar): soma por categoria, fatias com "Outros", ângulos com mínimo e total das visíveis (RF-11, CB-06, RN-01).
- `src/donut-chart/donut-chart.tsx` (criar): `DonutChart` em SVG, com marcas focáveis, tabindex itinerante, dica e total no centro (RF-11, RF-19, RF-20).
- `src/donut-chart/donut-chart.module.css` (criar): raiz, traço de separação, texto do total e movimento só com tokens (RNF-04, RNF-06, RNF-08).
- `src/donut-chart/donut-chart.utils.test.ts` (criar): testes das funções puras (CT-11, CB-06).
- `src/donut-chart/donut-chart.test.tsx` (criar): testes do componente (CT-11, CT-18, CB-04, CB-06, RNF-05, RNF-06, RNF-08).
- `docs/figma.md` (alterar): linha `| DonutChart | 5 | <nó> | em dia |` no fim da tabela "## Componentes" (RF-25).
- `docs/figma-retrato.json` (alterar): entrada do `DonutChart` em `componentes`, na ordem por nome, e `gerado_em` do dia (RF-25).
- `vostok/work/tasks/SPEC-007/figma/donut-chart.json` (criar): leitura de volta do componente no Figma, com `unbound` e a assinatura, lida pela Verificação (RF-25).

### Passos

1. `src/donut-chart/donut-chart.utils.test.ts` (criar): importe `aggregateByCategory`, `buildSlices`, `sliceAngles` e `visibleTotal` de `./donut-chart.utils` e `MIN_SLICE_ANGLE` de `./donut-chart.constants`. Fixture: `const categories = Array.from({ length: 9 }, (_, i) => ({ key: 'c' + String(i + 1), name: 'Categoria ' + String(i + 1) }));` e `const values = [40, 30, 20, 15, 10, 8, 5, 3, 2];` (`c1` = 40 … `c9` = 2). Testes:
   - `it('sums values by category')`: `aggregateByCategory([{ k: 'a', v: 2 }, { k: 'a', v: 3 }, { k: 'b', v: 1 }], (d) => d.k, (d) => d.v)` devolve um `Map` com `a` = 5 e `b` = 1.
   - `it('keeps six slices and sums the rest into Others')` (CT-11): `buildSlices(categories, totals, [], 'Outros')` devolve 7 fatias; as 6 primeiras com `key` `c1` a `c6` e `color` `var(--chart-1)` a `var(--chart-6)`; a 7ª com `key` igual a `OTHERS_KEY`, `name` `Outros`, `color` `var(--border-strong)`, `value` 10 e `keys` `['c7', 'c8', 'c9']`.
   - `it('colors slices by list position, not by value')` (RF-11, RN-01): com `c1` = 1 e `c2` = 100, `c1` continua `var(--chart-1)` e `c2` `var(--chart-2)`.
   - `it('drops hidden slices and keeps the other colors')` (RN-01): `buildSlices(categories, totals, ['c1', 'c8'], 'Outros')` não tem `c1`, `c2` segue `var(--chart-2)` e "Outros" vale 7 (só `c7` e `c9`); com `['c7', 'c8', 'c9']` não há "Outros".
   - `it('totals only the visible slices')`: `visibleTotal(buildSlices(categories, totals, [], 'Outros'))` é 133 e, com `hiddenKeys` `['c1']`, 93.
   - `it('gives a slice under 1% the minimum angle')` (CB-06): `sliceAngles([1000, 5])` devolve dois intervalos; o 2º tem `end - start` maior ou igual a `MIN_SLICE_ANGLE`; a soma dos dois é `2 * Math.PI` (tolerância `1e-9`); o 1º começa em `-Math.PI / 2`.
   - `it('skips zero and negative values')`: `sliceAngles([10, 0, -3, 10])` dá ângulo 0 ao 2º e ao 3º e `Math.PI` a cada um dos outros.
   - `it('keeps a single slice drawable')`: `sliceAngles([7])` devolve um intervalo com `end - start` menor que `2 * Math.PI` e maior que `2 * Math.PI - 0.001`.
   Confira: `pnpm vitest run src/donut-chart` falha porque `./donut-chart.utils` não existe.
2. `src/donut-chart/donut-chart.test.tsx` (criar): importe `DonutChart` de `./donut-chart`, `mockResizeObserver` e `restoreResizeObserver` de `../test/chart`, `userEvent` de `@testing-library/user-event`, `axe` de `vitest-axe`; `beforeEach(() => { resize = mockResizeObserver(480); })` e `afterEach(restoreResizeObserver)`. Fixture: as 9 categorias e valores do passo 1 em `data = categories.map((c, i) => ({ key: c.key, value: values[i] }))`, `category={(d) => d.key}`, `value={(d) => d.value}` e `aria-label="Retrabalho por categoria"`. As fatias são `getAllByRole('img')` dentro de `getByRole('group', { name: 'Retrabalho por categoria' })`. Testes:
   - `it('has no axe violations')` (RNF-05).
   - `it('draws six slices and Others with the sum of the rest')` (CT-11): 7 fatias; a 1ª com nome `Retrabalho por categoria, Categoria 1: 40` e `style` `fill: var(--chart-1)`; a 6ª com `fill: var(--chart-6)`; a 7ª com nome `Retrabalho por categoria, Outros: 10`, `data-series="__others__"` e `fill: var(--border-strong)`.
   - `it('shows the total in the center')` (CT-11): `getByText('133')` é um `text` dentro do SVG.
   - `it('removes hidden slices from the ring and the total')` (base do CT-15): com `hiddenKeys={['c1']}`, 6 fatias, nenhuma com nome que contém `Categoria 1:`, a 1ª com `fill: var(--chart-2)` e o centro mostra `93`.
   - `it('moves between slices with the arrow keys')` (CT-18, RF-19): renderize com um `<button>Depois</button>` após o gráfico; `await user.tab()` foca a fatia `Categoria 1` (só ela com `tabIndex=0`); `{ArrowRight}` foca `Categoria 2`; `{ArrowLeft}` volta a `Categoria 1`; `{End}` foca `Outros`; `{ArrowRight}` fica em `Outros`; `await user.tab()` foca `Depois` (uma parada de Tab).
   - `it('opens the tooltip on focus and on hover')` (CT-18, RF-17): com o foco na `Categoria 1`, `getByRole('tooltip')` tem `Categoria 1` e `40`, e o SVG tem `aria-describedby` igual ao `id` da dica; `await user.hover(fatia 2)` mostra `Categoria 2` e `30`; `await user.unhover(fatia 2)` e `fireEvent.blur` fecham (`queryByRole('tooltip')` é `null`).
   - `it('draws a tiny slice with the minimum angle and shows it in the tooltip')` (CB-06): `categories` `[{ key: 'a', name: 'Aprovadas' }, { key: 'b', name: 'Recusadas' }]`, valores 1000 e 5; 2 fatias, a 2ª com `d` não vazio e nome `…, Recusadas: 5`; `await user.hover(fatia 2)` mostra a dica com `Recusadas` e `5`.
   - `it('accepts labels and formatValue')` (RF-21): `labels={{ others: 'Demais' }}` e `formatValue={(v) => String(v) + ' un'}`: a 7ª fatia tem nome `…, Demais: 10 un` e o centro mostra `133 un`.
   - `it('follows the container width')` (RF-20, CB-04): o `svg` tem `width="480"`; `resize.resize(320)` muda para `320`; `resize.resize(0)` remove o `svg` sem erro.
   - `it('warns outside a ChartFrame')` (RF-18): `vi.spyOn(console, 'warn').mockImplementation(() => undefined)`; o aviso contém `DonutChart: com duas ou mais séries`; nenhum `list` nem `button` de legenda é desenhado; `mockRestore()` no fim.
   - `it('never paints text with a series color')` (RNF-08): nenhum `text` do `container` tem `style` ou `fill` com `--chart-`; no CSS, o bloco `.total` tem `fill: var(--text)`.
   - `it('animates only with motion tokens and stops with reduced motion')` (RNF-06): lê `donut-chart.module.css`; toda declaração `transition:` ou `animation:` contém `var(--motion-` e nenhum número com `ms` ou `s`; o CSS casa com `/@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*transition:\s*none/`.
   - `it('passes className, style, data attributes and ref to the root')`: `className="extra"`, `style={{ marginTop: 4 }}`, `data-testid="raiz"` e um `ref` de `createRef<HTMLDivElement>()`: o `div` raiz tem a classe, o estilo e o atributo, e `ref.current` é ele.
   Confira: `pnpm vitest run src/donut-chart` falha porque `./donut-chart` e `./donut-chart.utils` não existem.
3. `src/donut-chart/donut-chart.types.ts` (criar): `export interface DonutChartProps<D, K extends string> extends Omit<ComponentPropsWithRef<'div'>, 'children'>` com os campos exatos do contrato (`data`, `categories: readonly ChartSeries<K>[]`, `category`, `value`, `hiddenKeys?`, `formatValue?`, `labels?: Partial<ChartLabels>`) e `'aria-label': string`, cada um com JSDoc em pt-br (a cor da fatia vem da posição em `categories`; da 7ª em diante, "Outros"; `hiddenKeys` tira a fatia e o total; `aria-label` nomeia o gráfico e abre o nome de cada fatia). Também `export interface DonutSlice<K extends string> { key: K | typeof OTHERS_KEY; name: string; color: string; value: number; keys: readonly K[] }`.
4. `src/donut-chart/donut-chart.constants.ts` (criar): `export const MAX_SLICES = 6;` (limite da rosca, decisão 23; diferente do teto de 8 séries), `export const MIN_SLICE_ANGLE = 0.02;` (radianos, CB-06), `export const INNER_RATIO = 0.6;` (raio do furo sobre o externo), `export const SLICE_GAP = 2;` (largura do traço que separa as fatias, em px do SVG) e `export const FULL_TURN = 2 * Math.PI - 0.0001;` (uma fatia sozinha não fecha o arco, que sumiria com início igual ao fim).
5. `src/donut-chart/donut-chart.utils.ts` (criar), funções puras:
   - `aggregateByCategory<D, K extends string>(data, category, value): Map<K, number>`: soma `Math.max(0, value(d))` por `category(d)`.
   - `buildSlices<K extends string>(categories, totals: ReadonlyMap<K, number>, hiddenKeys: readonly K[], othersName: string): DonutSlice<K>[]`: `const head = categories.slice(0, MAX_SLICES)`; `const { all } = resolveSeries(head, [], othersName)` dá a cor de cada uma das 6 (respeita `colorSlot`, RF-07); devolve as de `head` fora de `hiddenKeys`, com `value` de `totals` (0 sem dado) e `keys: [key]`; depois, se `categories.length > MAX_SLICES`, `const rest = categories.slice(MAX_SLICES).map((c) => c.key).filter((k) => !hiddenKeys.includes(k))` e, com `rest` não vazio, a fatia `{ key: OTHERS_KEY, name: othersName, color: OTHERS_COLOR, value: soma de rest, keys: rest }`.
   - `sliceAngles(values: readonly number[], minAngle = MIN_SLICE_ANGLE): { start: number; end: number }[]`: valores `<= 0` ganham ângulo 0; sem total positivo, todos 0; o ângulo de cada positivo é `v / total * 2π`; os menores que `minAngle` sobem para `minAngle` e a diferença somada é descontada das demais na proporção do ângulo delas; nenhum ângulo passa de `FULL_TURN`; os intervalos começam em `-Math.PI / 2` (topo) e seguem no sentido horário, cada um começando no fim do anterior.
   - `visibleTotal(slices): number`: soma de `value`.
   - `sliceAnchor(cx, cy, radius, start, end): { x: number; y: number }`: ponto do meio do arco (`(start + end) / 2`) no raio dado, para posicionar a dica.
   Confira: `pnpm vitest run src/donut-chart/donut-chart.utils.test.ts` passa.
6. `src/donut-chart/donut-chart.tsx` (criar): `export function DonutChart<D, K extends string>({ data, categories, category, value, hiddenKeys = [], formatValue, labels, className, ref, ...rest }: DonutChartProps<D, K>)`:
   - `const texts = { ...DEFAULT_CHART_LABELS, ...labels }`, `const format = formatValue ?? defaultFormatValue()`; `useChartFrameWarning('DonutChart', categories.length)`; `const { ref: widthRef, width } = useChartWidth<HTMLDivElement>()` e um ref combinado (callback que chama `widthRef` e repassa ao `ref` da prop, objeto ou função).
   - `const slices = buildSlices(categories, aggregateByCategory(data, category, value), hiddenKeys, texts.others).filter((s) => s.value > 0)`; `const angles = sliceAngles(slices.map((s) => s.value))`; `const total = visibleTotal(slices)`.
   - `const keyboard = useChartKeyboard({ rows: 1, columns: slices.length })`; estado da dica `useState<{ index: number } | null>(null)` e `const tooltipId = useId()`.
   - Geometria: `cx = width / 2`, `cy = CHART_HEIGHT / 2`, `outer = Math.min(width, CHART_HEIGHT) / 2 - SLICE_GAP`, `inner = outer * INNER_RATIO`.
   - JSX: `<div {...rest} ref={ref combinado} className={[styles.root, className].filter(Boolean).join(' ')}>`; com `width > 0`, `<svg role="group" aria-label={rest['aria-label']} aria-describedby={dica aberta ? tooltipId : undefined} width={width} height={CHART_HEIGHT}>` com uma `<path>` por fatia: `d={arcPath(cx, cy, inner, outer, start, end)}`, `role="img"`, `aria-label={markLabel(rest['aria-label'], slice.name, format(slice.value))}`, `tabIndex={keyboard.tabIndexOf(0, i)}`, `data-row={0}`, `data-column={i}`, `data-series={slice.key}`, `style={{ fill: slice.color }}`, `strokeWidth={SLICE_GAP}`, `className` com `core.mark`, `styles.slice` e `core.dimmed` quando a dica está aberta em outra fatia; `onKeyDown={keyboard.onKeyDown}`; `onFocus` faz `keyboard.setActive({ row: 0, column: i })` e abre a dica; `onMouseEnter` abre; `onBlur` e `onMouseLeave` fecham. Depois das fatias, `<text x={cx} y={cy} className={styles.total} textAnchor="middle" dominantBaseline="central">{format(total)}</text>`.
   - Dica aberta: `<ChartTooltip id={tooltipId} title={slice.name} items={[{ key: slice.key, name: slice.name, color: slice.color, value: format(slice.value) }]} x={anchor.x} y={anchor.y} />` dentro do `div`, com `anchor = sliceAnchor(cx, cy, outer, start, end)`.
   - Sem legenda: a legenda é do `ChartFrame` (TASK-12).
   - Reexporte `export type { DonutChartProps } from './donut-chart.types';`. Se o arquivo passar de 200 linhas, mova a fatia para `donut-chart-slice.tsx` com os próprios tipos ([project/code-style-09]).
7. `src/donut-chart/donut-chart.module.css` (criar), só com tokens: `.root { position: relative; width: 100%; }`; `.slice { stroke: var(--surface); transition: opacity var(--motion-fast) var(--motion-ease-standard); }`; `.total { fill: var(--text); font-family: var(--font-display); font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); }`; `@media (prefers-reduced-motion: reduce) { .slice { transition: none; } }`. Confira: `pnpm vitest run src/donut-chart` passa.
8. Rode `pnpm exec prettier --write src/donut-chart` e os comandos de código da Verificação (testes, tsc, ESLint, Prettier, cor literal e 200 linhas). Confira: todos com código 0.
9. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1` ("Fundamentos e componentes"); `loadAllPagesAsync` não funciona no conector: use `await figma.setCurrentPageAsync(figma.root.children.find((p) => p.id === '0:1'))`. Confira: as duas skills carregadas.
10. Figma, seção `Gráficos` (ler): com `use_figma`, procure na página o nó `SECTION` chamado `Gráficos` (criado pela TASK-05) e as variáveis `chart/1` a `chart/4`, `color/surface` e `color/text` e o estilo de texto `display/xl`. Sem a seção ou sem alguma variável, **pare** e avise que a TASK-04 ou a TASK-05 não terminou. Confira: o script devolve o id da seção e os ids das variáveis.
11. Figma, seção `Gráficos` (criar): com `use_figma`, crie o componente simples (`figma.createComponent()`, sem conjunto de variantes nem eixo, RF-25) chamado `DonutChart`, de 240 × 240, sem preenchimento, dentro da seção e à direita do último nó dela (`x` = maior `x + width` dos filhos + 64, `y` = 64), ampliando a seção com `resizeWithoutConstraints` se ele não couber. Dados de exemplo fixos: 4 categorias com 40, 30, 20 e 10 (total 100). Dentro dele:
    - 4 elipses de 220 × 220 em (10, 10), uma por fatia, com `arcData = { startingAngle, endingAngle, innerRadius: 0.6 }` em radianos a partir de `-Math.PI / 2`, no sentido horário, proporcionais aos valores; preenchimento ligado a `chart/1` a `chart/4` com `setBoundVariableForPaint`; traço ligado a `color/surface`, com `strokeWeight = 2` (número, como a largura de traço na SPEC-005).
    - Um texto `100` centralizado no componente, com `textStyleId` de `display/xl` e preenchimento ligado a `color/text`.
    - Descrição com exatamente duas linhas: `@ishtar-sink/vega · DonutChart` e `src/donut-chart/`.
    Tire `get_screenshot` do componente e compare com o print da Verificação (seis fatias no código, quatro no exemplo, separação clara entre fatias, total no centro); corrija a diferença. Confira: `get_metadata` da seção mostra `DonutChart`.
12. `vostok/work/tasks/SPEC-007/figma/donut-chart.json` (criar): rode com `use_figma` o script abaixo, sem mudar nada além do que a skill `figma-use` exigir para devolver o valor, e grave o JSON devolvido, sem edição, nesse caminho (crie a pasta `figma/` se a TASK-04 não a criou). O `unbound` soma os preenchimentos e traços sem variável nem estilo, os raios, paddings e gaps sem variável e os textos sem estilo; a `assinatura` é a do script da skill `figma-to-spec`, restrita ao nó. Confira: `node -e 'const [c] = require("./vostok/work/tasks/SPEC-007/figma/donut-chart.json"); console.log(c.name, c.type, c.unbound, c.assinatura)'` imprime `DonutChart COMPONENT 0` e uma assinatura de 8 dígitos hexadecimais.

    ```js
    const NOMES = ["DonutChart"];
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
13. `docs/figma.md` (alterar): no fim da tabela da seção `## Componentes` (depois da última linha que começa com `| `, antes da linha em branco e de `## Do Figma para o código`), acrescente `| DonutChart | 5 | <id> | em dia |`, com o `id` de `donut-chart.json` sem crases. Não mude as outras linhas. Confira: `grep -c '^| DonutChart | 5 | ' docs/figma.md` imprime `1`.
14. `docs/figma-retrato.json` (alterar): rode `node -e 'const fs = require("fs"); const f = "docs/figma-retrato.json"; const r = JSON.parse(fs.readFileSync(f, "utf8")); const [c] = require("./vostok/work/tasks/SPEC-007/figma/donut-chart.json"); const novo = { nome: c.name, no: c.id, variantes: 1, assinatura: c.assinatura }; const resto = r.componentes.filter((x) => x.nome !== c.name); const i = resto.findIndex((x) => x.nome.localeCompare(c.name) > 0); resto.splice(i < 0 ? resto.length : i, 0, novo); r.componentes = resto; r.gerado_em = process.argv[1]; fs.writeFileSync(f, JSON.stringify(r, null, 2) + "\n");' "$(date +%F)"`. Confira: `git diff -- docs/figma-retrato.json` mostra só a entrada nova, antes do primeiro nome que vem depois dela na ordem alfabética, e `gerado_em` do dia, sem reordenar as demais.
15. Verificação (rodar): rode o bloco inteiro da Verificação. Com `faltando=1`, `descricao_errada=1` ou `sem_variavel` maior que 0, corrija no Figma e repita os passos 12 a 14; com `mapa_faltando=1` ou `retrato_faltando=1`, repita o passo 13 ou 14. Confira: código 0.
16. Evidência manual (gerar): tire `get_screenshot` do componente `DonutChart` (node-id de `donut-chart.json`) e anexe a imagem como `donut-chart-figma.png`. Confira: a imagem mostra a rosca com quatro fatias coloridas, separação entre elas e `100` no centro.
