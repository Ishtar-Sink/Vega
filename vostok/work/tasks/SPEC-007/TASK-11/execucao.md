### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-13, RF-17, RF-19, RF-20, RF-21, RF-25, CT-13, CB-04, CB-05, RNF-04, RNF-05, RNF-06, RNF-08, "Contratos e interfaces": `HeatmapProps`, decisão 22)
- `vostok/work/tasks/SPEC-007/TASK-11/tecnico.md`
- `src/chart-core/chart-core.types.ts`, `src/chart-core/chart-core.constants.ts` (`ChartLabels`, `DEFAULT_CHART_LABELS`, `CHART_MARGIN`)
- `src/chart-core/format.utils.ts` (`defaultFormatValue`, `markLabel`)
- `src/chart-core/use-chart-width.ts`, `src/chart-core/use-chart-keyboard.ts`, `src/chart-core/chart-axis.tsx` (props de `ChartAxis` e o significado de `length`), `src/chart-core/chart-core.module.css` (classes `mark` e `dimmed`)
- `src/test/chart.ts` (`mockResizeObserver`, `restoreResizeObserver`)
- `src/chart-tooltip/chart-tooltip.types.ts` e `src/chart-tooltip/chart-tooltip.tsx` (`ChartTooltipProps`: `title`, `items`, `x`, `y`, `id`)
- `src/progress-bar/progress-bar.test.tsx` (leitura do `*.module.css` com `readFileSync(join(import.meta.dirname, ...))` e o teste do bloco `prefers-reduced-motion`)
- `src/theme/tokens.css` (`--chart-1`, `--surface-muted`, `--surface`, `--motion-fast`, `--motion-ease-standard`)
- `docs/figma.md` (seção "## Componentes") e `docs/figma-retrato.json`
- `vostok/skills/custom/figma-to-spec/SKILL.md` (passo 4: o script da assinatura FNV-1a)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução do CSS para variáveis e estilos)
- `vostok/work/tasks/SPEC-007/figma/variaveis-chart.json` (variável `chart/1` criada pela TASK-04)

### Mudar

- `src/heatmap/heatmap.types.ts` (criar): `HeatmapProps<D>` do contrato da spec, com `aria-label` obrigatório e as props nativas do `div`, em JSDoc pt-br (RF-13, RF-19, RF-21).
- `src/heatmap/heatmap.constants.ts` (criar): altura da célula, separação entre células e espaço mínimo entre rótulos de coluna (RF-13).
- `src/heatmap/heatmap.utils.ts` (criar): grade de valores, máximo, intensidade de 0 a 100 e passo dos rótulos (RF-13, CB-05).
- `src/heatmap/heatmap.tsx` (criar): `Heatmap` em SVG com rótulos de linha e coluna, células focáveis em grade e dica (RF-13, RF-19, RF-20).
- `src/heatmap/heatmap.module.css` (criar): cor da célula com `color-mix` de `--chart-1` sobre `--surface-muted` e movimento só com tokens (RF-13, RNF-04, RNF-06).
- `src/heatmap/heatmap.utils.test.ts` (criar): testes das funções puras (CT-13, CB-05).
- `src/heatmap/heatmap.test.tsx` (criar): testes do componente (CT-13, CB-04, CB-05, RNF-05, RNF-06, RNF-08).
- `docs/figma.md` (alterar): linha `| Heatmap | 5 | <nó> | em dia |` no fim da tabela "## Componentes" (RF-25).
- `docs/figma-retrato.json` (alterar): entrada do `Heatmap` em `componentes`, na ordem por nome, e `gerado_em` do dia (RF-25).
- `vostok/work/tasks/SPEC-007/figma/heatmap.json` (criar): leitura de volta do componente no Figma, com `unbound` e a assinatura, lida pela Verificação (RF-25).

### Passos

