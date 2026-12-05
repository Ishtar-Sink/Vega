### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-08, RF-16, RF-17, RF-21, RF-25, RNF-04, RNF-05, RNF-06, RNF-08, RN-01, CT-15, CT-16, "Contratos e interfaces")
- `vostok/work/tasks/SPEC-007/TASK-05/tecnico.md`
- `src/chart-core/chart-core.types.ts` (`ChartSeries`, `ChartLabels`, `ResolvedSeries`, `ResolvedPalette`), `src/chart-core/chart-core.constants.ts` (`DEFAULT_CHART_LABELS`, `OTHERS_KEY`, `OTHERS_COLOR`), `src/chart-core/series.utils.ts` (`resolveSeries`, `seriesColor`), `src/chart-core/format.utils.ts` (`defaultFormatValue`), criados pela TASK-03
- `src/button/button.module.css` (anel de foco `.root:focus-visible`)
- `src/item-swatch/item-swatch.tsx` (cor recebida por `style`, sem literal)
- `src/progress-bar/progress-bar.test.tsx` (leitura do `*.module.css` com `readFileSync(join(import.meta.dirname, ...))` e o teste de `prefers-reduced-motion`)
- `src/focus-header/focus-header.test.tsx` (teste `passes className, style, data attributes and ref to the header`)
- `src/theme/tokens.css` (`--surface`, `--surface-hover`, `--border`, `--text`, `--text-muted`, `--shadow-md`, `--radius-sm`, `--radius-md`, `--radius-pill`, `--z-popover`, `--motion-fast`, `--motion-ease-enter`, `--motion-ease-standard`)
- `docs/figma.md` (tabela "## Componentes")
- `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-007/figma/variaveis-chart.json` (variáveis `chart/1` a `chart/8`, gravado pela TASK-04)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução CSS → variáveis e montagem; passo 6: script de leitura com `unbound`)
- `vostok/skills/custom/figma-to-spec/SKILL.md` (passo 4: funções `fnv`, `linha` e `assinatura`)

### Mudar

- `src/chart-tooltip/chart-tooltip.types.ts` (criar): `ChartTooltipItem` e `ChartTooltipProps`, com JSDoc em pt-br (RF-17).
- `src/chart-tooltip/chart-tooltip.tsx` (criar): `ChartTooltip`, `div` com `role="tooltip"`, a categoria e a lista de séries com amostra, nome e valor (RF-17, RF-21).
- `src/chart-tooltip/chart-tooltip.module.css` (criar): caixa da dica só com tokens, entrada com `--motion-*` e bloco de movimento reduzido (RNF-06, RNF-08).
- `src/chart-tooltip/chart-tooltip.test.tsx` (criar): testes da dica sozinha (CT-16, RNF-05, RNF-06, RNF-08).
- `src/chart-legend/chart-legend.types.ts` (criar): `ChartLegendProps<K>`, com JSDoc em pt-br (RF-16).
- `src/chart-legend/chart-legend.tsx` (criar): `ChartLegend`, lista de botões com `aria-pressed` que ligam e desligam séries sem mudar a cor das demais (RF-16, RF-08, RN-01).
- `src/chart-legend/chart-legend.module.css` (criar): itens, amostra cheia ou vazada, foco e movimento só com tokens (RNF-06, RNF-08).
- `src/chart-legend/chart-legend.test.tsx` (criar): testes da legenda sozinha, com clique e teclado (CT-15, RNF-05, RNF-06, RNF-08).
- `vostok/work/tasks/SPEC-007/figma/chart-tooltip.json` (criar): leitura de volta do `ChartTooltip` no Figma, com `unbound` e `assinatura` (RF-25).
- `vostok/work/tasks/SPEC-007/figma/chart-legend.json` (criar): leitura de volta do `ChartLegend` no Figma (RF-25).
- `docs/figma.md` (alterar): linhas `ChartTooltip` e `ChartLegend` do lote 5 na tabela "## Componentes" (RF-25).
- `docs/figma-retrato.json` (alterar): entradas `ChartLegend` e `ChartTooltip` em `componentes` e `gerado_em` do dia (RF-25).

