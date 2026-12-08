### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-01 a RF-05, RF-13, RF-15 a RF-18, RF-21, RF-25, RF-26, RNF-05, CT-13, CT-15 a CT-18, CT-26, "Troca dos componentes locais do piloto": linhas `Vostok/Barra superior` e `Vostok/Voltar`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-01.md` (passo 6: `Button` com `danger` e ícone; passo 7: script de leitura; passo 9: componentes que contêm um `Button`; passo 2: regra de `ButtonVariant` numa linha)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-02.md` (passo 6: conjunto `ProgressBar`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-03.md` (passo 7: conjunto `StatCard`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-04.md` (passo 6: `Tabs/Tab`; passo 7: `Tabs`; passo 8: `CASO` do `Tabs`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-05.md` (passo 7: `SlotPlaceholder`; passo 8: `Sidebar/Item`; passo 9: `Sidebar`; passo 10: script de leitura com `props` e `teste`, a tabela de `CASO` e o `CASO` da Sidebar; passo 11: parágrafo "Componentes com slot")
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-06.md` (passo 6: estilo `mono/sm`; passo 7: leitura do estilo; passo 8: seção `## Estilos de texto`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-07.md` (passo 6: SVG dos ícones pelo terminal; passo 7: conjuntos `FileIcon` e `KanbanIcon`; passo 9: posição das linhas no mapa)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-08.md` (passo 8: seção `Lote 6`; passo 9: `DataTable`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-09.md` (passo 7: `DescriptionList`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-10.md` (passo 8: `BoardColumn`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-11.md` (passo 7: `BoardCard`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-12.md` (passo 7: `CountStrip`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-13.md` (passo 8: `PagerNav`)
- `vostok/work/.archive/SPEC-005/tasks/TASK-06/execucao.md` (passo 4: script dos conjuntos de ícone, que o roteiro TASK-07 adapta)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tradução CSS → variáveis do Figma, citada pelos roteiros TASK-11 a TASK-13)
- `vostok/work/tasks/SPEC-009/TASK-14/tecnico.md`
- `src/app-shell/topbar.types.ts` e `src/app-shell/topbar.module.css` (slots `start`, `center` e `end`; `.center` cresce e `.end` tem `gap: var(--s2)`)
- `src/page-header/page-header.tsx` e `src/page-header/page-header.module.css` (`back` acima do título, `actions` com `gap: calc(var(--space) * 2)`)
- `docs/figma.md` (seção `## Componentes`) e `docs/figma-retrato.json`
- Memória KNW-002 (`vostok memory search knowledge figma`).

### Mudar

- `docs/figma.md` (alterar): linhas `ProgressBar` e `StatCard` com o nó do conjunto novo; linhas novas do lote 6 (`FileIcon` depois de `EyeIcon`, `KanbanIcon` depois de `InfoIcon` e, no fim da tabela, `SlotPlaceholder`, `Sidebar/Item`, `Tabs/Tab`, `DataTable`, `DescriptionList`, `BoardColumn`, `BoardCard`, `CountStrip` e `PagerNav`); parágrafo "Componentes com slot" com `PageHeader`, `Sidebar` e `Topbar`; seção `## Estilos de texto` com `mono/sm` (RF-13, RF-21).
- `docs/figma-retrato.json` (alterar): entradas dos 19 componentes lidos de volta (novas inseridas pela `localeCompare`, existentes trocadas no lugar), assinaturas novas dos componentes que contêm um `Button` e `gerado_em` do dia (RF-21).
- `vostok/work/tasks/SPEC-009/figma/lote.json` (criar): objeto devolvido, sem edição, pela leitura única de volta do passo 8; o passo 8 o divide nos arquivos abaixo (RF-21).
- `vostok/work/tasks/SPEC-009/figma/button.json` (criar): leitura de volta do conjunto `Button` (RF-01, RF-02, RF-21).
- `vostok/work/tasks/SPEC-009/figma/button-contidos.json` (criar): nome, nó, variantes e assinatura dos componentes que contêm uma instância de `Button` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/progress-bar.json` (criar): leitura de volta do conjunto `ProgressBar` (RF-03, RF-04, RF-21).
- `vostok/work/tasks/SPEC-009/figma/stat-card.json` (criar): leitura de volta do conjunto `StatCard` (RF-05, RF-21).
- `vostok/work/tasks/SPEC-009/figma/tabs-tab.json` (criar): leitura de volta do conjunto `Tabs/Tab` (RF-25).
- `vostok/work/tasks/SPEC-009/figma/tabs.json` (criar): leitura de volta do `Tabs`, com a instância de teste do CT-18 e da pílula (RF-18, RF-25).
- `vostok/work/tasks/SPEC-009/figma/slot-placeholder.json` (criar): leitura de volta do `SlotPlaceholder` (RF-26).
- `vostok/work/tasks/SPEC-009/figma/sidebar-item.json` (criar): leitura de volta do `Sidebar/Item` (RF-15).
- `vostok/work/tasks/SPEC-009/figma/sidebar.json` (criar): leitura de volta da `Sidebar`, com a instância de teste do CT-15 e do CT-26 (RF-15, RF-26).
- `vostok/work/tasks/SPEC-009/figma/app-shell.json` (criar): leitura de volta do `AppShell`, que contém a `Sidebar` e o `Topbar` e muda de assinatura (RF-21).
- `vostok/work/tasks/SPEC-009/figma/mono-sm.json` (criar): leitura de volta do estilo de texto `mono/sm` (RF-13, CT-13).
- `vostok/work/tasks/SPEC-009/figma/file-icon.json` (criar): leitura de volta do conjunto `FileIcon` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/kanban-icon.json` (criar): leitura de volta do conjunto `KanbanIcon` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/data-table.json` (criar): leitura de volta do `DataTable` (RF-21, RNF-05).
- `vostok/work/tasks/SPEC-009/figma/description-list.json` (criar): leitura de volta do `DescriptionList` (RF-21, RNF-05).
- `vostok/work/tasks/SPEC-009/figma/board-column.json` (criar): leitura de volta do conjunto `BoardColumn` (RF-21, RNF-05).
- `vostok/work/tasks/SPEC-009/figma/board-card.json` (criar): leitura de volta do conjunto `BoardCard` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/count-strip.json` (criar): leitura de volta do `CountStrip` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/pager-nav.json` (criar): leitura de volta do `PagerNav` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/topbar.json` (criar): leitura de volta do Topbar, com a instância de teste do CT-16 (RF-16).
- `vostok/work/tasks/SPEC-009/figma/page-header.json` (criar): leitura de volta do PageHeader, com a instância de teste do CT-17 (RF-17).

