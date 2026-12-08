### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-15 a RF-22, RF-25, RF-26, RN-04, RNF-05, CT-15 a CT-22, CT-26, CA-04, CA-05, "Troca dos componentes locais do piloto", "Riscos", decisões 9 e 10)
- `vostok/work/tasks/SPEC-009/TASK-01/tecnico.md` a `vostok/work/tasks/SPEC-009/TASK-15/tecnico.md` (nó, propriedades de componente, variantes e slots que cada tarefa deixou no Figma, e o nome e o nó do componente de espaço reservado dos slots criado pela TASK-05)
- `docs/figma.md` (tabela `## Componentes`: nó e estado de cada componente; a linha do componente de espaço reservado dos slots, registrada pela TASK-05) e `docs/figma-retrato.json`
- `vostok/rules/project/prototype.md` ([project/prototype-01]) e `vostok/rules/project/theme.md`
- `vostok/work/.archive/SPEC-007/tasks/TASK-13/execucao.md` (passo 9: script de leitura com `fnv`, `linha`, `assinatura`, `solto` e `conta`) e `vostok/work/.archive/SPEC-007/tasks/TASK-13/verificacao.md` (função `verificar_figma`)
- `vostok/skills/custom/figma-to-spec/SKILL.md` (passo 4: como a varredura compara o retrato)
- Memória KNW-002 (`vostok memory search knowledge figma`): leitura por `setCurrentPageAsync` e `findAll`, sem `loadAllPagesAsync`
- Figma "Vega" (`Arzmo5h6QLuT1Yn2aokL5X`): página "Produtos" `1:4`, section "Vostok" `59:378`, frame dos componentes locais `59:379` e as dez telas `Vostok · Início` (`62:423`), `Vostok · Projetos` (`63:534`), `Vostok · Projeto` (`64:726`), `Vostok · Specs` (`63:660`), `Vostok · Spec · documento` (`65:850`), `Vostok · Spec · plano` (`65:1023`), `Vostok · Quadro de tarefas` (`66:1060`), `Vostok · Tarefa` (`68:1281`), `Vostok · Documentos` (`66:1259`) e `Vostok · Configurações` (`68:1453`)

### Mudar

- `docs/figma.md` (alterar): seção `## Piloto do Vostok`, com a troca de cada componente local pela instância da Vega e os 5 componentes que ficam locais, com os nós (RF-21, RF-22, CT-22).
- `docs/figma-retrato.json` (alterar): `gerado_em` com a data da conferência final, sem mudar componente (RF-21, CT-21).
- `vostok/work/tasks/SPEC-009/figma/secao-vostok.json` (criar): leitura de volta da section Vostok depois da troca (CT-22, RNF-05).
- `vostok/work/tasks/SPEC-009/figma/conferencia.json` (criar): leitura de volta dos componentes criados ou alterados na SPEC-009 para a conferência final do retrato (CT-21).

Fora do repositório, sem entrar em "Mudar": a section "Vostok" do arquivo "Vega" no Figma, trocada pelos passos 4 a 12.

### Passos

1. Dependências (conferir): rode `grep -E '^\| (Button|ProgressBar|StatCard|Tabs|Sidebar|Topbar|PageHeader|Card|Autocomplete|DataTable|DescriptionList|BoardColumn|BoardCard|CountStrip|PagerNav|FileIcon|KanbanIcon) \|' docs/figma.md`. Confira: 17 linhas, todas `em dia`; anote o nó de cada uma. Leia no `tecnico.md` da TASK-05 o nome do componente de espaço reservado dos slots e confira que ele tem linha em `docs/figma.md`; anote o nome e o nó. Leia nos `tecnico.md` das TASK-01 a TASK-15 os nomes das propriedades de componente (booleanas, de texto, de variante e de troca de instância) que cada um criou. Se faltar uma linha, o nome do espaço reservado ou o registro das propriedades, **pare** e avise qual tarefa não terminou.