### Passos

1. `src/chart-tooltip/chart-tooltip.test.tsx` (criar): importe `ChartTooltip` de `./chart-tooltip`, `resolveSeries` de `../chart-core/series.utils`, `defaultFormatValue` de `../chart-core/format.utils` e `DEFAULT_CHART_LABELS` de `../chart-core/chart-core.constants`; `const css = readFileSync(join(import.meta.dirname, 'chart-tooltip.module.css'), 'utf8')`; itens de exemplo `ITEMS = [{ key: 'leitura', name: 'Leitura', color: 'var(--chart-1)', value: '1.234' }, { key: 'escrita', name: 'Escrita', color: 'var(--chart-2)', value: '860' }, { key: 'revisao', name: 'Revisão', color: 'var(--chart-3)', value: '312,5' }]`. Testes:
   - `it('has no axe violations')`: `title="Ter"`, `items={ITEMS}`, `x={120}`, `y={40}`.
   - `it('shows the category, the series and the values')` (CT-16, RF-17): `getByRole('tooltip')` contém `Ter`; `within(tooltip).getAllByRole('listitem')` tem 3 itens, na ordem `Leitura`, `Escrita`, `Revisão`, cada um com o valor (`1.234`, `860`, `312,5`).
   - `it('shows values formatted by formatValue')` (CT-16, RF-21): itens montados com `defaultFormatValue()(1234.5)` mostram `1.234,5`; com `formatValue = (v: number) => String(v) + ' min'`, `42` mostra `42 min`.
   - `it('names the overflow series with labels')` (CT-16, RF-21): monte `resolveSeries` com 10 séries (`s1` a `s10`) e `'Others'`; os itens de `all` (com `value: '1'`) mostram `Others` no 9º item, com amostra `var(--border-strong)`; com `DEFAULT_CHART_LABELS.others`, mostra `Outros`.
   - `it('paints the swatch with the series color and hides it from assistive technology')` (RN-01): a 1ª amostra (`[data-swatch]`) tem `style` com `background: var(--chart-1)` e `aria-hidden="true"`.
   - `it('positions the tooltip at x and y')`: `x={120}` e `y={40}` dão `left: 120px` e `top: 40px` no `style`.
   - `it('uses the given id and generates one otherwise')`: com `id="dica"`, o `tooltip` tem `id="dica"`; sem `id`, tem um `id` não vazio.
   - `it('describes the chart group through aria-describedby')` (RF-17): `<div role="group" aria-label="Sessões por dia" aria-describedby="dica"><ChartTooltip id="dica" ... /></div>`; `getByRole('group', { name: 'Sessões por dia', description: /Ter/ })` existe.
   - `it('has no focusable element')`: nenhum `button`, `a` nem `[tabindex]` dentro do `tooltip`.
   - `it('passes className, style, data attributes and ref to the tooltip')`: `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="dica"` e `ref` chegam ao `div` com `role="tooltip"`; o `style` mantém `left` e `top`.
   - `it('animates only with motion tokens and stops with reduced motion')` (RNF-06): todo `transition` e `animation` do `css` usa `var(--motion-`; `css` casa com `/@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\{[^}]*animation:\s*none/`.
   - `it('colors text only with text tokens')` (RNF-08): `css` não contém `--chart-`; os blocos `.root`, `.title`, `.name` e `.value` têm `color: var(--text)` ou `color: var(--text-muted)` quando declaram `color`; os elementos de texto (`[data-name]`, `[data-value]`, o título) não têm `style` com `color`.
   Confira: `pnpm vitest run src/chart-tooltip` falha porque `./chart-tooltip` não existe.