### Passos

Regras do lote, valem para todos os passos:

- Se o Figma devolver o erro de limite (tool call limit), pare na hora, sem contornar, registre no registro de execução até qual passo foi e devolva `blocker`.
- Orçamento: no máximo 25 chamadas `use_figma` e 6 `get_screenshot` no lote inteiro. O plano abaixo gasta 14 `use_figma` (passos 2, 3, 4 a 6, 8 e os 2 do passo 11) e 6 `get_screenshot` (passo 11); das 11 restantes, até 6 ficam para o passo 7 e as outras como folga. Ao chegar a 25 sem a Verificação em código 0, pare e devolva `blocker` com o que falta.
- Todo script de escrita é idempotente: antes de criar um nó, uma propriedade, uma variante ou um estilo, procura-o pelo nome (`findOne((n) => n.name === ...)`, `componentPropertyDefinitions`, `getLocalTextStylesAsync`) e pula o que já existe; assim, depois de um bloqueio, o lote recomeça do passo em que parou, rodando o mesmo script.
- Cada script com mais de um componente roda cada componente num bloco `try/catch` próprio e devolve `{ <componente>: "ok" | "já existia" | "<mensagem do erro>" }`: o erro de um não impede os outros, e a correção vai numa chamada só com o que falhou.
- Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1`, aberta em todo script com `await figma.setCurrentPageAsync(figma.root.children.find((p) => p.id === "0:1"))` (o `loadAllPagesAsync` não funciona no conector, KNW-002). Todo conjunto novo de variantes tem o raio zerado depois do `combineAsVariants` (`cornerRadius = 0`, KNW-002). Cor pelo `setBoundVariableForPaint`, padding, gap, raio e larguras ligadas pelo `setBoundVariable`, texto pelo `textStyleId`; largura de traço fica como número.
- Os nomes das propriedades, as posições, as variáveis e as descrições são os dos roteiros citados, sem mudança.

1. Dependências (conferir): rode `ls vostok/work/tasks/SPEC-009/figma/roteiro/ | wc -l && grep -c "^export type ButtonVariant = .*'danger'.*;$" src/button/button.tsx && ls -d src/data-table src/description-list src/board-column src/board-card src/count-strip src/pager-nav | wc -l`. Confira: imprime `13`, `1` e `6` (os 13 roteiros, a união `ButtonVariant` numa linha com `danger`, regra do passo 2 do roteiro TASK-01, e as pastas dos 6 componentes novos); senão, **pare** e avise.

2. Figma (ler, 1 `use_figma`): carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library`, uma vez só, e siga as regras delas em todos os scripts. Rode um único script de leitura que devolve, sem escrever nada:
   - `secoes`: nome, id, `x`, `y`, largura e altura de cada `SECTION` da página `0:1`.
   - `nos`: para cada id de `15:133`, `32:213`, `46:354`, `20:87`, `20:46`, `20:106`, `19:24`, `32:193`, `33:294`, `33:310`, `33:288`, `33:330`, `20:30`, `20:37`, `20:39`, `13:2`, `34:342`, `45:334`, `21:109`, `13:730`, `13:136`, `13:152`, `13:198`: tipo, nome, id e nome da seção-mãe, `x`, `y`, largura, altura, nomes dos filhos e, nos componentes, as chaves de `componentPropertyDefinitions`.
   - Os detalhes que os roteiros mandam anotar: das variantes do `Button`, nome, `x` e `y` (roteiro TASK-01, passo 6: `dy` e colunas); da `tab` ativa e de uma inativa de `20:46`, preenchimentos, traços, `textStyleId` e `boundVariables` (roteiro TASK-04, passo 5); dos três `link` da `Sidebar` e do `badge` `33:310`, os mesmos campos (roteiro TASK-05, passo 6); do `ProgressBar` e do `StatCard`, os filhos e as variáveis ligadas (roteiros TASK-02, passo 5, e TASK-03, passo 6).
   - `existentes`: quais destes já existem na página, para retomar o lote: a seção `Lote 6`, `SlotPlaceholder`, `Sidebar/Item`, `Tabs/Tab`, `FileIcon`, `KanbanIcon`, `DataTable`, `DescriptionList`, `BoardColumn`, `BoardCard`, `CountStrip`, `PagerNav`, os conjuntos `ProgressBar` e `StatCard` (`COMPONENT_SET`), variantes `variant=danger` no `Button`, o estilo `mono/sm` e as propriedades `title` do Topbar, `back` do PageHeader, `tab1` do Tabs e `item1` da Sidebar.
   - `variaveis`, `estilosTexto` e `efeitos`: os nomes locais (`getLocalVariablesAsync`, `getLocalTextStylesAsync`, `getLocalEffectStylesAsync`), e `mono`: quais de `JetBrains Mono`, `IBM Plex Mono` e `Fira Mono` têm o estilo `Regular` em `listAvailableFontsAsync`.
   - `telas`: os textos (`characters`) de todos os `TEXT` dentro das instâncias de `PageHeader` e `Tabs` nas telas `30:193`, `30:255`, `65:850` e `65:1023` (lidas por `getNodeByIdAsync`; para uma tela `null`, abra a página `1:4` com `setCurrentPageAsync` e leia de novo), para conferir depois que nenhum rótulo se perdeu.
   - `voltar`: na página `1:4`, a estrutura do `Vostok/Voltar` `59:409` (filhos com tipo, nome, `textStyleId`, preenchimentos e `boundVariables`); volte à página `0:1` no fim.
   Confira: todos os ids de `nos` existem, a `Sidebar` e o Topbar não são `COMPONENT_SET`, o `Tabs` é `COMPONENT_SET`, e as variáveis e os estilos citados nos roteiros existem; senão, **pare** e avise. Guarde o objeto devolvido na conversa: os passos 3 a 7 usam as posições e os estilos dele, sem nova leitura.

