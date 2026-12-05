### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (RF-08, RF-10 a RF-13, CT-07, CT-13, "Contratos e interfaces", decisões 14 e 15)
- `vostok/work/tasks/SPEC-005/figma/arquivo.json`
- `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json`
- `vostok/work/tasks/SPEC-005/figma/componentes-icones.json`
- `docs/figma.md`
- `src/empty-state/empty-state.tsx`, `src/error-state/error-state.tsx`, `src/loading-state/loading-state.tsx`, `src/progress-bar/progress-bar.tsx` e o `*.module.css` de cada pasta
- `src/disclosure/disclosure.types.ts`, `src/disclosure/disclosure.tsx`, `src/disclosure/accordion.tsx`, `src/disclosure/disclosure.module.css`
- `src/bottom-sheet/bottom-sheet.types.ts`, `src/bottom-sheet/bottom-sheet.tsx`, `src/bottom-sheet/bottom-sheet.module.css`
- `src/app-shell/app-shell.types.ts`, `src/app-shell/app-shell.tsx`, `src/app-shell/topbar.tsx`, `src/app-shell/sidebar.tsx`, `src/app-shell/bottom-nav.tsx`, `src/app-shell/nav-link.tsx` e os `*.module.css` da pasta
- `src/focus-header/focus-header.types.ts`, `src/focus-header/focus-header.tsx`, `src/focus-header/focus-header.module.css`
- `src/form-layout/form-layout.tsx`, `src/form-layout/form-layout.module.css`
- `src/card-link/card-link.types.ts`, `src/card-link/card-link.tsx`, `src/card-link/card-button.tsx`, `src/card-link/card-link.module.css`, `src/card/card.tsx`
- `src/view-switcher/view-switcher.tsx`, `src/view-switcher/view-switcher.module.css`
- `src/brand-logo/brand-logo.tsx`, `src/item-swatch/item-swatch.tsx`, `src/item-swatch/palette.ts` e o `*.module.css` de cada pasta
- `src/prose/index.ts`, `src/prose/prose.types.ts`, `src/prose/prose.tsx`, `src/prose/prose.module.css`
- `src/theme/tokens.ts`

### Mudar

- `docs/figma.md` (alterar): acrescentar na tabela "Componentes" uma linha por componente do lote 3 (EmptyState, ErrorState, LoadingState, Skeleton, ProgressBar, Disclosure, Accordion, BottomSheet, AppShell, Topbar, Sidebar, BottomNav, FocusHeader, FormGrid, FormActions, CardLink, CardButton, ViewSwitcher, BrandLogo, ItemSwatch, Prose), com o lote, o node-id do retrato e o estado "em dia".

### Passos

1. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): anote o `fileKey` e a página onde os componentes são montados: a página `Componentes` de `pages` ou, sem ela (limite de páginas, FA-03), a página que divide fundamentos e componentes. Confira: `node -e 'const a = require("./vostok/work/tasks/SPEC-005/figma/arquivo.json"); console.log(a.fileKey, a.pages.map((p) => p.name).join(" | "))'` imprime o `fileKey` e a página.
2. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Confira: as duas skills carregadas na sessão.
3. `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json` e `vostok/work/tasks/SPEC-005/figma/componentes-icones.json` (ler): confira que Button, IconButton e TextField e os ícones `CloseIcon`, `MenuIcon`, `ChevronDownIcon`, `ListIcon`, `GridIcon`, `HomeIcon`, `BookOpenIcon` e `LayersIcon` já existem, porque o lote 3 usa instâncias deles. Confira: `node -e 'const n = [...require("./vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json"), ...require("./vostok/work/tasks/SPEC-005/figma/componentes-icones.json")].map((c) => c.name); console.log(["Button", "IconButton", "TextField", "CloseIcon", "MenuIcon", "ChevronDownIcon", "ListIcon", "GridIcon", "HomeIcon", "BookOpenIcon", "LayersIcon"].filter((x) => !n.includes(x)).length)'` imprime `0`; com outro número, **pare** e avise que a TASK-06 ou a TASK-07 não terminou.
4. Figma, página de componentes (criar): com `use_figma`, crie uma seção (nó `SECTION`) chamada `Lote 3`, à direita das seções que já existem na página, sem sobrepor nenhuma. Monte todos os componentes deste lote dentro dela. Confira: `get_metadata` da página mostra a seção `Lote 3`.
5. Figma, seção `Lote 3` (criar): monte os 21 componentes desta tabela, na ordem de montagem "EmptyState, ErrorState, Skeleton, LoadingState, ProgressBar, Disclosure, Accordion, BottomSheet, Topbar, Sidebar, BottomNav, AppShell, FocusHeader, FormGrid, FormActions, CardLink, CardButton, ViewSwitcher, BrandLogo, ItemSwatch, Prose", que põe antes os componentes usados por outros do lote. Os eixos e os valores foram levantados nas uniões de tipos de `variant`, `tone` e `size` e nas props `loading` e `error` de cada pasta (RF-10, RF-11); a Verificação compara o retrato com esta tabela e confere que o código ainda tem essas uniões. Os exports extras das pastas entram aqui (Skeleton em `src/loading-state`, Accordion em `src/disclosure`, Topbar, Sidebar e BottomNav em `src/app-shell`, FormGrid e FormActions em `src/form-layout`, CardButton em `src/card-link`). Os componentes sem eixo ficam como componente simples (CB-02). As props `type` do Accordion, `placement` do BottomSheet e `mobileNav` do AppShell não são eixos (RF-10 só conta `variant`, `tone` e `size`): monte com o valor padrão do código. O FormActions não está na lista de interativos de RF-11, mas tem a prop `loading`: o eixo `state` dele tem só `default` e `loading` (CT-07).

   | Componente | Pasta | Eixos e valores | Variantes | Fonte no código | Usa instâncias de |
   |---|---|---|---|---|---|
   | EmptyState | `src/empty-state/` | - (componente simples) | 1 | `EmptyStateProps` em `src/empty-state/empty-state.tsx`: sem `variant`, `tone` nem `size` | - |
   | ErrorState | `src/error-state/` | - (componente simples) | 1 | `ErrorStateProps` em `src/error-state/error-state.tsx`: sem `variant`, `tone` nem `size` | Button |
   | LoadingState | `src/loading-state/` | - (componente simples) | 1 | `LoadingStateProps` em `src/loading-state/loading-state.tsx`: sem `variant`, `tone` nem `size` | Skeleton |
   | Skeleton | `src/loading-state/` | - (componente simples) | 1 | `SkeletonProps` em `src/loading-state/loading-state.tsx`: sem `variant`, `tone` nem `size` | - |
   | ProgressBar | `src/progress-bar/` | - (componente simples) | 1 | `ProgressBarProps` em `src/progress-bar/progress-bar.tsx`: sem `variant`, `tone` nem `size` | - |
   | Disclosure | `src/disclosure/` | `tone`: default, accent, warning, info × `state`: default, hover, focus, disabled | 16 | `DisclosureTone` em `src/disclosure/disclosure.types.ts` (`tone?: DisclosureTone`); interativo (RF-11) | ChevronDownIcon |
   | Accordion | `src/disclosure/` | `state`: default, hover, focus, disabled | 4 | `AccordionProps` em `src/disclosure/disclosure.types.ts`: sem `variant`, `tone` nem `size`; interativo (RF-11) | Disclosure |
   | BottomSheet | `src/bottom-sheet/` | - (componente simples) | 1 | `BottomSheetProps` em `src/bottom-sheet/bottom-sheet.types.ts`: sem `variant`, `tone` nem `size` | IconButton, CloseIcon |
   | AppShell | `src/app-shell/` | - (componente simples) | 1 | `AppShellProps` em `src/app-shell/app-shell.types.ts`: sem `variant`, `tone` nem `size` | Topbar, Sidebar, BottomNav, IconButton, MenuIcon |
   | Topbar | `src/app-shell/` | - (componente simples) | 1 | `TopbarProps` em `src/app-shell/topbar.types.ts`: sem `variant`, `tone` nem `size` | - |
   | Sidebar | `src/app-shell/` | - (componente simples) | 1 | `SidebarProps` em `src/app-shell/sidebar.types.ts`: sem `variant`, `tone` nem `size` | HomeIcon, BookOpenIcon, LayersIcon nos itens |
   | BottomNav | `src/app-shell/` | - (componente simples) | 1 | `BottomNavProps` em `src/app-shell/bottom-nav.types.ts`: sem `variant`, `tone` nem `size` | HomeIcon, BookOpenIcon, LayersIcon nos itens |
   | FocusHeader | `src/focus-header/` | - (componente simples) | 1 | `FocusHeaderProps` em `src/focus-header/focus-header.types.ts`: sem `variant`, `tone` nem `size` | IconButton, CloseIcon, ProgressBar |
   | FormGrid | `src/form-layout/` | - (componente simples) | 1 | `FormGridProps` em `src/form-layout/form-layout.tsx`: sem `variant`, `tone` nem `size` | TextField (dois campos de exemplo) |
   | FormActions | `src/form-layout/` | `state`: default, loading | 2 | `FormActionsProps` em `src/form-layout/form-layout.tsx`: sem `variant`, `tone` nem `size`; `loading?: boolean` | Button |
   | CardLink | `src/card-link/` | `tone`: default, primary, accent, success, warning, danger, info × `state`: default, hover, focus, disabled | 28 | `CardLinkProps` em `src/card-link/card-link.types.ts` (`tone?: CardTone`), com `CardTone` em `src/card/card.tsx`; interativo (RF-11) | - |
   | CardButton | `src/card-link/` | `tone`: default, primary, accent, success, warning, danger, info × `state`: default, hover, focus, disabled | 28 | `CardButtonProps` em `src/card-link/card-link.types.ts` (`tone?: CardTone`), com `CardTone` em `src/card/card.tsx`; interativo (RF-11) | - |
   | ViewSwitcher | `src/view-switcher/` | `state`: default, hover, focus, disabled | 4 | `ViewSwitcherProps` em `src/view-switcher/view-switcher.tsx`: sem `variant`, `tone` nem `size`; interativo (RF-11) | ListIcon, GridIcon nas opções |
   | BrandLogo | `src/brand-logo/` | - (componente simples) | 1 | `BrandLogoProps` em `src/brand-logo/brand-logo.tsx`: sem `variant`, `tone` nem `size` | variáveis `gradient/brand-*` |
   | ItemSwatch | `src/item-swatch/` | - (componente simples) | 1 | `ItemSwatchProps` em `src/item-swatch/item-swatch.tsx`: sem `variant`, `tone` nem `size` | variáveis `item-palette/1-*` |
   | Prose | `src/prose/` | `size`: base, reading | 2 | `ProseSize` em `src/prose/prose.types.ts` (`size?: ProseSize`); exportado por `src/prose/index.ts` | - |

   Total: 84 variantes. Para cada componente, nesta sequência:
   1. Leia o `.tsx` e o `*.module.css` da pasta e monte a variante base (todos os eixos no primeiro valor da tabela) em auto-layout, com a estrutura de elementos do JSX e os textos padrão das constantes da pasta (`*.constants.ts` ou `DEFAULT_*`); sem texto padrão, use um texto curto em português, como "Categoria".
   2. Traduza cada valor do CSS pela tabela abaixo; nenhum preenchimento, traço, raio, padding, gap ou texto fica sem variável ou estilo (RF-12):

   | No `*.module.css` | No Figma |
   |---|---|
   | `var(--<cor>)`, como `var(--text-muted)` | variável `color/<cor>`, como `color/text-muted` |
   | `var(--radius-<chave>)` | variável `radius/<chave>` |
   | `var(--s<N>)` | variável `space/<N>` |
   | `var(--space)` | variável `space/1` |
   | `calc(var(--space) * <M>)`, inclusive fração e negativo | variável `space/<M>`, com o ponto da fração trocado por `_`, como `space/0_5` ou `space/-1` |
   | `calc(var(--space) / <d>)` | variável do múltiplo `1/d`, com o ponto trocado por `_`, como `space/0_25` para `/ 4` e `space/-0_25` para `/ -4` |
   | `var(--font-display)` com `var(--font-weight-bold)` | estilo de texto `display/<tamanho>` |
   | `var(--font-display)` com `var(--font-weight-semibold)` | estilo `display-semibold/<tamanho>` |
   | `var(--font-display)` com `var(--font-weight-extrabold)` | estilo `display-extrabold/<tamanho>` |
   | `var(--font-body)` sem peso ou com peso regular | estilo `body/<tamanho>` |
   | `var(--font-body)` com `var(--font-weight-semibold)` ou `var(--font-weight-bold)` | estilo `body-strong/<tamanho>` |
   | `var(--shadow-<chave>)` | estilo de efeito `shadow-<chave>` |
   | `var(--<nome>-gradient)`, como `var(--brand-gradient)` | gradiente linear de 135° com as paradas ligadas a `gradient/<nome>-start` e `gradient/<nome>-end` |
   | par `[início, fim]` de `itemPalette` (ItemSwatch) | gradiente linear de 135° com as paradas ligadas a `item-palette/<n>-start` e `item-palette/<n>-end` |

   O `<tamanho>` é a chave de `var(--font-size-<tamanho>)` no seletor; sem `font-size` no seletor, vale o do elemento pai e, na raiz, `base`. Cor de preenchimento e de traço se liga pelo `setBoundVariableForPaint`; raio, padding e gap, pelo `setBoundVariable`; texto, pelo `textStyleId`. Largura de traço, opacidade e tamanho fixo de ícone ficam como número.

   3. Onde o JSX renderiza outro componente da Vega ou um ícone (coluna "Usa instâncias de"), use uma instância do componente do arquivo, na variante que o código usa, nunca uma cópia desenhada.
   4. Duplique a variante base para cada combinação dos eixos (produto completo) e aplique em cada cópia a regra do CSS do valor:

   | Valor do eixo | Regra no `*.module.css` que vira a variante |
   |---|---|
   | `default` | a regra base do seletor |
   | `hover` | `:hover` (inclusive `:hover:not(:disabled)`) |
   | `focus` | `:focus-visible` ou `:focus-within`, com o anel de foco |
   | `disabled` | `:disabled`, `[aria-disabled='true']` ou `[data-disabled]` |
   | `error` | `[aria-invalid='true']` ou a classe de erro, com a mensagem de erro (`role="alert"`) abaixo do campo, com o texto "Campo obrigatório" |
   | `loading` | `[aria-busy='true']` ou a classe de carregamento |
   | valor de `variant`, `tone` ou `size` | a classe `.<valor>` ou o atributo `[data-<eixo>='<valor>']` com esse valor |

   5. Junte as variantes com `figma.combineAsVariants` e zere o raio do conjunto com `cornerRadius = 0`, que o Figma cria com 5 nos cantos (KNW-002); o conjunto tem o nome exportado (RN-03) e cada variante o nome `<eixo>=<valor>` (RN-04), com os eixos na ordem da tabela, separados por `, `, como `tone=primary, state=hover`. Componente sem eixo (CB-02) fica como `COMPONENT` simples, sem conjunto.
   6. Grave a descrição do conjunto (ou do componente simples) com exatamente duas linhas: `@ishtar-sink/vega · <NomeExportado>` e `src/<pasta>/`, com a pasta da tabela (RF-13); o Prose usa o subcaminho: `@ishtar-sink/vega/prose · Prose` e `src/prose/`.
   7. Tire `get_screenshot` do conjunto e compare com o JSX e o CSS: cores, raios, espaços, tipografia e ícones; corrija a diferença antes do próximo componente.

   Confira: `get_metadata` da seção `Lote 3` lista os 21 nomes da tabela.