1. `src/heatmap/heatmap.utils.test.ts` (criar): importe `heatmapGrid`, `gridMax`, `intensity` e `labelStep` de `./heatmap.utils`. Testes:
   - `it('builds the grid in row and column order')`: `heatmapGrid([{ r: 'b', c: 'y', v: 3 }, { r: 'a', c: 'x', v: 1 }, { r: 'a', c: 'x', v: 2 }, { r: 'z', c: 'x', v: 9 }], ['a', 'b'], ['x', 'y'], (d) => d.r, (d) => d.c, (d) => d.v)` é `[[3, 0], [0, 3]]` (soma na mesma célula, 0 sem dado, linha desconhecida ignorada).
   - `it('scales the intensity from 0 to 100')` (CT-13): `intensity(0, 50)` é 0, `intensity(25, 50)` é 50, `intensity(50, 50)` é 100 e `intensity(1, 3)` é 33.
   - `it('gives zero intensity when everything is zero')` (CB-05): `gridMax([[0, 0], [0, 0]])` é 0 e `intensity(0, 0)` é 0, sem `NaN`.
   - `it('treats negative values as zero intensity')`: `intensity(-5, 10)` é 0.
   - `it('spaces the column labels to fit')`: `labelStep(24, 432, 28)` é 2; `labelStep(24, 276, 28)` é 3; `labelStep(7, 432, 28)` é 1.
   Confira: `pnpm vitest run src/heatmap` falha porque `./heatmap.utils` não existe.
2. `src/heatmap/heatmap.test.tsx` (criar): importe `Heatmap` de `./heatmap`, `CHART_MARGIN` de `../chart-core/chart-core.constants`, `mockResizeObserver` e `restoreResizeObserver` de `../test/chart`, `userEvent` e `axe` de `vitest-axe`; `beforeEach(() => { resize = mockResizeObserver(480); })` e `afterEach(restoreResizeObserver)`. Fixture: `const rows = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']`, `const columns = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, '0'))` e `const data = rows.flatMap((r, i) => columns.map((c, j) => ({ r, c, v: i * 24 + j })))`, com `row={(d) => d.r}`, `column={(d) => d.c}`, `value={(d) => d.v}` e `aria-label="Execuções por hora"`. As células são `getAllByRole('img')` dentro de `getByRole('group', { name: 'Execuções por hora' })`. Testes:
   - `it('has no axe violations')` (RNF-05).
   - `it('draws one cell per row and column with growing intensity')` (CT-13): 168 células; a célula de nome `Dom, 00: 0` tem `data-intensity="0"`; a de nome `Sáb, 23: 167` tem `data-intensity="100"`; percorrendo as células na ordem de `i * 24 + j` (lidos de `data-row` e `data-column`), o `data-intensity` nunca diminui; cada célula tem `style.getPropertyValue('--intensity')` igual a `data-intensity` seguido de `%`.
   - `it('paints the cells with a scale of chart-1 over surface-muted')` (RF-13): lê `heatmap.module.css`; o bloco `.cell` tem `fill: color-mix(in oklab, var(--chart-1) var(--intensity), var(--surface-muted))`.
   - `it('shows zero when every value is zero')` (CB-05): com todos os `v` iguais a 0, as 168 células têm `data-intensity="0"`; `await user.tab()` foca `Dom, 00: 0` e `getByRole('tooltip')` mostra `0`.
   - `it('moves on the grid with the arrow keys')` (RF-19): com um `<button>Depois</button>` após o gráfico, `await user.tab()` foca `Dom, 00: 0` (única com `tabIndex=0`); `{ArrowRight}` foca `Dom, 01: 1`; `{ArrowDown}` foca `Seg, 01: 25`; `{End}` foca `Seg, 23: 47`; `{Home}` foca `Seg, 00: 24`; `{ArrowUp}` foca `Dom, 00: 0`; `{ArrowUp}` fica nela; `await user.tab()` foca `Depois`.
   - `it('opens the tooltip on focus and on hover')` (RF-17): com o foco em `Dom, 00: 0`, `getByRole('tooltip')` tem `Dom, 00` e `0`, e o SVG tem `aria-describedby` igual ao `id` da dica; `await user.hover` na célula `Ter, 05: 53` mostra `Ter, 05` e `53`; `unhover` e `blur` fecham.
   - `it('accepts formatValue')` (RF-21): `formatValue={(v) => String(v) + ' exec.'}` deixa o nome `Dom, 01: 1 exec.`.
   - `it('follows the container width')` (RF-20, CB-04): o `svg` tem `width="480"` e `height` igual a `7 * 20 + CHART_MARGIN.top + CHART_MARGIN.bottom`; `resize.resize(320)` muda a largura para `320`; `resize.resize(0)` remove o `svg` sem erro.
   - `it('never paints text with a series color')` (RNF-08): nenhum `text` do `container` tem `style` ou `fill` com `--chart-`.
   - `it('animates only with motion tokens and stops with reduced motion')` (RNF-06): lê `heatmap.module.css`; toda declaração `transition:` ou `animation:` contém `var(--motion-` e nenhum número com `ms` ou `s`; o CSS casa com `/@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*transition:\s*none/`.
   - `it('passes className, style, data attributes and ref to the root')`: `className="extra"`, `style={{ marginTop: 4 }}`, `data-testid="raiz"` e um `ref` de `createRef<HTMLDivElement>()`.
   Confira: `pnpm vitest run src/heatmap` falha porque `./heatmap` e `./heatmap.utils` não existem.