3. Figma, `SlotPlaceholder` e seção `Lote 6` (1 `use_figma`): num único script, crie o `SlotPlaceholder` exatamente como no passo 7 do roteiro TASK-05 (seção `Lote 3`, posição (400, 2313), descrição `@ishtar-sink/vega · SlotPlaceholder` e `só no Figma`, propriedade `label`) e a seção `Lote 6` como no passo 8 do roteiro TASK-08 (`figma.createSection()`, nome `Lote 6`, `x = 14449`, `y = 0`), cada um só se não existir. Confira: o script devolve os dois ids.

4. Figma, componentes alterados das seções existentes (5 `use_figma`, um script por item, nesta ordem):
   - a. `Button` `15:133`: passo 6 do roteiro TASK-01 inteiro (variante `danger` com as cores, propriedades `icon` e `iconSwap` com o `SearchIcon` `size=16`, tamanho do conjunto e deslocamento da seção, descrição). Pula os clones se já há variante `variant=danger` e o ícone se a propriedade `icon` já existe. Confira: devolve `variantes: 60`.
   - b. `ProgressBar`, `StatCard` e `mono/sm`, num script: passo 6 do roteiro TASK-02 (4 variantes `tone` × `size` na seção `Lote 3`, conjunto em (80, 1062), base acima de `y` 1175), passo 7 do roteiro TASK-03 (2 variantes `highlight` na seção `Gráficos`, conjunto em (864, 40), 280 × 386) e o script do passo 6 do roteiro TASK-06 (estilo `mono/sm` com a primeira fonte mono disponível, tamanho, altura de linha e espaçamento do `body/sm`, descrição `@ishtar-sink/vega · fonts.mono (--font-mono)` e `src/theme/tokens.ts`). Cada conjunto só é criado se ainda não há `COMPONENT_SET` com o nome. Confira: devolve 4 e 2 variantes e `familia` com `Mono`.
   - c. `Tabs/Tab` e `Tabs`, num script: passo 6 do roteiro TASK-04 (conjunto `Tabs/Tab` de 8 variantes, com a tabela de tradução, as propriedades `label`, `count` e `countText` e a descrição `@ishtar-sink/vega · Tabs (aba)` e `src/tabs/`), depois o passo 7 (o `20:87` alterado no mesmo nó: 12 variantes `variant` × `ativa`, `tab 1` a `tab 6` expostas, propriedades `tab1` a `tab6` e `panel`, grade 6 × 2 e deslocamento acima do `Dialog` `20:106`). Pula o `Tabs/Tab` se existe e o `Tabs` se já tem 12 variantes e a propriedade `tab1`. No fim, devolva os textos das instâncias de `Tabs` das telas, como em `telas` do passo 2. Confira: `Tabs/Tab` com 8 variantes, `Tabs` com 12, e nenhum rótulo de aba das telas diferente do lido no passo 2 (o que mudar, corrija numa chamada de correção).
   - d. `Sidebar/Item` e `Sidebar`, num script: passo 8 do roteiro TASK-05 (conjunto `Sidebar/Item` com `current=false` e `current=true`, com os estilos lidos no passo 2, propriedades `label`, `icon`, `showIcon`, `badge` e `badgeText`, em (400, 2313) da seção `Lote 3`, e o `SlotPlaceholder` 80 abaixo da base dele), depois o passo 9 (a `Sidebar` `33:294` no mesmo nó: `brand`, `item 1` a `item 8`, slot `children` com `childrenSlot`, `spacer` e `footer 1` a `footer 3`, com as propriedades e os ícones do roteiro). Pula o `Sidebar/Item` se existe e a `Sidebar` se já tem a propriedade `item1`. Confira: a `Sidebar` devolve os filhos `brand`, `nav` (8), `children`, `spacer` e `footer` (3), nessa ordem.
   - e. `FileIcon` e `KanbanIcon`: antes, rode no terminal o comando do passo 6 do roteiro TASK-07 (confira `icones=2`); depois, o script do passo 7 do roteiro TASK-07, com as trocas que ele lista (seção `Ícones` `13:2`, `let i = 42`, conjuntos `size=16`, `size=20` e `size=24`, seção em 880 × 680), pulando o ícone que já existe. Confira: `montados` é 2, ou 0 com os dois já existentes.

