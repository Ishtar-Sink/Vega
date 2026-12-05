### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (Fluxo principal passos 1 e 2, FA-01, FA-02, FA-03, coleção "Vega" e modo "light" em "Contratos e interfaces", RF-01, RF-15, CT-11 e "Premissas e dependências")

### Mudar

- `vostok/work/tasks/SPEC-005/figma/arquivo.json` (criar): retrato do arquivo "Vega" (chave, link, equipe, resultado da checagem de modos e de páginas, id e modos da coleção de variáveis "Vega", páginas e seções da página "Produtos"), lido pela Verificação desta tarefa e pelas tarefas seguintes para saber o arquivo, a coleção, o modo escuro e em que página montar.

Nenhum arquivo de `src/` muda: o trabalho é todo no Figma, pelo conector MCP do Figma.

### Passos

1. Skills do conector (carregar): chame `get_figma_skill` com `skill://figma/figma-use/SKILL.md` e depois com `skill://figma/figma-create-new-file/SKILL.md`, e leia as duas antes de qualquer outra chamada ao Figma. Em toda chamada a `use_figma` desta tarefa, passe `skillNames: "figma-use"`. Confira: as duas skills foram lidas sem erro.
2. Plano da equipe (consultar): chame `whoami` e ache, em `plans`, o plano com o nome exato `Victor Batalha's team`. Guarde o `key` (formato `team::<número>`) e o nome. Se não houver esse plano ou houver mais de um com esse nome, **PARE** e pergunte ao usuário qual plano usar, com o template `question`. Confira: um único plano com o nome `Victor Batalha's team`.
3. Arquivo "Vega" (criar): chame `create_new_file` com `fileName: "Vega"`, `editorType: "design"` e `planKey` igual ao `key` do passo 2. Guarde o `fileKey`, a URL e o nome do arquivo citado na mensagem (`File "Vega" created successfully.`) devolvidos, sem editar. Se o Figma recusar o arquivo novo (limite de arquivos da equipe Free ou pedido de upgrade), **PARE** e pergunte ao usuário, com o template `question`, qual arquivo existente usar ou se ele libera espaço (FA-02); não crie o arquivo em outro plano nem nos rascunhos. Confira: a URL tem `/design/<fileKey>` (o Figma pode devolvê-la sem o nome do arquivo no fim; o nome é conferido no retrato do passo 7).
4. Coleção "Vega", checagem do segundo modo e páginas (Figma, `use_figma` com o `fileKey` do passo 3): rode o código abaixo, sem mudar nada. Ele cria a coleção de variáveis "Vega" (ou reaproveita a única que já exista, numa nova rodada), renomeia o primeiro modo para `light` e tenta acrescentar o modo `dark`: a própria criação do modo é a checagem do plano, e `modes_ok` fica `false` quando o Figma recusa. Depois tenta criar as quatro páginas da divisão padrão. Esta é a única tarefa que cria a coleção e os modos: as TASK-03 e TASK-04 só a encontram pelo nome. Guarde o objeto devolvido. Confira: `colecoes_vega` igual a 1; `modes_ok` é `true` ou `false`; `modos` é `["light","dark"]` com `modes_ok` `true` ou `["light"]` com `false`; `pages_max` é `null` quando as quatro páginas foram criadas. Com `colecoes_vega` maior que 1, **PARE** e avise o usuário, com o template `blocker`: o arquivo já tinha coleções "Vega" duplicadas.

   ```js
   const NOMES = ["Fundamentos", "Componentes", "Telas de exemplo", "Produtos"];
   const achadas = (await figma.variables.getLocalVariableCollectionsAsync()).filter((c) => c.name === "Vega");
   const col = achadas[0] ?? figma.variables.createVariableCollection("Vega");
   if (col.modes[0].name !== "light") col.renameMode(col.modes[0].modeId, "light");
   let modes_ok = col.modes.some((m) => m.name === "dark");
   let erro_modo = null;
   if (!modes_ok) {
     try {
       col.addMode("dark");
       modes_ok = true;
     } catch (e) {
       erro_modo = String(e);
     }
   }
   if (figma.root.children[0].name !== NOMES[0] && !figma.root.children.some((p) => p.name === NOMES[0])) figma.root.children[0].name = NOMES[0];
   let pages_max = null;
   let erro_pagina = null;
   for (const nome of NOMES.slice(1)) {
     if (figma.root.children.some((p) => p.name === nome)) continue;
     try {
       const p = figma.createPage();
       p.name = nome;
     } catch (e) {
       pages_max = figma.root.children.length;
       erro_pagina = String(e);
       break;
     }
   }
   const colecoes_vega = (await figma.variables.getLocalVariableCollectionsAsync()).filter((c) => c.name === "Vega").length;
   return { colecoes_vega, collection_id: col.id, modos: col.modes.map((m) => m.name), modes_ok, erro_modo, pages_max, erro_pagina, pages: figma.root.children.map((p) => ({ id: p.id, name: p.name })) };
   ```