3. `src/heatmap/heatmap.types.ts` (criar): `export interface HeatmapProps<D> extends Omit<ComponentPropsWithRef<'div'>, 'children'>` com os campos exatos do contrato (`data`, `rows`, `columns`, `row`, `column`, `value`, `formatValue?`, `labels?: Partial<ChartLabels>`) e `'aria-label': string`, com JSDoc em pt-br (valores da mesma célula são somados; célula sem dado vale 0; a cor é a escala de `--chart-1`; `aria-label` nomeia o gráfico e a dica).
4. `src/heatmap/heatmap.constants.ts` (criar): `export const CELL_HEIGHT = 20;`, `export const CELL_GAP = 1;` (largura do traço na cor da superfície entre as células) e `export const MIN_LABEL_SPACING = 28;` (espaço mínimo, em px, entre rótulos de coluna).
5. `src/heatmap/heatmap.utils.ts` (criar), funções puras:
   - `heatmapGrid<D>(data, rows, columns, row, column, value): number[][]`: matriz `rows.length × columns.length` com zeros; soma `value(d)` na célula de `rows.indexOf(row(d))` e `columns.indexOf(column(d))`, ignorando índice `-1`.
   - `gridMax(grid): number`: maior valor, no mínimo 0.
   - `intensity(v: number, max: number): number`: `max <= 0` → 0; senão `Math.round((100 * Math.max(0, v)) / max)` (CB-05).
   - `labelStep(count, available, minSpacing = MIN_LABEL_SPACING): number`: `Math.max(1, Math.ceil((count * minSpacing) / available))`.
   Confira: `pnpm vitest run src/heatmap/heatmap.utils.test.ts` passa.