5. Figma, componentes novos na seção `Lote 6` (3 `use_figma`): cada componente entra à direita do último nó da seção, com 80 de distância, sem sobrepor nada, e a seção cresce com `resizeWithoutConstraints` para conter tudo com 80 de margem; cada um só é criado se não existir.
   - a. `DataTable` (passo 9 do roteiro TASK-08) e `DescriptionList` (passo 7 do roteiro TASK-09).
   - b. `BoardColumn` (passo 8 do roteiro TASK-10, 7 variantes `tone`) e `BoardCard` (passo 7 do roteiro TASK-11, 3 variantes `state`, efeito `shadow-sm` e o anel de foco do `CardLink` `34:342`).
   - c. `CountStrip` (passo 7 do roteiro TASK-12, 18 propriedades) e `PagerNav` (passo 8 do roteiro TASK-13, chevrons `13:136` e `13:152`, `SPACE_BETWEEN`).
   Os nomes das propriedades são os dos roteiros, em pt-br (`coluna 3`, `linha 2`, `item 3`, `título`, `contagem`, `vazio`, `identificador`, `linha auxiliar`, `fatos`, `mostrar identificador`, `mostrar linha auxiliar`, `mostrar fatos`, `mostrar item N`, `rótulo N`, `contagem N`, `mostrar anterior`, `mostrar próximo`, `rótulo anterior`, `rótulo próximo`), e as descrições têm as duas linhas `@ishtar-sink/vega · <Nome>` e `src/<pasta>/`. Confira: cada script devolve os dois componentes como `ok` ou `já existia`.