2. `src/chart-legend/chart-legend.test.tsx` (criar): importe `ChartLegend` de `./chart-legend`, `userEvent` de `@testing-library/user-event` e `useState`; `const css = readFileSync(join(import.meta.dirname, 'chart-legend.module.css'), 'utf8')`; `SERIES = [{ key: 'leitura', name: 'Leitura' }, { key: 'escrita', name: 'Escrita' }, { key: 'revisao', name: 'Revisão' }]`; um `Harness` com `const [hidden, setHidden] = useState<readonly string[]>([])` e `onToggle={(keys) => setHidden((h) => keys.every((k) => h.includes(k)) ? h.filter((k) => !keys.includes(k)) : [...h, ...keys])}`, que repassa `series` e `labels`. Testes:
   - `it('has no axe violations')`: `Harness` com uma série desligada (clique em `Revisão` antes do axe).
   - `it('lists every series with its color and name')` (RF-16): `getByRole('list', { name: 'Legenda' })` com 3 `button`, de nomes `Leitura`, `Escrita` e `Revisão`; a amostra de cada um (`[data-swatch]`) tem `style` com `--swatch: var(--chart-1)`, `var(--chart-2)` e `var(--chart-3)`.
   - `it('toggles a series on click and announces it with aria-pressed')` (CT-15): todos começam com `aria-pressed="true"`; clique em `Escrita` deixa `aria-pressed="false"`; outro clique volta a `true`.
   - `it('toggles a series with the keyboard')` (CT-15, [project/testing-03]): `user.tab()` foca `Leitura`; `user.keyboard('{Enter}')` deixa `aria-pressed="false"`; `user.tab()` foca `Escrita`; `user.keyboard(' ')` deixa `aria-pressed="false"`; `user.keyboard(' ')` de novo volta a `true`.
   - `it('keeps the other colors when a series is hidden')` (RN-01, RF-16): depois de desligar `Leitura`, as amostras de `Escrita` e `Revisão` continuam com `var(--chart-2)` e `var(--chart-3)`.
   - `it('calls onToggle with the keys of the item')` (RF-16): com `onToggle = vi.fn()`, clique em `Escrita` chama `onToggle` com `['escrita']`.
   - `it('groups the overflow in Outros and toggles all of its keys')` (RF-08, RN-02): com 10 séries (`s1` a `s10`), há 9 botões, o último `Outros` com amostra `var(--border-strong)`; clique nele chama `onToggle` com `['s9', 's10']`; com `hiddenKeys={['s9', 's10']}`, `Outros` tem `aria-pressed="false"`.
   - `it('respects a fixed color slot')` (RF-07): `[{ key: 'a', name: 'A' }, { key: 'b', name: 'B', colorSlot: 1 }]` dá `var(--chart-2)` à `A` e `var(--chart-1)` à `B`.
   - `it('accepts other labels')` (RF-21): `labels={{ legend: 'Legend', others: 'Others' }}` com 10 séries dá `getByRole('list', { name: 'Legend' })` e o botão `Others`.
   - `it('shows a hidden series with a hollow swatch and muted text')` (RF-16): `css` tem um bloco `[aria-pressed='false']` com `color: var(--text-muted)` e um bloco `[aria-pressed='false'] .swatch` com `background: none`.
   - `it('shows the focus ring')`: `css` tem `.item:focus-visible` com `outline:` e `var(--primary)`.
   - `it('passes className, style, data attributes and ref to the list')`: `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="legenda"` e `ref` chegam ao `ul`.
   - `it('animates only with motion tokens and stops with reduced motion')` (RNF-06): todo `transition` do `css` usa `var(--motion-`; o bloco `@media (prefers-reduced-motion: reduce)` tem `transition: none`.
   - `it('colors text only with text tokens')` (RNF-08): `css` não contém `--chart-`; os `color:` de `css` são só `var(--text)` ou `var(--text-muted)`; o nome de cada botão não tem `style`.
   Confira: `pnpm vitest run src/chart-legend` falha porque `./chart-legend` não existe.