6. `vostok/work/tasks/SPEC-005/figma/componentes-lote3.json` (criar): rode com `use_figma` o script de leitura abaixo, sem mudar nada além do que a skill `figma-use` exigir para devolver o valor, e grave o JSON devolvido, sem edição, nesse caminho. O `unbound` soma, em cada variante e em todos os descendentes, os preenchimentos e traços sem variável nem estilo, os raios, paddings e gaps sem variável e os textos sem estilo. Confira: `node -e 'console.log(require("./vostok/work/tasks/SPEC-005/figma/componentes-lote3.json").length)'` imprime `21`.

   ```js
   const NOMES = ["EmptyState", "ErrorState", "LoadingState", "Skeleton", "ProgressBar", "Disclosure", "Accordion", "BottomSheet", "AppShell", "Topbar", "Sidebar", "BottomNav", "FocusHeader", "FormGrid", "FormActions", "CardLink", "CardButton", "ViewSwitcher", "BrandLogo", "ItemSwatch", "Prose"];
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
   const saida = [];
   for (const nome of NOMES) {
     const c = figma.root.findOne((n) => n.name === nome && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
     if (!c) continue;
     const set = c.type === "COMPONENT_SET";
     const eixos = set ? Object.fromEntries(Object.entries(c.componentPropertyDefinitions).filter(([, d]) => d.type === "VARIANT").map(([k, d]) => [k, d.variantOptions])) : {};
     saida.push({ name: c.name, id: c.id, type: c.type, description: c.description, variantAxes: eixos, variants: set ? c.children.map((v) => v.name) : [], unbound: set ? c.children.reduce((s, v) => s + conta(v), 0) : conta(c) });
   }
   return saida;
   ```