6. Figma, Topbar e PageHeader (1 `use_figma`), num script, os dois alterados no mesmo nó, sem recriar, para as instâncias do `AppShell`, das telas e do piloto seguirem ligadas:
   - Topbar `33:288`: propriedade `title` (TEXT, `Projetos`) ligada ao `characters` de `title`; `layoutGrow = 1` no `center`; no `end`, o texto `account` sai e entra uma instância do `SlotPlaceholder` chamada `endSlot`, com o `end` em auto-layout horizontal, alinhamento vertical central e espaçamento ligado a `space/2`; propriedade `end` (INSTANCE_SWAP, padrão o `SlotPlaceholder`; valores preferidos `SlotPlaceholder`, `ConnectionStatus` `21:109`, `Button` `15:133` e `IconButton` `16:28`) ligada ao `mainComponent` de `endSlot`. Pula o que já existe pelo nome (`title`, `endSlot`, `end`).
   - PageHeader `20:30`: no `titleBlock`, como primeiro filho, um `FRAME` `back` com a estrutura, os estilos e as variáveis do `Vostok/Voltar` lido no passo 2 (instância de `ArrowLeftIcon` `13:198` e `TEXT` `backLabel` com `Voltar`). O `back` fica em auto-layout, com a direção, o alinhamento e o espaçamento do `Vostok/Voltar`, os paddings de cima, da direita e da esquerda em 0 e o `paddingBottom` ligado a `space/3`, o que equivale a `.back { margin-bottom: var(--s3) }` do código; o `itemSpacing` do `titleBlock` não muda. Nas ações, a `20:37` vira `action 1`, com as cópias `action 2` (`Ação 2`) e `action 3` (`Ação 3`), as três expostas; o `actions` mantém a propriedade `actions` e o espaçamento ligado a `space/2`. Crie as 8 propriedades no PageHeader, cada uma ligada pelo `componentPropertyReferences` do nó indicado:

     | Propriedade | Tipo e padrão | Ligada a |
     |---|---|---|
     | `back` | BOOLEAN, `false` | `visible` do `FRAME` `back` |
     | `backLabel` | TEXT, `Voltar` | `characters` do `TEXT` `backLabel` |
     | `action1` | BOOLEAN, `true` | `visible` de `action 1` |
     | `action2` | BOOLEAN, `false` | `visible` de `action 2` |
     | `action3` | BOOLEAN, `false` | `visible` de `action 3` |
     | `action1Button` | INSTANCE_SWAP | `mainComponent` de `action 1` |
     | `action2Button` | INSTANCE_SWAP | `mainComponent` de `action 2` |
     | `action3Button` | INSTANCE_SWAP | `mainComponent` de `action 3` |

     As três INSTANCE_SWAP têm como padrão o componente principal da `20:37` e como preferidos `Button` `15:133`, `IconButton` `16:28` e `MenuButton` `16:82`. Se o PageHeader passar a ter menos de 80 entre a base dele e o topo do `Toolbar` `20:39`, desloque para baixo os nós da seção com `y` maior e aumente a seção. Pula o que já existe pelo nome.
   - Mantenha as descrições atuais (`@ishtar-sink/vega · Topbar` e `src/app-shell/`; `@ishtar-sink/vega · PageHeader` e `src/page-header/`) e devolva os textos das instâncias de `PageHeader` das telas, como em `telas` do passo 2. Confira: o Topbar tem `start`, `center` e `end` com `endSlot`; o PageHeader tem `back` no `titleBlock`, com `paddingBottom` ligado a `space/3`, `actions` com 3 filhos e as 8 propriedades com o vínculo da tabela; nenhum rótulo de botão das telas mudou (o que mudar, corrija numa chamada de correção).

7. Correções (até 6 `use_figma`, só se preciso): o que os passos 2 a 6 devolveram com erro ou com a conferência errada, num script por rodada que junta todas as correções pendentes.