5. Divisão das páginas (decidir pelo retorno do passo 4, sem perguntar):
   - `pages_max` igual a `null`: mantenha as páginas `Fundamentos`, `Componentes`, `Telas de exemplo` e `Produtos`, nessa ordem, e siga para o passo 6.
   - `pages_max` igual a 3 (ou maior que 3 e menor que 4, o que não acontece): FA-03. Rode em `use_figma` o código abaixo, que deixa as três páginas `Fundamentos e componentes`, `Telas de exemplo` e `Produtos`, nessa ordem.
   - `pages_max` menor que 3: **PARE** e pergunte ao usuário, com o template `question`, como dividir as páginas, citando o `erro_pagina`.

   ```js
   const NOMES = ["Fundamentos e componentes", "Telas de exemplo", "Produtos"];
   const paginas = figma.root.children;
   NOMES.forEach((nome, i) => {
     if (paginas[i]) paginas[i].name = nome;
     else figma.createPage().name = nome;
   });
   return figma.root.children.map((p) => ({ id: p.id, name: p.name }));
   ```

   Confira: a lista devolvida (ou a do passo 4) tem exatamente os nomes da divisão escolhida, sem a página padrão `Page 1`.
6. Página "Produtos" (Figma, `use_figma`): rode o código abaixo, que cria uma seção vazia, sem preenchimento, para cada produto da tabela de nomes de `Ishtar-Sink/.github` `docs/identidade-ecossistema.md`, menos a Vega (RF-15). A seção fica sem preenchimento (`fills = []`) para não deixar cor solta no arquivo. Confira: o retorno tem as cinco seções `Nebula`, `Atria`, `Flare`, `Translunar` e `Synestia`, todas com `children: 0`.

   ```js
   const PRODUTOS = ["Nebula", "Atria", "Flare", "Translunar", "Synestia"];
   const pagina = figma.root.children.find((p) => p.name === "Produtos");
   await figma.setCurrentPageAsync(pagina);
   PRODUTOS.forEach((nome, i) => {
     if (pagina.children.some((n) => n.type === "SECTION" && n.name === nome)) return;
     const s = figma.createSection();
     s.name = nome;
     s.resizeWithoutConstraints(1440, 1024);
     s.x = i * 1600;
     s.y = 0;
     s.fills = [];
   });
   return pagina.children.map((n) => ({ id: n.id, name: n.name, type: n.type, children: n.children.length }));
   ```

7. Retrato do arquivo (Figma, `use_figma`): no código abaixo, troque só os seis valores de `C` pelos do passo 2 (`team`, o nome do plano), do passo 3 (`fileKey`, `url` e `name`, como o `create_new_file` devolveu) e do passo 4 (`modes_ok` e `pages_max`), e rode. O código lê do Figma a coleção "Vega" (`collection_id` e `modes`); o `figma.root.name` da Plugin API devolve `Document`, por isso o nome vem do passo 3. Grave o JSON devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/arquivo.json` (crie a pasta `vostok/work/tasks/SPEC-005/figma/` se ela não existir). Confira: o arquivo gravado tem `fileKey`, `url`, `team`, `modes_ok`, `pages_max`, `name`, `collection_id`, `modes`, `pages` e `produtos`, com `name` igual a `Vega`.

   ```js
   const C = { fileKey: "<fileKey do passo 3>", url: "<url do passo 3>", name: "<nome do arquivo do passo 3>", team: "<nome do plano do passo 2>", modes_ok: false, pages_max: null };
   const cols = (await figma.variables.getLocalVariableCollectionsAsync()).filter((c) => c.name === "Vega");
   const collection_id = cols.length === 1 ? cols[0].id : null;
   const modes = cols.length === 1 ? cols[0].modes.map((m) => ({ modeId: m.modeId, name: m.name })) : [];
   const pages = figma.root.children.map((p) => ({ id: p.id, name: p.name }));
   const prod = figma.root.children.find((p) => p.name === "Produtos");
   await prod.loadAsync();
   const produtos = prod.children.filter((n) => n.type === "SECTION").map((n) => ({ id: n.id, name: n.name, children: n.children.length }));
   return { ...C, collection_id, modes, pages, produtos };
   ```

8. Verificação (rodar): execute o bloco de "Verificação" a partir da raiz do projeto. Confira: `colecao=ok`, `modos=ok`, `paginas=ok`, `faltando=0` e código de saída 0.
9. Print da página "Produtos" (Figma): chame `get_screenshot` com o `fileKey` e o `id` da página `Produtos` de `arquivo.json` (se o Figma recusar o id da página, use o `id` de cada seção). Baixe a imagem pela URL devolvida e anexe-a como a evidência `produtos.png`, ou peça ao usuário um print da página. Confira: a imagem mostra as cinco seções vazias com os nomes dos produtos.