3. `src/chart-tooltip/chart-tooltip.types.ts` (criar): `export interface ChartTooltipItem { key: string; name: string; color: string; value: string }` (JSDoc: `color` é uma cor de série como `var(--chart-1)`; `value` já vem formatado por `formatValue`) e `export interface ChartTooltipProps extends Omit<ComponentPropsWithRef<'div'>, 'title' | 'children'> { title: string; items: readonly ChartTooltipItem[]; x: number; y: number }`, com JSDoc em pt-br em cada prop (`title`: a categoria; `x` e `y`: posição em px dentro do contêiner do gráfico, que tem `position: relative`).
4. `src/chart-tooltip/chart-tooltip.tsx` (criar): `export function ChartTooltip({ title, items, x, y, id, className, style, ...rest }: ChartTooltipProps)`; `const fallbackId = useId();`; JSX: `<div {...rest} id={id ?? fallbackId} role="tooltip" className={[styles.root, className].filter(Boolean).join(' ')} style={{ ...style, left: x, top: y }}><p className={styles.title}>{title}</p><ul className={styles.list}>{items.map((item) => (<li key={item.key} className={styles.item}><span data-swatch aria-hidden="true" className={styles.swatch} style={{ background: item.color }} /><span data-name className={styles.name}>{item.name}</span><span data-value className={styles.value}>{item.value}</span></li>))}</ul></div>`. Reexporte `export type { ChartTooltipProps, ChartTooltipItem } from './chart-tooltip.types';`. Sem estado, sem evento.
5. `src/chart-tooltip/chart-tooltip.module.css` (criar), só com tokens:
   - `.root { position: absolute; z-index: var(--z-popover); min-width: calc(var(--space) * 36); padding: var(--s2) var(--s3); border: calc(var(--space) / 4) solid var(--border); border-radius: var(--radius-md); background: var(--surface); box-shadow: var(--shadow-md); color: var(--text); font-family: var(--font-body); font-size: var(--font-size-sm); pointer-events: none; transform: translate(-50%, -100%); animation: chart-tooltip-in var(--motion-fast) var(--motion-ease-enter); }`
   - `.title { margin: 0 0 var(--s1); font-weight: var(--font-weight-semibold); }`
   - `.list { display: grid; gap: var(--s1); margin: 0; padding: 0; list-style: none; }`
   - `.item { display: flex; align-items: center; gap: var(--s2); }`
   - `.swatch { flex: none; width: calc(var(--space) * 2.5); height: calc(var(--space) * 2.5); border-radius: var(--radius-pill); }`
   - `.name { flex: 1; color: var(--text-muted); }`
   - `.value { color: var(--text); font-weight: var(--font-weight-semibold); font-variant-numeric: tabular-nums; }`
   - `@keyframes chart-tooltip-in { from { opacity: 0; } to { opacity: 1; } }`
   - `@media (prefers-reduced-motion: reduce) { .root { animation: none; } }`
   Confira: `pnpm vitest run src/chart-tooltip` passa.