8. Leitura única de volta (1 `use_figma` e 1 comando `node`): rode um script feito do script do passo 10 do roteiro TASK-05 sem as duas primeiras linhas (`NOME` e `CASO`) e sem o trecho de `const pagina = ...` até o `return` final, mantendo `fnv`, `pinta`, `linha`, `assinatura`, `solto`, `conta`, `chave`, `define` e `filho`, seguido destas linhas:

   ```js
   const pagina = figma.root.children.find((p) => p.id === "0:1");
   await figma.setCurrentPageAsync(pagina);
   const raizes = pagina.findAll((n) => n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET"));
   const acha = (nome) => raizes.find((n) => n.name === nome) ?? null;
   const ler = async (nome, caso) => {
     const c = acha(nome);
     if (!c) return null;
     const set = c.type === "COMPONENT_SET";
     const defs = c.componentPropertyDefinitions;
     const eixos = set ? Object.fromEntries(Object.entries(defs).filter(([, d]) => d.type === "VARIANT").map(([k, d]) => [k, d.variantOptions])) : {};
     const props = Object.entries(defs).filter(([, d]) => d.type !== "VARIANT").map(([k, d]) => k.replace(/#[^#]*$/, "") + ":" + d.type).sort();
     const resumo = { name: c.name, id: c.id, type: c.type, description: c.description, variantAxes: eixos, variants: set ? c.children.map((v) => v.name) : [], props, unbound: set ? c.children.reduce((s, v) => s + conta(v), 0) : conta(c), assinatura: assinatura(c), teste: {} };
     if (caso) { const inst = (set ? c.defaultVariant : c).createInstance(); try { resumo.teste = await caso(inst); } finally { inst.remove(); } }
     return resumo;
   };
   const CASOS = {
     slot: async (inst) => ({ rotulo: inst.findOne((n) => n.name === "label").characters }),
     sidebar: async (inst) => { define(inst, { item6: false, item7: false, item8: false, footer1: true, footer2: false, footer3: false, children: true }); define(filho(inst, "item 1"), { current: "false" }); define(filho(inst, "item 2"), { current: "true" }); const nav = filho(inst, "nav"), slot = filho(inst, "children"), footer = filho(inst, "footer"); const vis = (f) => f.children.filter((x) => x.visible); return { itens: vis(nav).length, atuais: vis(nav).filter((x) => x.componentProperties[chave(x, "current")].value === "true").length, rodape: vis(footer).length, slotDepoisDosItens: nav.y + nav.height <= slot.y, slotAntesDoRodape: slot.y + slot.height <= footer.y, soltos: conta(inst) }; },
     tabs: async (inst) => { const abas = () => filho(inst, "list").children.filter((x) => x.visible); const valor = (x, p) => x.componentProperties[chave(x, p)].value; const ativa = () => abas().findIndex((x) => valor(x, "state") === "active") + 1; define(inst, { variant: "underline", ativa: "2", tab1: true, tab2: true, tab3: true, tab4: true, tab5: false, tab6: false }); const r = { abas: abas().length, ativa: ativa(), ativas: abas().filter((x) => valor(x, "state") === "active").length }; define(inst, { variant: "pill", ativa: "3" }); define(filho(inst, "tab 3"), { count: true }); r.pilulaAtiva = ativa(); r.pilulas = abas().filter((x) => valor(x, "variant") === "pill").length; r.contagens = abas().filter((x) => valor(x, "count") === true).length; r.soltos = conta(inst); return r; },
     topbar: async (inst) => { const cs = await figma.getNodeByIdAsync("21:109"); const alvo = cs.type === "COMPONENT_SET" ? cs.defaultVariant : cs; define(inst, { title: "Specs", end: alvo.id }); const st = filho(inst, "start"), ce = filho(inst, "center"), en = filho(inst, "end"), slot = filho(inst, "endSlot"); const m = await slot.getMainComponentAsync(); return { titulo: filho(inst, "title").characters, fim: m.parent.type === "COMPONENT_SET" ? m.parent.name : m.name, sobrepoe: st.x + st.width > ce.x || ce.x + ce.width > en.x, cabe: en.x + en.width <= inst.width && slot.height <= inst.height, soltos: conta(inst) }; },
     pageHeader: async (inst) => { define(inst, { back: true, actions: true, action1: true, action2: true, action3: false }); const ac = filho(inst, "actions"); const vis = ac.children.filter((x) => x.visible); return { voltar: filho(inst, "back").visible, botoes: vis.length, dentro: vis.every((x) => x.x >= 0 && x.x + x.width <= ac.width), soltos: conta(inst) }; },
   };
   const LISTA = [["button.json", "Button"], ["progress-bar.json", "ProgressBar"], ["stat-card.json", "StatCard"], ["tabs-tab.json", "Tabs/Tab"], ["tabs.json", "Tabs", CASOS.tabs], ["slot-placeholder.json", "SlotPlaceholder", CASOS.slot], ["sidebar-item.json", "Sidebar/Item"], ["sidebar.json", "Sidebar", CASOS.sidebar], ["app-shell.json", "AppShell"], ["file-icon.json", "FileIcon"], ["kanban-icon.json", "KanbanIcon"], ["data-table.json", "DataTable"], ["description-list.json", "DescriptionList"], ["board-column.json", "BoardColumn"], ["board-card.json", "BoardCard"], ["count-strip.json", "CountStrip"], ["pager-nav.json", "PagerNav"], ["topbar.json", "Topbar", CASOS.topbar], ["page-header.json", "PageHeader", CASOS.pageHeader]];
   const saida = {};
   for (const [arquivo, nome, caso] of LISTA) saida[arquivo] = await ler(nome, caso);
   const botao = acha("Button");
   const contidos = [];
   for (const r of raizes) {
     if (r.id === botao.id) continue;
     for (const i of r.findAll((n) => n.type === "INSTANCE")) {
       const m = await i.getMainComponentAsync();
       if (m && (m.id === botao.id || (m.parent && m.parent.id === botao.id))) { contidos.push({ name: r.name, id: r.id, variants: r.type === "COMPONENT_SET" ? r.children.map((v) => v.name) : [], assinatura: assinatura(r) }); break; }
     }
   }
   saida["button-contidos.json"] = contidos.sort((a, b) => a.name.localeCompare(b.name));
   const estilos = await figma.getLocalTextStylesAsync();
   const s = estilos.find((x) => x.name === "mono/sm"), base = estilos.find((x) => x.name === "body/sm");
   saida["mono-sm.json"] = s ? { name: s.name, id: s.id, family: s.fontName.family, style: s.fontName.style, fontSize: s.fontSize, baseFontSize: base?.fontSize ?? null, description: s.description } : { name: null };
   return saida;
   ```

   Grave o objeto devolvido, sem edição, em `vostok/work/tasks/SPEC-009/figma/lote.json` e divida-o com um único comando:

   ```bash
   node -e 'const fs = require("fs"); const P = "vostok/work/tasks/SPEC-009/figma/"; const l = JSON.parse(fs.readFileSync(P + "lote.json", "utf8")); for (const [f, v] of Object.entries(l)) fs.writeFileSync(P + f, JSON.stringify(v, null, 2) + "\n"); console.log("arquivos=" + Object.keys(l).length)'
   ```

   Confira: imprime `arquivos=21` e nenhum dos 21 arquivos tem `null`.

