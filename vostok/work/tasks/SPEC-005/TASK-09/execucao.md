### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (RF-14, CT-10, CT-16)
- `vostok/work/tasks/SPEC-005/figma/arquivo.json`
- `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json`
- `vostok/work/tasks/SPEC-005/figma/componentes-lote1b.json`
- `src/index.ts`
- `src/page-header/page-header.tsx`, `src/toolbar/toolbar.tsx`, `src/tabs/tabs.tsx`, `src/card/card.tsx`, `src/badge/badge.tsx`, `src/button/button.tsx`, `src/menu-button/menu-button.tsx` (props e textos de exemplo)

### Mudar

- `vostok/work/tasks/SPEC-005/figma/telas.json` (criar): retrato da página "Telas de exemplo" lido do Figma, base da Verificação; as telas ficam no arquivo "Vega" do Figma, fora do repositório.

### Passos

1. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): anote o `fileKey` e confira que `pages` tem a página `Telas de exemplo`. Confira: `node -e 'const a = require("./vostok/work/tasks/SPEC-005/figma/arquivo.json"); console.log(a.fileKey, a.pages.some((p) => p.name === "Telas de exemplo"))'` imprime o `fileKey` e `true`; com `false`, **pare** e avise que a TASK-01 não criou a página.
2. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` a skill `figma-use` e siga as regras dela em todos os scripts. Confira: a skill carregada na sessão.
3. `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json` e `vostok/work/tasks/SPEC-005/figma/componentes-lote1b.json` (ler): confira que os componentes das duas telas existem no arquivo. Confira: `node -e 'const n = [...require("./vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json"), ...require("./vostok/work/tasks/SPEC-005/figma/componentes-lote1b.json")].map((c) => c.name); console.log(["PageHeader", "TextField", "SelectField", "TextAreaField", "RadioGroup", "SegmentedField", "Checkbox", "Switch", "Button", "Toolbar", "Tabs", "Card", "Badge", "MenuButton"].filter((x) => !n.includes(x)).length)'` imprime `0`; com outro número, **pare** e avise que a TASK-07 ou a TASK-08 não terminou.
4. Figma, página `Telas de exemplo` (criar): com `use_figma`, crie o frame `Formulário` em x = 0, y = 0, com largura 1280, auto-layout vertical, preenchimento ligado a `color/bg`, padding ligado a `space/8` e gap ligado a `space/6`. Dentro dele, só instâncias dos componentes do arquivo e frames de layout sem texto, nesta ordem:
   1. PageHeader, com o título "Novo projeto" e a descrição "Preencha os dados do projeto".
   2. Frame de layout `Campos` (auto-layout vertical, largura 640, gap ligado a `space/4`, sem preenchimento), com TextField "Nome", SelectField "Categoria", TextAreaField "Descrição", RadioGroup "Prioridade" (Baixa, Média, Alta), SegmentedField "Visibilidade" (Privado, Equipe, Público), Checkbox "Avisar a equipe" e Switch "Ativo".
   3. Frame de layout `Ações` (auto-layout horizontal, gap ligado a `space/3`, sem preenchimento), com Button `variant=secondary` "Cancelar" e Button `variant=primary` "Salvar".

   Os textos mudam pelas propriedades de texto da instância ou pelos textos de dentro dela, nunca por um texto novo fora da instância. Todas as instâncias na variante `state=default`. Confira: `get_metadata` do frame mostra só nós `INSTANCE` e os frames `Campos` e `Ações`.
5. Figma, página `Telas de exemplo` (criar): crie o frame `Listagem` em x = 1360, y = 0, com a mesma largura, o mesmo auto-layout, o mesmo preenchimento e as mesmas variáveis de padding e gap do `Formulário`. Dentro dele, nesta ordem:
   1. PageHeader, com o título "Projetos" e a descrição "Projetos da equipe".
   2. Toolbar, com um Button `variant=primary` "Novo projeto" se o componente Toolbar tiver um espaço de ação; senão, Toolbar como está.
   3. Tabs, com as abas "Ativos", "Arquivados" e "Todos".
   4. Frame de layout `Itens` (auto-layout vertical, largura preenchendo o pai, gap ligado a `space/3`, sem preenchimento), com três frames de layout `Item` (auto-layout horizontal, alinhamento ao centro, gap ligado a `space/3`, sem preenchimento). Cada `Item` tem um Card (largura preenchendo o `Item`), um Badge e um MenuButton. O Card da TASK-08 tem um único texto, a propriedade de texto `conteudo`: o nome do projeto e a descrição vão nesse único texto `conteudo`, separados por quebra de linha (nome na primeira linha, descrição na segunda), sem texto novo fora da instância. Os três itens, com o texto `conteudo` do Card (nome, quebra de linha, descrição) e o Badge: "Site novo" + "Nova versão do site da equipe" com Badge `tone=success` "Em dia"; "Aplicativo" + "Aplicativo móvel para clientes" com Badge `tone=warning` "Atrasado"; e "Relatório anual" + "Resultados do ano para a diretoria" com Badge `tone=info` "Em revisão".

   Confira: `get_metadata` do frame mostra só nós `INSTANCE` e os frames `Itens` e `Item`.
6. Figma (conferir): tire `get_screenshot` de cada frame e compare com os componentes: textos legíveis, alinhamento e espaçamento uniformes; corrija o que destoar só com as instâncias e as variáveis. Confira: os dois prints sem texto cortado nem elemento sobreposto.
7. `vostok/work/tasks/SPEC-005/figma/telas.json` (criar): rode com `use_figma` o script de leitura abaixo, sem mudar nada além do que a skill `figma-use` exigir para devolver o valor, e grave o JSON devolvido, sem edição, nesse caminho. O script lista, em cada tela, as instâncias de primeiro nível (com o componente e se ele vem de outro arquivo), os nós que não são instância nem frame de layout (`soltos`) e os valores sem variável dos frames de layout (`unbound`). Confira: `node -e 'console.log(require("./vostok/work/tasks/SPEC-005/figma/telas.json").telas.length)'` imprime `2`.

   ```js
   await figma.loadAllPagesAsync();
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
   const pagina = figma.root.children.find((p) => p.name === "Telas de exemplo");
   const telas = [];
   for (const nome of ["Formulário", "Listagem"]) {
     const f = pagina.children.find((n) => n.type === "FRAME" && n.name === nome);
     if (!f) continue;
     const instancias = [];
     const soltos = [];
     let unbound = solto(f);
     const anda = async (no) => {
       for (const c of no.children) {
         if (c.type === "INSTANCE") {
           const m = await c.getMainComponentAsync();
           const comp = m && m.parent && m.parent.type === "COMPONENT_SET" ? m.parent : m;
           instancias.push({ name: c.name, componente: comp ? comp.name : null, remoto: m ? m.remote : null });
         } else if (c.type === "FRAME") {
           unbound += solto(c);
           await anda(c);
         } else soltos.push({ id: c.id, name: c.name, type: c.type });
       }
     };
     await anda(f);
     telas.push({ name: nome, id: f.id, instancias, soltos, unbound });
   }
   return { page: { id: pagina.id, name: pagina.name }, telas };
   ```
8. Verificação (rodar): rode o bloco da Verificação. Se aparecer uma linha `solto`, `componente_faltando`, `fora_do_codigo` ou `de_fora_do_arquivo`, corrija a tela no Figma e repita o passo 7. Confira: o bloco termina com código 0.
9. Evidência manual (gerar): tire `get_screenshot` da página `Telas de exemplo` (ou dos dois frames lado a lado) e anexe a imagem como `telas-de-exemplo.png`. Confira: a imagem mostra o `Formulário` e a `Listagem`.