6. `src/chart-legend/chart-legend.types.ts` (criar): `export interface ChartLegendProps<K extends string = string> extends Omit<ComponentPropsWithRef<'ul'>, 'children'> { series: readonly ChartSeries<K>[]; hiddenKeys: readonly K[]; onToggle: (keys: readonly K[]) => void; labels?: Partial<ChartLabels> }`, com `ChartSeries` e `ChartLabels` importados de `../chart-core/chart-core.types` e JSDoc em pt-br (`onToggle` recebe as chaves que o item representa: uma série ou, em "Outros", todas as excedentes; quem guarda `hiddenKeys` é o `ChartFrame` ou o produto).
7. `src/chart-legend/chart-legend.tsx` (criar): `export function ChartLegend<K extends string>({ series, hiddenKeys, onToggle, labels, className, ...rest }: ChartLegendProps<K>)`:
   - `const texts = { ...DEFAULT_CHART_LABELS, ...labels };` e `const { all } = resolveSeries(series, [], texts.others);` (a cor vem da lista inteira, nunca das séries visíveis, RN-01).
   - `const isVisible = (keys: readonly K[]) => !keys.every((k) => hiddenKeys.includes(k));`.
   - JSX: `<ul {...rest} aria-label={texts.legend} className={[styles.root, className].filter(Boolean).join(' ')}>{all.map((item) => (<li key={item.key}><button type="button" className={styles.item} aria-pressed={isVisible(item.keys)} data-series={item.key} onClick={() => { onToggle(item.keys); }}><span data-swatch aria-hidden="true" className={styles.swatch} style={{ '--swatch': item.color } as CSSProperties} /><span>{item.name}</span></button></li>))}</ul>`.
   - Reexporte `export type { ChartLegendProps } from './chart-legend.types';`.
8. `src/chart-legend/chart-legend.module.css` (criar), só com tokens:
   - `.root { display: flex; flex-wrap: wrap; gap: var(--s2) var(--s4); margin: 0; padding: 0; list-style: none; font-family: var(--font-body); font-size: var(--font-size-sm); }`
   - `.item { display: inline-flex; align-items: center; gap: var(--s2); padding: var(--s1) var(--s2); border: 0; border-radius: var(--radius-sm); background: none; color: var(--text); font: inherit; cursor: pointer; transition: background-color var(--motion-fast) var(--motion-ease-standard); }`
   - `.item:hover { background: var(--surface-hover); }`
   - `.item:focus-visible { outline: calc(var(--space) / 2) solid var(--primary); outline-offset: calc(var(--space) / 2); }`
   - `.swatch { flex: none; width: calc(var(--space) * 3); height: calc(var(--space) * 3); border: calc(var(--space) / 2) solid var(--swatch); border-radius: var(--radius-pill); background: var(--swatch); transition: background-color var(--motion-fast) var(--motion-ease-standard); }`
   - `.item[aria-pressed='false'] { color: var(--text-muted); }` e `.item[aria-pressed='false'] .swatch { background: none; }` (amostra vazada, borda na cor da série, sem riscar o nome).
   - `@media (prefers-reduced-motion: reduce) { .item, .swatch { transition: none; } }`
   Confira: `pnpm vitest run src/chart-legend src/chart-tooltip` passa.