9. `docs/figma.md` e `docs/figma-retrato.json` (alterar, 1 comando `node`): rode o comando abaixo. Ele reúne os comandos dos roteiros: troca o nó das linhas `ProgressBar` e `StatCard` (roteiros TASK-02 passo 8 e TASK-03 passo 9), põe `FileIcon` depois de `EyeIcon` e `KanbanIcon` depois de `InfoIcon` (roteiro TASK-07 passo 9) e as demais linhas do lote 6 no fim da tabela (roteiros TASK-04, TASK-05, TASK-08 a TASK-13), cria o parágrafo do `SlotPlaceholder` e junta `PageHeader`, `Sidebar` e `Topbar` em "Componentes com slot" sem apagar nomes de outras tarefas (roteiro TASK-05 passo 11), cria a seção `## Estilos de texto` (roteiro TASK-06 passo 8), troca ou insere cada entrada do retrato pela `localeCompare` (roteiro TASK-05 passo 12) e regrava as entradas dos componentes que contêm um `Button` (roteiro TASK-01 passo 9). É idempotente: rodar de novo não duplica nada.

   ```bash
   node --input-type=module -e '
   import fs from "node:fs";
   const P = "vostok/work/tasks/SPEC-009/figma/";
   const le = (a) => JSON.parse(fs.readFileSync(P + a, "utf8"));
   const M = "docs/figma.md";
   const L = fs.readFileSync(M, "utf8").split("\n");
   const acha = (nome) => L.findIndex((l) => l.startsWith("| " + nome + " |"));
   const fim = () => { let k = L.findIndex((l, i) => i > L.indexOf("## Componentes") && l.startsWith("|")); while (L[k + 1]?.startsWith("|")) k++; return k; };
   const poe = (nome, lote, arquivo, depois) => {
     const t = "| " + nome + " | " + lote + " | " + le(arquivo).id + " | em dia |";
     const i = acha(nome);
     if (i >= 0) L[i] = t;
     else L.splice((depois ? acha(depois) : fim()) + 1, 0, t);
   };
   poe("ProgressBar", "3", "progress-bar.json");
   poe("StatCard", "5", "stat-card.json");
   poe("FileIcon", "6", "file-icon.json", "EyeIcon");
   poe("KanbanIcon", "6", "kanban-icon.json", "InfoIcon");
   for (const [nome, arquivo] of [["SlotPlaceholder", "slot-placeholder.json"], ["Sidebar/Item", "sidebar-item.json"], ["Tabs/Tab", "tabs-tab.json"], ["DataTable", "data-table.json"], ["DescriptionList", "description-list.json"], ["BoardColumn", "board-column.json"], ["BoardCard", "board-card.json"], ["CountStrip", "count-strip.json"], ["PagerNav", "pager-nav.json"]]) poe(nome, "6", arquivo);
   if (!L.some((l) => l.includes("Componentes com slot: "))) L.splice(fim() + 1, 0, "", "O SlotPlaceholder existe só no Figma: é o espaço reservado das propriedades de troca de instância (slots), trocado no uso pelo conteúdo do slot. Componentes com slot: Sidebar.");
   const j = L.findIndex((l) => l.includes("Componentes com slot: "));
   const m = /Componentes com slot: ([^.]*)\./.exec(L[j]);
   L[j] = L[j].replace(m[0], "Componentes com slot: " + [...new Set([...m[1].split(", "), "PageHeader", "Sidebar", "Topbar"])].sort().join(", ") + ".");
   const mono = le("mono-sm.json");
   const estilo = "| mono/sm | " + mono.family + " Regular | " + mono.fontSize + " | `fonts.mono`, `--font-mono` |";
   if (acha("mono/sm") >= 0) L[acha("mono/sm")] = estilo;
   else L.splice(L.indexOf("## Do Figma para o código"), 0, "## Estilos de texto", "", "Os estilos de texto do Figma que espelham um token de fonte do código. Os estilos `display*`, `body/*` e `body-strong/*` usam as fontes Outfit e Inter, as mesmas do pacote.", "", "| Estilo | Fonte no Figma | Tamanho | Token no código |", "|---|---|---|---|", estilo, "");
   fs.writeFileSync(M, L.join("\n"));
   const R = "docs/figma-retrato.json";
   const r = JSON.parse(fs.readFileSync(R, "utf8"));
   for (const a of ["slot-placeholder", "sidebar-item", "sidebar", "app-shell", "button", "progress-bar", "stat-card", "tabs-tab", "tabs", "file-icon", "kanban-icon", "data-table", "description-list", "board-column", "board-card", "count-strip", "pager-nav", "topbar", "page-header"]) {
     const c = le(a + ".json");
     const e = { nome: c.name, no: c.id, variantes: c.variants.length || 1, assinatura: c.assinatura };
     const i = r.componentes.findIndex((x) => x.nome === c.name);
     if (i >= 0) r.componentes[i] = e;
     else { const k = r.componentes.findIndex((x) => x.nome.localeCompare(c.name) > 0); r.componentes.splice(k < 0 ? r.componentes.length : k, 0, e); }
   }
   for (const c of le("button-contidos.json")) { const i = r.componentes.findIndex((x) => x.nome === c.name); if (i >= 0) r.componentes[i] = { nome: c.name, no: c.id, variantes: c.variants.length || 1, assinatura: c.assinatura }; }
   r.gerado_em = process.argv[1];
   fs.writeFileSync(R, JSON.stringify(r, null, 2) + "\n");
   console.log("mapa=" + L.filter((l) => / \| 6 \| /.test(l)).length + " retrato=" + r.componentes.length);
   ' "$(date +%F)"
   ```

   Confira: imprime `mapa=11 retrato=116` e `pnpm exec prettier --check docs/figma-retrato.json` passa.

10. Verificação (rodar): rode o bloco inteiro. Com alguma contagem maior que 0, corrija no Figma pelo passo 7 (dentro do orçamento) e repita os passos 8 e 9, ou corrija só o passo 9 quando a diferença for do mapa ou do retrato. Confira: código 0.

11. Evidências manuais (gerar, 2 `use_figma` e 6 `get_screenshot`):
   - Antes dos prints (1 `use_figma`): crie duas instâncias temporárias, cada uma dentro da sua seção, à direita do último nó dela, com 80 de distância, sem sobrepor nada: `Temp/PageHeader`, do PageHeader `20:30` com `back=true` e `action1`, `action2` e `action3` em `true`, na seção `Lote 1 · Estrutura e avisos` `19:24`; e `Temp/Sidebar`, da `Sidebar` `33:294` com `children=true`, na seção `Lote 3` `32:193`. Se a instância não couber na seção, aumente a largura dela e devolva a largura original de cada seção. O script procura cada instância pelo nome antes de criar e pula a que já existe.
   - Prints: tire um `get_screenshot` de cada seção alterada, pelo id lido no passo 2, e anexe as imagens com os nomes das Evidências: `Lote 1 · Ações e campos` (`Button`), `Lote 1 · Estrutura e avisos` `19:24` (`Tabs/Tab`, `Tabs` e PageHeader), `Lote 3` `32:193` (`ProgressBar`, `SlotPlaceholder`, `Sidebar/Item`, `Sidebar`, Topbar e `AppShell`), `Gráficos` `45:334` (`StatCard`), `Ícones` `13:2` (`FileIcon` e `KanbanIcon`) e `Lote 6` (os 6 componentes novos). Compare cada imagem com os prints de código das tarefas (`vostok/work/tasks/SPEC-009/TASK-NN/evidencias/*-360.png`, `tabs-pill.png` e `sidebar-slot.png`); uma diferença vira correção pelo passo 7 e nova rodada dos passos 8 a 10, sem novo print além do da seção corrigida.
   - Depois dos prints (1 `use_figma`): apague `Temp/PageHeader` e `Temp/Sidebar`, procurados pelo nome, e devolva cada seção que cresceu à largura original. Um novo print de `Lote 1 · Estrutura e avisos` ou de `Lote 3`, por correção, recria antes a instância da seção pelo mesmo script.

   Confira: nenhuma seção com nós sobrepostos ou fora dela; `figma-lote1-estrutura.png` mostra o `Temp/PageHeader` com o voltar e as três ações; `figma-lote3.png` mostra a `Temp/Sidebar` com o slot; depois do último script, nenhum nó com nome começando por `Temp/` na página.
