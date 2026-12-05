### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (RF-09, RF-10, RF-12, RF-13, CT-14, "Contratos e interfaces")
- `vostok/work/tasks/SPEC-005/figma/arquivo.json`
- `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json`
- `vostok/work/tasks/SPEC-005/figma/componentes-icones.json`
- `docs/figma.md`
- `src/timer/timer.types.ts`, `src/timer/timer.tsx`, `src/timer/timer.constants.ts`, `src/timer/timer.module.css`
- `src/countdown/countdown.types.ts`, `src/countdown/countdown.tsx`, `src/countdown/countdown.constants.ts`, `src/countdown/countdown.module.css`
- `src/connection-status/connection-status.types.ts`, `src/connection-status/connection-status.tsx`, `src/connection-status/connection-status.constants.ts`, `src/connection-status/connection-status.module.css`
- `src/theme/tokens.ts`

### Mudar

- `docs/figma.md` (alterar): acrescentar na tabela "Componentes" uma linha por componente do lote 4 (Timer, Countdown, ConnectionStatus), com o lote, o node-id do retrato e o estado "em dia".

### Passos

1. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): anote o `fileKey` e a página onde os componentes são montados: a página `Componentes` de `pages` ou, sem ela (limite de páginas, FA-03), a página que divide fundamentos e componentes. Confira: `node -e 'const a = require("./vostok/work/tasks/SPEC-005/figma/arquivo.json"); console.log(a.fileKey, a.pages.map((p) => p.name).join(" | "))'` imprime o `fileKey` e a página.
2. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Confira: as duas skills carregadas na sessão.
3. `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json` e `vostok/work/tasks/SPEC-005/figma/componentes-icones.json` (ler): confira que IconButton e os ícones `ClockIcon`, `EyeIcon`, `WifiOffIcon`, `RefreshIcon`, `CloudCheckIcon` e `CircleAlertIcon` já existem, porque o lote 4 usa instâncias deles. Confira: `node -e 'const n = [...require("./vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json"), ...require("./vostok/work/tasks/SPEC-005/figma/componentes-icones.json")].map((c) => c.name); console.log(["IconButton", "ClockIcon", "EyeIcon", "WifiOffIcon", "RefreshIcon", "CloudCheckIcon", "CircleAlertIcon"].filter((x) => !n.includes(x)).length)'` imprime `0`; com outro número, **pare** e avise que a TASK-06 ou a TASK-07 não terminou.
4. Figma, página de componentes (criar): com `use_figma`, crie uma seção (nó `SECTION`) chamada `Lote 4`, à direita das seções que já existem na página, sem sobrepor nenhuma. Monte todos os componentes deste lote dentro dela. Confira: `get_metadata` da página mostra a seção `Lote 4`.
5. Figma, seção `Lote 4` (criar): monte os 3 componentes desta tabela, na ordem de montagem "Countdown, ConnectionStatus, Timer", que põe antes os componentes usados por outros do lote. Os eixos e os valores foram levantados nas uniões de tipos de `variant`, `tone` e `size` e nas props `loading` e `error` de cada pasta (RF-10, RF-11); a Verificação compara o retrato com esta tabela e confere que o código ainda tem essas uniões. Nenhum dos três está na lista de interativos de RF-11, então não há os estados de interação. O ConnectionStatus tem, além de `variant`, a prop obrigatória `state` com a união `ConnectionState`, que muda o ícone, a cor e o texto pelas classes `styles[state]`: ela vira o eixo `state` com os valores do código (RN-04). O Timer não tem união de `variant`, `tone` ou `size` (a prop `direction` não é eixo, por RF-10) e fica como componente simples, contando para baixo (CB-02).

   | Componente | Pasta | Eixos e valores | Variantes | Fonte no código | Usa instâncias de |
   |---|---|---|---|---|---|
   | Timer | `src/timer/` | - (componente simples) | 1 | `TimerBaseProps`, `TimerCountdownProps` e `TimerElapsedProps` em `src/timer/timer.types.ts`: sem `variant`, `tone` nem `size` | IconButton, ClockIcon, EyeIcon |
   | Countdown | `src/countdown/` | `size`: display, inline | 2 | `size?: 'display' \| 'inline'` em `CountdownProps`, `src/countdown/countdown.types.ts` | - |
   | ConnectionStatus | `src/connection-status/` | `variant`: chip, detail × `state`: online, offline, syncing, synced, error | 10 | `variant?: 'chip' \| 'detail'` em `ConnectionStatusProps` e `ConnectionState` em `src/connection-status/connection-status.types.ts` | WifiOffIcon, RefreshIcon, CloudCheckIcon, CircleAlertIcon em `size=16` (`online` sem ícone, por `STATE_CONFIG`) |

   Total: 12 variantes. Para cada componente, nesta sequência:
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

   5. Junte as variantes com `figma.combineAsVariants` e zere o raio do conjunto com `cornerRadius = 0`, que o Figma cria com 5 nos cantos (KNW-002); o conjunto tem o nome exportado (RN-03) e cada variante o nome `<eixo>=<valor>` (RN-04), com os eixos na ordem da tabela, separados por `, `, como `variant=chip, state=offline`. Componente sem eixo (CB-02) fica como `COMPONENT` simples, sem conjunto.
   6. Grave a descrição do conjunto (ou do componente simples) com exatamente duas linhas: `@ishtar-sink/vega · <NomeExportado>` e `src/<pasta>/`, com a pasta da tabela (RF-13); exemplo: `@ishtar-sink/vega · ConnectionStatus` e `src/connection-status/`.
   7. Tire `get_screenshot` do conjunto e compare com o JSX e o CSS: cores, raios, espaços, tipografia e ícones; corrija a diferença antes do próximo componente.

   Confira: `get_metadata` da seção `Lote 4` lista os 3 nomes da tabela.