9. Rode `pnpm exec prettier --write src/chart-legend src/chart-tooltip` e depois os seis primeiros comandos da Verificação (até o limite de 200 linhas). Confira: todos terminam com código 0.
10. `vostok/work/tasks/SPEC-007/figma/variaveis-chart.json` (ler): confira que a TASK-04 criou as variáveis. Confira: `grep -o 'chart/[1-8]' vostok/work/tasks/SPEC-007/figma/variaveis-chart.json | sort -u | wc -l` imprime `8`; com outro número, **pare** e avise que a TASK-04 não terminou.
11. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1` ("Fundamentos e componentes"); `loadAllPagesAsync` não funciona no conector: entre na página com `await figma.setCurrentPageAsync(figma.root.children.find((p) => p.id === '0:1'))`. Confira: as duas skills carregadas na sessão.
12. Figma, página `0:1` (criar): procure um nó `SECTION` chamado `Gráficos` na página; sem ele, crie-o à direita do nó mais à direita da página (`x` = maior `x + width` dos filhos da página + 200, `y` = o menor `y` dos filhos), sem sobrepor nada. Monte os dois componentes dentro dela, lado a lado, com 80 px entre eles. Confira: `get_metadata` da página mostra a seção `Gráficos`.
13. Figma, seção `Gráficos` (criar): monte o `ChartTooltip` e depois o `ChartLegend`, cada um como `COMPONENT` simples (sem conjunto de variantes: nenhum tem `orientation`, `layout` nem `variant`), com o nome exportado. Dados de exemplo fixos: séries `Leitura` (`chart/1`), `Escrita` (`chart/2`) e `Revisão` (`chart/3`); categoria `Ter`; valores `1.234`, `860` e `312,5`. Traduza o CSS dos passos 5 e 8 pela tabela do passo 5 de `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (`var(--<cor>)` → `color/<cor>`, `var(--s<N>)` → `space/<N>`, `calc(var(--space) * <M>)` → `space/<M>`, `var(--radius-<chave>)` → `radius/<chave>`, `var(--shadow-md)` → estilo de efeito `shadow-md`, fonte do corpo com peso semibold → estilo `body-strong/sm`, sem peso → `body/sm`), mais `var(--chart-N)` → variável `chart/N` e `var(--border-strong)` → `color/border-strong`. Cor de preenchimento e de traço pelo `setBoundVariableForPaint`; raio, padding e gap pelo `setBoundVariable`; texto pelo `textStyleId`. Largura de traço fica como número.
   - `ChartTooltip`: auto-layout vertical, padding `space/3` nas laterais e `space/2` em cima e embaixo, gap `space/1`, largura mínima 144 (`minWidth`, ligada a `space/36` se o `setBoundVariable('minWidth', ...)` aceitar), preenchimento `color/surface`, traço de 1 em `color/border`, raio `radius/md`, efeito `shadow-md`. Filhos: texto `Ter` (`body-strong/sm`, `color/text`) e um frame `Lista` (auto-layout vertical, gap `space/1`) com três linhas (auto-layout horizontal, gap `space/2`, alinhamento ao centro): elipse 10 × 10 com preenchimento `chart/N`, nome (`body/sm`, `color/text-muted`, preenchendo a largura) e valor (`body-strong/sm`, `color/text`).
   - `ChartLegend`: auto-layout horizontal com quebra (`layoutWrap = 'WRAP'`), gap `space/4` e `counterAxisSpacing` `space/2`. Três itens (auto-layout horizontal, padding `space/1` em cima e embaixo e `space/2` nas laterais, gap `space/2`, raio `radius/sm`, sem preenchimento): elipse 12 × 12 com traço de 2 em `chart/N` e preenchimento `chart/N`, e o nome (`body/sm`, `color/text`). O 3º item, `Revisão`, mostra a série desligada: elipse sem preenchimento (só o traço `chart/3`) e o nome em `color/text-muted`.
   - Descrição de cada componente com exatamente duas linhas: `@ishtar-sink/vega · ChartTooltip` e `src/chart-tooltip/`; `@ishtar-sink/vega · ChartLegend` e `src/chart-legend/`.
   - Tire `get_screenshot` de cada um e compare com o CSS dos passos 5 e 8; corrija a diferença antes de seguir.
   Confira: `get_metadata` da seção `Gráficos` lista `ChartTooltip` e `ChartLegend`.