6. `src/heatmap/heatmap.tsx` (criar): `export function Heatmap<D>({ data, rows, columns, row, column, value, formatValue, labels, className, ref, ...rest }: HeatmapProps<D>)`:
   - `const format = formatValue ?? defaultFormatValue()`; `labels` é aceito pelo contrato e mesclado com `DEFAULT_CHART_LABELS`, sem texto próprio do mapa de calor nesta tarefa. `const { ref: widthRef, width } = useChartWidth<HTMLDivElement>()` e um ref combinado (callback que chama `widthRef` e repassa ao `ref` da prop, objeto ou função). Sem `useChartFrameWarning`: o mapa de calor não tem séries.
   - `const grid = heatmapGrid(...)`, `const max = gridMax(grid)`; `const cellWidth = (width - CHART_MARGIN.left - CHART_MARGIN.right) / columns.length`; `const height = rows.length * CELL_HEIGHT + CHART_MARGIN.top + CHART_MARGIN.bottom`; `const step = labelStep(columns.length, width - CHART_MARGIN.left - CHART_MARGIN.right)`.
   - `const keyboard = useChartKeyboard({ rows: rows.length, columns: columns.length })`; estado da dica `useState<{ row: number; column: number } | null>(null)` e `const tooltipId = useId()`.
   - JSX: `<div {...rest} ref={ref combinado} className={[styles.root, className].filter(Boolean).join(' ')}>`; com `width > 0`, `<svg role="group" aria-label={rest['aria-label']} aria-describedby={dica aberta ? tooltipId : undefined} width={width} height={height}>` com `<ChartAxis orientation="left" ticks={rows.map((r, i) => ({ value: r, position: CHART_MARGIN.top + (i + 0.5) * CELL_HEIGHT }))} … />`, `<ChartAxis orientation="bottom" ticks={columns.filter((_, j) => j % step === 0).map(...)} … />` (posição no centro da coluna; o `length` segue o JSDoc de `ChartAxis`) e um `<rect>` por célula `(i, j)`: `x={CHART_MARGIN.left + j * cellWidth}`, `y={CHART_MARGIN.top + i * CELL_HEIGHT}`, `width={cellWidth}`, `height={CELL_HEIGHT}`, `strokeWidth={CELL_GAP}`, `role="img"`, `aria-label={markLabel(rows[i], columns[j], format(grid[i][j]))}`, `tabIndex={keyboard.tabIndexOf(i, j)}`, `data-row={i}`, `data-column={j}`, `data-intensity={P}`, `style={{ '--intensity': String(P) + '%' } as CSSProperties}`, `className` com `core.mark` e `styles.cell`; `onKeyDown={keyboard.onKeyDown}`; `onFocus` faz `keyboard.setActive({ row: i, column: j })` e abre a dica; `onMouseEnter` abre; `onBlur` e `onMouseLeave` fecham. A cor fica no CSS (passo 7), nunca literal.
   - Dica aberta: `<ChartTooltip id={tooltipId} title={rows[i] + ', ' + columns[j]} items={[{ key: 'value', name: rest['aria-label'], color: 'color-mix(in oklab, var(--chart-1) ' + String(P) + '%, var(--surface-muted))', value: format(grid[i][j]) }]} x={centro da célula} y={topo da célula} />` dentro do `div`.
   - Reexporte `export type { HeatmapProps } from './heatmap.types';`. Se o arquivo passar de 200 linhas, mova as células para `heatmap-cells.tsx` com os próprios tipos ([project/code-style-09]).