7. `docs/figma.md` (alterar): no fim da tabela da seção `## Componentes`, acrescente uma linha por componente, na ordem EmptyState, ErrorState, LoadingState, Skeleton, ProgressBar, Disclosure, Accordion, BottomSheet, AppShell, Topbar, Sidebar, BottomNav, FocusHeader, FormGrid, FormActions, CardLink, CardButton, ViewSwitcher, BrandLogo, ItemSwatch, Prose, no formato `| <Nome> | 3 | <id do retrato> | em dia |`, com o `id` copiado de `componentes-lote3.json` sem crases. Não mude as outras linhas nem as outras seções. Confira: `grep -c '^| [A-Za-z]* | 3 | ' docs/figma.md` conta as linhas do lote 3 e imprime `21`.
8. Verificação (rodar): rode o bloco da Verificação. Se uma linha `variante_faltando`, `variante_extra`, `descricao_diferente`, `mapa_faltando` ou `codigo_divergente` aparecer, corrija no Figma ou no `docs/figma.md` e repita os passos 6 e 7. Uma linha `codigo_divergente <Nome>` quer dizer que o código mudou depois do detalhamento: **pare** e avise, sem mudar a tabela do passo 5. Confira: o bloco termina com código 0 e `unbound=0`.
9. Evidência manual (gerar): tire `get_screenshot` da seção `Lote 3` e anexe a imagem como `lote3-figma.png`. Confira: a imagem mostra os 21 componentes com todas as variantes.