14. `vostok/work/tasks/SPEC-007/figma/chart-tooltip.json` e `vostok/work/tasks/SPEC-007/figma/chart-legend.json` (criar): rode com `use_figma` o script abaixo uma vez com `NOME = "ChartTooltip"` e outra com `NOME = "ChartLegend"`, sem mudar nada além do que a skill `figma-use` exigir para devolver o valor, e grave o JSON devolvido, sem edição, no arquivo da pasta (`chart-tooltip.json`, `chart-legend.json`). O `unbound` soma os preenchimentos e traços sem variável nem estilo, os raios, paddings e gaps sem variável e os textos sem estilo; a `assinatura` é a do passo 4 da skill `figma-to-spec`, só sobre o nó do componente. Confira: `node -e 'for (const p of ["chart-tooltip", "chart-legend"]) { const c = require("./vostok/work/tasks/SPEC-007/figma/" + p + ".json"); console.log(c.name, c.type, c.unbound, c.assinatura); }'` imprime `ChartTooltip COMPONENT 0 <8 hex>` e `ChartLegend COMPONENT 0 <8 hex>`.

   ```js
   const NOME = "ChartTooltip";
   const pagina = figma.root.children.find((p) => p.id === "0:1");
   await figma.setCurrentPageAsync(pagina);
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
   const c = pagina.findOne((n) => n.name === NOME && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
   if (!c) return { name: NOME, faltando: true };
   const set = c.type === "COMPONENT_SET";
   return {
     name: c.name,
     id: c.id,
     type: c.type,
     secao: c.parent.type === "SECTION" ? c.parent.name : null,
     description: c.description,
     variants: set ? c.children.map((v) => v.name) : [],
     unbound: set ? c.children.reduce((s, v) => s + conta(v), 0) : conta(c),
     assinatura: assinatura(c),
   };
   ```
15. `docs/figma.md` (alterar): no fim da tabela da seção `## Componentes` (depois da última linha que começa com `| `, antes da linha em branco), acrescente `| ChartTooltip | 5 | <id> | em dia |` e `| ChartLegend | 5 | <id> | em dia |`, nessa ordem, no formato exato `| <Nome> | 5 | <id> | em dia |`, com o `id` de cada JSON do passo 14, sem crases. Não mude as outras linhas nem as outras seções. Confira: `grep -E '^\| Chart(Tooltip|Legend) \| 5 \| ' docs/figma.md` imprime as duas linhas.
16. `docs/figma-retrato.json` (alterar): rode o comando abaixo, que tira as entradas antigas dos dois nomes (se houver), insere cada uma antes do primeiro nome maior pela `localeCompare` (sem reordenar o resto da lista, cuja ordem veio do Figma) e grava `gerado_em` com a data do dia. Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'const r = require("./docs/figma-retrato.json"); console.log(r.componentes.filter((c) => c.nome.startsWith("Chart")).map((c) => c.nome).join(" "))'` imprime `ChartLegend ChartTooltip`.

   ```bash
   HOJE=$(date +%F) node -e '
   const fs = require("fs");
   const f = "docs/figma-retrato.json";
   const r = JSON.parse(fs.readFileSync(f, "utf8"));
   for (const p of ["chart-legend", "chart-tooltip"]) {
     const c = JSON.parse(fs.readFileSync("vostok/work/tasks/SPEC-007/figma/" + p + ".json", "utf8"));
     r.componentes = r.componentes.filter((x) => x.nome !== c.name);
     const i = r.componentes.findIndex((x) => x.nome.localeCompare(c.name) > 0);
     r.componentes.splice(i < 0 ? r.componentes.length : i, 0, { nome: c.name, no: c.id, variantes: 1, assinatura: c.assinatura });
   }
   r.gerado_em = process.env.HOJE;
   fs.writeFileSync(f, JSON.stringify(r, null, 2) + "\n");
   '
   ```
17. Verificação (rodar): rode o bloco inteiro da Verificação. Se aparecer `faltando`, `variantes_diferentes`, `descricao_errada`, `fora_da_secao`, `mapa_faltando` ou `retrato_faltando`, corrija no Figma, em `docs/figma.md` ou em `docs/figma-retrato.json` e repita os passos 14 a 16; com `sem_variavel` maior que 0, ligue o valor solto à variável ou ao estilo e repita o passo 14. Uma linha `codigo_divergente` quer dizer que um tipo ganhou prop de variação: **pare** e avise. Confira: o bloco termina com código 0.
18. Evidência manual (gerar): tire `get_screenshot` da seção `Gráficos` (ou dos dois componentes, se a seção já tiver outros) e anexe a imagem como `legenda-dica-figma.png`. Confira: a imagem mostra a dica com a categoria e três séries e a legenda com a 3ª série desligada.