2. Figma (ler): carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-design` antes do primeiro `use_figma` e passe as duas em `skillNames` nos scripts que escrevem. Rode um `use_figma` só de leitura na página `1:4` que devolve, para cada tela do "Ler", a lista das instâncias cujo componente principal está dentro de `59:379`, com o `id`, o nome do componente local, as `variantProperties`, o nome e o tipo do pai e os textos (`characters`) dos `TEXT` dentro dela; devolva também, na tela `Vostok · Configurações`, a cadeia de pais de cada instância de `Vostok/Item de navegação`. Divida em uma chamada por tela se a resposta passar de 100 KB (regra 21 da `figma-use`). Confira: a leitura lista as instâncias de todos os 15 componentes locais da coluna "Passa a ser" diferente de "Fica local" da tabela da spec.

3. Mapa da troca (conferir): para cada linha da tabela "Troca dos componentes locais do piloto" da spec, a troca segue esta tabela, com os nomes das propriedades lidos no passo 1:

   | Componente local | Nó | Troca |
   |---|---|---|
   | `Vostok/Sidebar` | `61:525` | Em cada tela, a instância local vira uma instância do `Sidebar` da Vega, do mesmo tamanho e na mesma posição, com os 5 itens de navegação visíveis (Painel, Projetos, Specs, Tarefas e Documentos, com os mesmos textos e ícones da instância local), o item atual igual ao item com `estado=ativo` da instância local, o rodapé com Tema escuro e Configurações e o slot entre os itens e o rodapé trocado por `Vostok/Spec em andamento` (RF-15, RF-26, CT-15, CT-26). |
   | `Vostok/Item de navegação` | `59:390` | Some com o `Vostok/Sidebar`: os itens passam a ser os do `Sidebar` da Vega. Na tela `Vostok · Configurações`, as instâncias fora da Sidebar (o menu das seções de configuração) viram instâncias do `Button` da Vega com `variant=ghost`, o `icon` igual ao ícone do item e o mesmo texto, e o item ativo com `variant=secondary`, numa coluna com auto-layout vertical no lugar do menu (decisão D-04 do técnico). |
   | `Vostok/Spec em andamento` | `59:403` | Fica local e vira o conteúdo do slot do `Sidebar`: refaça o componente como um único `COMPONENT` chamado `Vostok/Spec em andamento`, com auto-layout vertical, o título "Em andamento" e os dois itens do grupo da `Vostok/Sidebar` local (SPEC-001 e SPEC-003, com o progresso da SPEC-003 como instância do `ProgressBar` da Vega com `size=compact`), copiando textos, estilos de texto e variáveis do grupo `61:502` e das instâncias `61:504` e `61:509`; apague o conjunto antigo depois de nenhuma instância apontar para ele (decisão D-03 do técnico). |
   | `Vostok/Barra superior` | `61:536` | O `Topbar` da Vega, com o título configurável igual ao texto da instância local e o `ConnectionStatus` no slot do fim (RF-16, CT-16). |
   | `Vostok/Voltar` | `59:409` | A propriedade de voltar do `PageHeader` da tela ligada, com o mesmo texto, e a instância local apagada (RF-17, CT-17). |
   | `Vostok/Pílula de filtro` | `59:418` | Cada grupo de pílulas da tela vira um `Tabs` da Vega com a variante em pílula, uma aba visível por pílula, os mesmos textos, a contagem quando a pílula a mostra e a aba ativa igual à pílula com `ativa=sim` (RF-18, RF-25). |
   | `Vostok/Aba` | `59:425` | Cada grupo de abas da tela vira um `Tabs` da Vega na variante de sublinhado, com 4 abas visíveis, os mesmos textos e a ativa igual à aba com `ativa=sim` (RF-18, CT-18). |
   | `Vostok/Célula de ID e título`, `Vostok/Tabela · cabeçalho` e `Vostok/Tabela · célula` | `59:429`, `59:432` e `59:435` | Cada tabela da tela (o frame que contém essas instâncias) vira um `DataTable` da Vega com o mesmo número de colunas e de linhas, os cabeçalhos e os textos das células; a célula de ID e título vira a primeira coluna, e as instâncias da Vega dentro das células (`Badge`, `ProgressBar`) entram nas células equivalentes (RF-06, RF-07). Uma `Vostok/Célula de ID e título` fora de tabela vira um `DataTable` de uma coluna com o mesmo texto. |
   | `Vostok/Progresso compacto` | `59:440` | O `ProgressBar` da Vega com `size=compact`, o mesmo valor e o mesmo texto, e `tone=success` quando a barra local estava no tom de sucesso (RF-03, RF-04). |
   | `Vostok/Linha de metadado` | `59:444` | As linhas seguidas de uma tela viram um só `DescriptionList` da Vega com um item por linha, na mesma ordem, com os mesmos rótulos e valores (RF-08). |
   | `Vostok/Cartão de tarefa` | `61:387` | O `BoardCard` da Vega com o identificador, a linha auxiliar, o título e os fatos da instância local (RF-10). |
   | `Vostok/Cabeçalho de raia` | `61:418` | Cada raia do quadro (o cabeçalho e os cartões abaixo dele) vira um `BoardColumn` da Vega com o mesmo título, o tom igual ao `tom` da instância local, a contagem e os `BoardCard` da raia (RF-09, RN-04). |
   | `Vostok/Item da faixa de contagem` | `61:422` | Os 6 itens seguidos viram um só `CountStrip` da Vega com os mesmos rótulos e contagens, inclusive as de 0 (RF-11). |
   | `Vostok/Navegação entre tarefas` | `61:431` | O `PagerNav` da Vega com o anterior e o próximo da instância local (RF-12). |
   | `Vostok/Cartão de spec em andamento` | `61:468` | Fica local, montado com o slot do `Card`: tire do componente o fundo, a borda, o raio e o preenchimento próprios do cartão (o `Card` dá esses) e, na tela `Vostok · Início`, troque a instância local por um `Card` da Vega com o slot de conteúdo trocado por `Vostok/Cartão de spec em andamento` (RF-19, CT-19). |
   | `Vostok/Link de documento`, `Vostok/Item da ordem das specs` e `Vostok/Item de tarefa que falta` | `61:425`, `61:438` e `61:447` | Ficam locais, sem mudança. |

   Se um componente da Vega não aceitar o conteúdo pedido (por exemplo, um `DataTable` do Figma com menos colunas ou linhas do que a tabela da tela, ou um `Tabs` com menos abas), **pare** sem trocar aquela linha e avise com o nome do componente e da tarefa que o desenhou. Confira: toda instância listada no passo 2 tem uma linha da tabela.

4. Figma, `Vostok/Spec em andamento` (alterar): refaça o componente como na linha dele no passo 3, dentro de `59:379`, na posição do conjunto antigo. Confira: o `use_figma` devolve o `id` do componente novo e `0` valores soltos pela função `conta` do script do passo 9 da TASK-13 da SPEC-007.

5. Figma, `Vostok/Cartão de spec em andamento` (alterar): tire do componente `61:468` o fundo, a borda, o raio e o preenchimento próprios do cartão. Confira: o `use_figma` devolve `fills` e `strokes` vazios no nó `61:468`.

6. Figma, telas (alterar), uma chamada `use_figma` por tela, na ordem do "Ler", aplicando as linhas do passo 3 que a tela usa: crie cada instância da Vega com `createInstance()` no componente da Vega (nó do passo 1; num conjunto, a variante pedida), insira-a no mesmo pai e no mesmo índice da instância ou do grupo local, com o mesmo tamanho e as mesmas restrições, preencha as propriedades de componente e os slots com `setProperties` e apague a instância ou o grupo local. Textos: carregue a fonte antes de mudar (regra 8 da `figma-use`). Devolva os `id` criados e apagados e tire um `screenshot()` da tela. Confira: a tela não tem texto cortado, sobreposição nem instância do componente de espaço reservado dos slots, e cada slot usado mostra o conteúdo pedido.

7. Figma, botão de perigo (alterar): na tela `Vostok · Spec · documento`, a instância `Cancelar a spec (sem variante de perigo na Vega)` passa a usar o `Button` da Vega com `variant=danger`, sem cor sobrescrita à mão, e é renomeada para `Cancelar a spec` (RF-01, CA-04). Confira: o `use_figma` devolve as `variantProperties` da instância com `danger`.

8. Figma, valores soltos e sobrescritas (corrigir): rode o script do passo 10 só para ler e, para cada valor solto listado em `soltos` (cor, raio, espaço ou texto sem variável ou estilo em nó próprio da section), ligue-o à variável ou ao estilo da Vega de mesmo valor; para cada sobrescrita de estilo listada em `sobrescritas` (preenchimento, traço, efeito, opacidade, raio, preenchimento interno, espaçamento ou estilo de texto mudado numa instância), troque pela variante ou propriedade da Vega que dá o mesmo desenho. Se nenhuma variante ou propriedade der o desenho, **pare** e avise com a tela, a instância e o campo (RNF-05, CA-04). Confira: uma nova leitura dá `soltos` e `sobrescritas` vazios.

9. Figma, componentes locais (remover): apague de `59:379` os 15 componentes da coluna "Troca" que não ficam locais (`59:390`, `61:525`, `61:536`, `59:409`, `59:418`, `59:425`, `59:429`, `59:432`, `59:435`, `59:440`, `59:444`, `61:387`, `61:418`, `61:422` e `61:431`), um por vez, só depois de conferir que nenhuma instância na página aponta para ele (`figma.currentPage.findAllWithCriteria({ types: ['INSTANCE'] })` com `getMainComponentAsync()`); reorganize os 5 que ficam com auto-layout ou posições sem sobreposição e ajuste o tamanho do frame `59:379` ao conteúdo. Confira: `get_metadata` de `59:379` lista só `Vostok/Spec em andamento`, `Vostok/Cartão de spec em andamento`, `Vostok/Link de documento`, `Vostok/Item da ordem das specs` e `Vostok/Item de tarefa que falta`.

10. `vostok/work/tasks/SPEC-009/figma/secao-vostok.json` (criar): rode com `use_figma` na página `1:4` o script abaixo, trocando só `ESPACO` pelo nome do componente de espaço reservado do passo 1, e grave o objeto devolvido, sem edição, nesse caminho (crie a pasta `vostok/work/tasks/SPEC-009/figma/` se não existir). Confira: `node -e 'const s = require("./vostok/work/tasks/SPEC-009/figma/secao-vostok.json"); console.log(s.locais.length, s.telas.length, s.soltos.length, s.sobrescritas.length)'` imprime `5 10 0 0`.

    ```js
    const ESPACO = "NOME DO ESPAÇO RESERVADO";
    const pagina = await figma.getNodeByIdAsync("1:4");
    await figma.setCurrentPageAsync(pagina);
    const secao = await figma.getNodeByIdAsync("59:378");
    const locais = await figma.getNodeByIdAsync("59:379");
    const paginaDe = (n) => { while (n && n.type !== "PAGE") n = n.parent; return n ? n.id : null; };
    const dentro = (n, id) => { for (; n; n = n.parent) if (n.id === id) return true; return false; };
    const nomeDe = (m) => (m.parent && m.parent.type === "COMPONENT_SET" ? m.parent.name : m.name);
    const solto = (n) => {
      const r = []; const bv = n.boundVariables || {};
      const tintas = (lista, estilo, campo) => { if (estilo || !Array.isArray(lista)) return; for (const p of lista) if (p.visible !== false && p.type === "SOLID" && !(p.boundVariables && p.boundVariables.color)) r.push(campo); };
      if ("fills" in n) tintas(n.fills, n.fillStyleId, "fills");
      if ("strokes" in n) tintas(n.strokes, n.strokeStyleId, "strokes");
      for (const k of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) if (n[k] > 0 && !bv[k]) r.push(k);
      if ("layoutMode" in n && n.layoutMode !== "NONE") for (const k of ["paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "itemSpacing"]) if (n[k] !== 0 && !bv[k]) r.push(k);
      if (n.type === "TEXT" && (typeof n.textStyleId !== "string" || n.textStyleId === "")) r.push("textStyleId");
      return r;
    };
    const soltos = [];
    (function andar(n) {
      if (n.type === "INSTANCE") return;
      for (const c of solto(n)) soltos.push(n.id + " " + n.name + " " + c);
      if ("children" in n) for (const f of n.children) andar(f);
    })(secao);
    const ESTILO = ["fills", "strokes", "effects", "opacity", "cornerRadius", "topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius", "paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "itemSpacing", "fontSize", "fontName", "textStyleId", "fillStyleId", "strokeStyleId"];
    const sobrescritas = [];
    const telas = [];
    for (const tela of secao.children.filter((n) => n.id !== "59:379")) {
      const vega = {}, local = {}, variantes = {}, slotSidebar = [], slotCard = [];
      let outros = 0, espaco = 0;
      for (const i of tela.findAllWithCriteria({ types: ["INSTANCE"] })) {
        const m = await i.getMainComponentAsync();
        if (!m) { outros++; continue; }
        const nome = nomeDe(m);
        if (nome === ESPACO) espaco++;
        if (dentro(m, "59:379")) local[nome] = (local[nome] || 0) + 1;
        else if (paginaDe(m) === "0:1") vega[nome] = (vega[nome] || 0) + 1;
        else outros++;
        if (["Button", "Tabs", "ProgressBar"].includes(nome) && i.variantProperties) (variantes[nome] = variantes[nome] || []).push(Object.entries(i.variantProperties).map(([k, v]) => k + "=" + v).join(","));
        const pai = (() => { for (let n = i.parent; n; n = n.parent) if (n.type === "INSTANCE") return n; return null; })();
        if (pai && dentro(m, "59:379")) { const pm = await pai.getMainComponentAsync(); if (pm && nomeDe(pm) === "Sidebar") slotSidebar.push(nome); if (pm && nomeDe(pm) === "Card") slotCard.push(nome); }
        for (const o of i.overrides || []) for (const f of o.overriddenFields) if (ESTILO.includes(f)) sobrescritas.push(tela.name + " " + i.name + " " + o.id + " " + f);
      }
      telas.push({ nome: tela.name, id: tela.id, vega, local, variantes, slotSidebar, slotCard, outros, espaco });
    }
    return JSON.stringify({ arquivo: "Arzmo5h6QLuT1Yn2aokL5X", secao: "59:378", espaco: ESPACO, locais: locais.children.map((n) => ({ nome: n.name, id: n.id, tipo: n.type })), telas, soltos, sobrescritas });
    ```

11. `vostok/work/tasks/SPEC-009/figma/conferencia.json` (criar): rode com `use_figma` na página `0:1` o script do passo 9 de `vostok/work/.archive/SPEC-007/tasks/TASK-13/execucao.md`, trocando só a primeira linha por `const NOMES = ["Button", "ProgressBar", "StatCard", "Tabs", "Sidebar", "Topbar", "PageHeader", "Card", "Autocomplete", "DataTable", "DescriptionList", "BoardColumn", "BoardCard", "CountStrip", "PagerNav", "FileIcon", "KanbanIcon", "<nome do espaço reservado>"];`, com o nome do passo 1, e grave o objeto devolvido, sem edição, nesse caminho. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/conferencia.json"); console.log(c.componentes.length, c.unbound)'` imprime `18` e um número (o zero é conferido na Verificação).

12. Conferência do retrato (rodar): rode o comando `figma-conferencia.txt` da Verificação. Uma linha `faltando`, `repetido`, `sem_variavel`, `mapa_faltando` ou `retrato_faltando` acima de 0 aponta um defeito da tarefa que desenhou o componente: **pare** sem mudar o Figma, o mapa nem o retrato e avise com o nome do componente e a linha, para retomar aquela tarefa. Confira: código 0.

13. `docs/figma-retrato.json` (alterar): troque só o valor de `gerado_em` pela data do dia (`AAAA-MM-DD`), sem mudar `componentes`. Rode `pnpm exec prettier --check docs/figma-retrato.json`. Confira: `git diff --stat docs/figma-retrato.json` mostra 1 linha mudada.

14. `docs/figma.md` (alterar): acrescente, depois da tabela de `## Componentes` e antes de `## Do Figma para o código`, a seção `## Piloto do Vostok` com: (a) um parágrafo: a section "Vostok" (`59:378`) da página "Produtos" monta as telas do painel do Vostok só com componentes da Vega, salvo os blocos próprios do fluxo do Vostok, que ficam no frame `59:379`; (b) a tabela `| Componente local | Passa a ser |` com as 15 linhas trocadas do passo 3, cada uma com o nome do componente local (sem o nó, que foi apagado) e o componente da Vega; (c) a tabela `| Fica local | Nó |` com os 5 de `secao-vostok.json` (`locais`), com os nós lidos de lá, sem crases. Confira: o comando `figma-secao-vostok.txt` da Verificação termina em `OK: ...`.

15. Evidências manuais (gerar): tire `get_screenshot` da section `59:378` e anexe como `vostok-telas-figma.png`; tire `get_screenshot` do frame `59:379` e anexe como `vostok-locais-figma.png`. Confira: a primeira mostra as dez telas com Sidebar, Topbar e as tabelas da Vega; a segunda, só os 5 componentes locais.

16. Rode o bloco da Verificação inteiro. Confira: código 0.