7. `src/heatmap/heatmap.module.css` (criar), só com tokens: `.root { position: relative; width: 100%; }`; `.cell { fill: color-mix(in oklab, var(--chart-1) var(--intensity), var(--surface-muted)); stroke: var(--surface); transition: fill var(--motion-fast) var(--motion-ease-standard); }`; `@media (prefers-reduced-motion: reduce) { .cell { transition: none; } }`. Confira: `pnpm vitest run src/heatmap` passa.
8. Rode `pnpm exec prettier --write src/heatmap` e os comandos de código da Verificação (testes, tsc, ESLint, Prettier, cor literal e 200 linhas). Confira: todos com código 0.
9. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1` ("Fundamentos e componentes"); `loadAllPagesAsync` não funciona no conector: use `await figma.setCurrentPageAsync(figma.root.children.find((p) => p.id === '0:1'))`. Confira: as duas skills carregadas.
10. Figma, seção `Gráficos` (ler): com `use_figma`, procure na página o nó `SECTION` chamado `Gráficos` (criado pela TASK-05), as variáveis `chart/1`, `color/surface-muted`, `color/surface` e `color/text-muted` e o estilo de texto `body/xs`. Sem a seção ou sem alguma variável, **pare** e avise que a TASK-04 ou a TASK-05 não terminou. Confira: o script devolve o id da seção e os ids das variáveis.
11. Figma, seção `Gráficos` (criar): com `use_figma`, crie o componente simples (`figma.createComponent()`, sem conjunto de variantes nem eixo, RF-25) chamado `Heatmap`, de 480 × 176 (7 linhas × 20 + margens 8 e 28), sem preenchimento, dentro da seção e à direita do último nó dela (`x` = maior `x + width` dos filhos + 64, `y` = 64), ampliando a seção com `resizeWithoutConstraints` se ele não couber. Dentro dele, com a área útil das margens do código (esquerda 44, direita 8, topo 8, base 28):
    - Um retângulo de base do tamanho da grade (432 × 140, em (44, 8)) com preenchimento ligado a `color/surface-muted`.
    - 7 × 24 = 168 retângulos de 18 × 20, um por célula, sobre a base, com preenchimento ligado a `chart/1` e a opacidade da camada (`opacity`, número) igual a `P / 100`, com `P = Math.round(100 * ((i * 7 + j * 5) % 23) / 22)` para a linha `i` e a coluna `j` (dados de exemplo fixos); traço ligado a `color/surface`, com `strokeWeight = 1`.
    - Rótulos `Dom`, `Seg`, `Ter`, `Qua`, `Qui`, `Sex` e `Sáb` à esquerda, no centro de cada linha, e `00`, `03`, `06`, `09`, `12`, `15`, `18` e `21` embaixo, no centro da coluna, como textos com `textStyleId` de `body/xs` e preenchimento ligado a `color/text-muted`.
    - Descrição com exatamente duas linhas: `@ishtar-sink/vega · Heatmap` e `src/heatmap/`.
    Tire `get_screenshot` do componente e compare com o print da Verificação (escala do violeta claro ao forte sobre a base suave, rótulos em cor suave); corrija a diferença. Confira: `get_metadata` da seção mostra `Heatmap`.
12. `vostok/work/tasks/SPEC-007/figma/heatmap.json` (criar): rode com `use_figma` o script abaixo, sem mudar nada além do que a skill `figma-use` exigir para devolver o valor, e grave o JSON devolvido, sem edição, nesse caminho (crie a pasta `figma/` se ela não existir). O `unbound` soma os preenchimentos e traços sem variável nem estilo, os raios, paddings e gaps sem variável e os textos sem estilo; a `assinatura` é a do script da skill `figma-to-spec`, restrita ao nó. Confira: `node -e 'const [c] = require("./vostok/work/tasks/SPEC-007/figma/heatmap.json"); console.log(c.name, c.type, c.unbound, c.assinatura)'` imprime `Heatmap COMPONENT 0` e uma assinatura de 8 dígitos hexadecimais.

    ```js
    const NOMES = ["Heatmap"];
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
13. `docs/figma.md` (alterar): no fim da tabela da seção `## Componentes` (depois da última linha que começa com `| `, antes da linha em branco e de `## Do Figma para o código`), acrescente `| Heatmap | 5 | <id> | em dia |`, com o `id` de `heatmap.json` sem crases. Não mude as outras linhas. Confira: `grep -c '^| Heatmap | 5 | ' docs/figma.md` imprime `1`.
14. `docs/figma-retrato.json` (alterar): rode `node -e 'const fs = require("fs"); const f = "docs/figma-retrato.json"; const r = JSON.parse(fs.readFileSync(f, "utf8")); const [c] = require("./vostok/work/tasks/SPEC-007/figma/heatmap.json"); const novo = { nome: c.name, no: c.id, variantes: 1, assinatura: c.assinatura }; const resto = r.componentes.filter((x) => x.nome !== c.name); const i = resto.findIndex((x) => x.nome.localeCompare(c.name) > 0); resto.splice(i < 0 ? resto.length : i, 0, novo); r.componentes = resto; r.gerado_em = process.argv[1]; fs.writeFileSync(f, JSON.stringify(r, null, 2) + "\n");' "$(date +%F)"`. Confira: `git diff -- docs/figma-retrato.json` mostra só a entrada nova, antes do primeiro nome que vem depois dela na ordem alfabética, e `gerado_em` do dia, sem reordenar as demais.
15. Verificação (rodar): rode o bloco inteiro da Verificação. Com `faltando=1`, `descricao_errada=1` ou `sem_variavel` maior que 0, corrija no Figma e repita os passos 12 a 14; com `mapa_faltando=1` ou `retrato_faltando=1`, repita o passo 13 ou 14. Confira: código 0.
16. Evidência manual (gerar): tire `get_screenshot` do componente `Heatmap` (node-id de `heatmap.json`) e anexe a imagem como `heatmap-figma.png`. Confira: a imagem mostra a grade de 7 × 24 com intensidades variadas e os rótulos.