6. `vostok/work/tasks/SPEC-005/figma/componentes-lote4.json` (criar): rode com `use_figma` o script de leitura abaixo, sem mudar nada além do que a skill `figma-use` exigir para devolver o valor, e grave o JSON devolvido, sem edição, nesse caminho. O `unbound` soma, em cada variante e em todos os descendentes, os preenchimentos e traços sem variável nem estilo, os raios, paddings e gaps sem variável e os textos sem estilo. Confira: `node -e 'console.log(require("./vostok/work/tasks/SPEC-005/figma/componentes-lote4.json").length)'` imprime `3`.

   ```js
   const NOMES = ["Timer", "Countdown", "ConnectionStatus"];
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
7. `docs/figma.md` (alterar): no fim da tabela da seção `## Componentes`, acrescente uma linha por componente, na ordem Timer, Countdown, ConnectionStatus, no formato `| <Nome> | 4 | <id do retrato> | em dia |`, com o `id` copiado de `componentes-lote4.json` sem crases. Não mude as outras linhas nem as outras seções. Confira: `grep -c '^| [A-Za-z]* | 4 | ' docs/figma.md` conta as linhas do lote 4, somadas às dos ícones da TASK-06, que também são do lote 4.
8. Verificação (rodar): rode o bloco da Verificação. Se uma linha `variante_faltando`, `variante_extra`, `descricao_diferente`, `mapa_faltando` ou `codigo_divergente` aparecer, corrija no Figma ou no `docs/figma.md` e repita os passos 6 e 7. Uma linha `codigo_divergente <Nome>` quer dizer que o código mudou depois do detalhamento: **pare** e avise, sem mudar a tabela do passo 5. Confira: o bloco termina com código 0 e `unbound=0`.
9. Evidência manual (gerar): tire `get_screenshot` da seção `Lote 4` e anexe a imagem como `lote4-figma.png`. Confira: a imagem mostra os 3 componentes com todas as variantes.
