### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md`: RF-09, RF-12, RF-13, CT-14, RN-03, RN-05 e "Contratos e interfaces" (formato da descrição e da tabela de `docs/figma.md`).
- `vostok/work/tasks/SPEC-005/figma/arquivo.json`: `fileKey` e `pages` do arquivo "Vega", gravados pela TASK-01.
- `vostok/work/tasks/SPEC-005/figma/variaveis-cor.json`: confirma que a variável `color/text` existe (TASK-03).
- `src/icons/interface-icons.tsx`: os 36 ícones de interface (`createIcon(<ícone do lucide>, '<Nome>')`).
- `src/icons/view-icons.tsx`: os 6 ícones de visualização e o tamanho padrão `size = 18`.
- `src/icons/icon.types.ts`: a união `size?: 16 | 20 | 24`.
- `src/icons/icon.tsx`: traço `currentColor` de espessura 2 e tamanho padrão 20.
- `src/index.ts`: os ícones exportados por `./icons`.
- `docs/figma.md`: a tabela "Componentes", criada pela TASK-02.

### Mudar

- `docs/figma.md` (alterar): acrescenta na tabela "Componentes" uma linha por ícone (42 linhas, lote 4), com o `id` do nó no Figma (RF-16, RN-05).
- `vostok/work/tasks/SPEC-005/figma/componentes-icones.json` (criar): retrato dos ícones lido do Figma, comparado com o código pela Verificação.

### Passos

Todo o trabalho no Figma é feito pelo conector MCP do Figma, no arquivo `fileKey` de `arquivo.json`. Não mude nada em `src/`.

1. Figma (ler): antes do primeiro `use_figma`, carregue as skills do conector com `get_figma_skill` para `figma-use` e `figma-generate-library`, e siga as regras delas nas chamadas seguintes. Confira: as duas skills carregadas.
2. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): anote o `fileKey` e o `id` da página cujo `name` contém `Componentes` (sem diferenciar maiúsculas; com o limite de páginas, FA-03, é a página que junta fundamentos e componentes). Confira: há exatamente uma página com `Componentes` no nome; se não houver, **pare** e avise o usuário.
3. Terminal (ler): na raiz do projeto, gere o SVG de cada ícone a 24 px, a partir do próprio código (lucide para os de interface, os caminhos de `view-icons.tsx` para os de visualização):

   ```bash
   node --input-type=module -e 'import { readFileSync as r } from "node:fs"; import { renderToStaticMarkup as m } from "react-dom/server"; import { createElement as h } from "react"; import * as L from "lucide-react"; const o = {}; for (const [, lu, n] of r("src/icons/interface-icons.tsx", "utf8").matchAll(/createIcon\((\w+), .(\w+).\)/g)) o[n] = m(h(L[lu], { size: 24, strokeWidth: 2 })).replace(/ class="[^"]*"| aria-hidden="true"/g, ""); for (const [, n, b] of r("src/icons/view-icons.tsx", "utf8").matchAll(/export function (\w+Icon)\(props: ViewIconProps\) \{\s*return \(\s*<ViewIcon \{\.\.\.props\}>([\s\S]*?)<\/ViewIcon>/g)) o[n] = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" + b.replace(/\s*\n\s*/g, "") + "</svg>"; for (const k in o) o[k] = o[k].replace(/currentColor/g, "#000000"); console.log(JSON.stringify(o)); console.error("icones=" + Object.keys(o).length)'
   ```

   Confira: a saída de erro mostra `icones=42` e a saída padrão é um objeto JSON `{ "<Nome>": "<svg ...>" }`.
4. Figma (criar): rode com `use_figma` o script abaixo, trocando `__SAIDA_DO_PASSO_3__` pelo JSON do passo 3 (sem edição) e `__ID_DA_PAGINA__` pelo `id` do passo 2. Ele cria a seção "Ícones" na página de componentes; cada ícone de interface vira um conjunto `<Nome>` com as variantes `size=16`, `size=20` e `size=24` (o SVG de 24 px reescalado, como faz o `lucide` no navegador); cada ícone de visualização vira um componente simples `<Nome>` de 18 px; logo depois do `createNodeFromSvg`, os nós de cada ícone são achatados num só vetor com `figma.flatten`, antes de ligar o traço, porque alguns SVGs têm `<rect rx>` (`CalendarIcon` do lucide, `GridIcon`, `TableIcon` e `DayIcon` de `src/icons/view-icons.tsx`), que o `createNodeFromSvg` vira RECTANGLE com raio solto, sem variável; todo traço fica ligado à variável `color/text` (o `currentColor` do código), sem preenchimento; a descrição é `@ishtar-sink/vega · <Nome>` e, na linha seguinte, `src/icons/`.

   ```js
   const SVGS = __SAIDA_DO_PASSO_3__;
   const PAGINA = "__ID_DA_PAGINA__";
   const VISUALIZACAO = ["ListIcon", "GridIcon", "ShelfIcon", "TableIcon", "DayIcon", "TimelineIcon"];
   const TAMANHOS = [16, 20, 24];
   const pagina = figma.root.children.find((p) => p.id === PAGINA);
   await figma.setCurrentPageAsync(pagina);
   const texto = (await figma.variables.getLocalVariablesAsync("COLOR")).find((x) => x.name === "color/text");
   const tinta = figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", texto);
   const descricao = (nome) => "@ishtar-sink/vega · " + nome + "\nsrc/icons/";
   function icone(nome, lado) {
     const quadro = figma.createNodeFromSvg(SVGS[nome]);
     figma.flatten([...quadro.children], quadro);
     quadro.rescale(lado / 24);
     const c = figma.createComponentFromNode(quadro);
     c.fills = [];
     for (const n of c.findAll(() => true)) {
       if ("fills" in n) n.fills = [];
       if ("strokes" in n && n.strokes.length) n.strokes = [tinta];
     }
     return c;
   }
   const secao = figma.createSection();
   secao.name = "Ícones";
   pagina.appendChild(secao);
   let i = 0;
   for (const nome of Object.keys(SVGS)) {
     let no;
     if (VISUALIZACAO.includes(nome)) {
       no = icone(nome, 18);
       no.name = nome;
       secao.appendChild(no);
     } else {
       const variantes = TAMANHOS.map((t, j) => { const c = icone(nome, t); c.name = "size=" + t; c.x = j * 32; c.y = 0; return c; });
       no = figma.combineAsVariants(variantes, secao);
       no.name = nome;
       no.fills = [];
       no.strokes = [];
     }
     no.description = descricao(nome);
     no.x = (i % 6) * 140 + 40;
     no.y = Math.floor(i / 6) * 80 + 40;
     i++;
   }
   secao.resizeWithoutConstraints(6 * 140 + 40, Math.ceil(i / 6) * 80 + 40);
   return "montados=" + i;
   ```

   Confira: o script devolve `montados=42`. Se o conector recusar o tamanho do script, rode-o duas vezes, a primeira só com os 36 ícones de interface em `SVGS` e a segunda só com os 6 de visualização (na segunda, crie a seção com outro nome, "Ícones de visualização").
5. Figma (ler): rode com `use_figma` o script de leitura abaixo, trocando `__NOMES__` pela lista JSON dos 42 nomes de ícones (as chaves do JSON do passo 3), e grave o texto devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/componentes-icones.json`.

   ```js
   const NOMES = __NOMES__;
   await figma.loadAllPagesAsync();
   const ligado = (n, k) => Boolean(n.boundVariables && n.boundVariables[k]);
   const tintaSolta = (p) => p.visible !== false && (p.type === "SOLID" ? !(p.boundVariables && p.boundVariables.color) : Array.isArray(p.gradientStops) && p.gradientStops.some((s) => !(s.boundVariables && s.boundVariables.color)));
   const comEstilo = (id) => typeof id === "string" && id !== "";
   function soltos(n) {
     let c = 0;
     if (Array.isArray(n.fills) && !comEstilo(n.fillStyleId)) c += n.fills.filter(tintaSolta).length;
     if (Array.isArray(n.strokes) && !comEstilo(n.strokeStyleId)) c += n.strokes.filter(tintaSolta).length;
     for (const k of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) if (typeof n[k] === "number" && n[k] !== 0 && !ligado(n, k)) c++;
     if (n.layoutMode && n.layoutMode !== "NONE") {
       for (const k of ["paddingLeft", "paddingRight", "paddingTop", "paddingBottom"]) if (n[k] !== 0 && !ligado(n, k)) c++;
       if (n.itemSpacing !== 0 && n.primaryAxisAlignItems !== "SPACE_BETWEEN" && !ligado(n, "itemSpacing")) c++;
       if (n.layoutWrap === "WRAP" && n.counterAxisSpacing !== 0 && !ligado(n, "counterAxisSpacing")) c++;
     }
     if (n.type === "TEXT" && !comEstilo(n.textStyleId)) c++;
     if ("children" in n) for (const f of n.children) c += soltos(f);
     return c;
   }
   const lado = (n) => Math.round(n.width) + "x" + Math.round(n.height);
   const alvo = figma.root.findAll((n) => NOMES.includes(n.name) && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
   const resultado = alvo.map((n) => ({
     name: n.name,
     id: n.id,
     type: n.type,
     description: n.description,
     variantAxes: Object.fromEntries(Object.entries(n.componentPropertyDefinitions).filter(([, d]) => d.type === "VARIANT").map(([k, d]) => [k, d.variantOptions])),
     variants: n.type === "COMPONENT_SET" ? n.children.map((v) => v.name) : [],
     dims: Object.fromEntries(n.type === "COMPONENT_SET" ? n.children.map((v) => [v.name, lado(v)]) : [[n.name, lado(n)]]),
     unbound: soltos(n),
   })).sort((a, b) => a.name.localeCompare(b.name));
   return JSON.stringify(resultado, null, 2);
   ```

   Confira: o arquivo tem 42 objetos, 36 com `"type": "COMPONENT_SET"` e 6 com `"type": "COMPONENT"`, todos com `"unbound": 0`. Com `unbound` maior que 0 em algum ícone, ache a causa e repita este passo: traço solto, ligue o traço restante a `color/text`; preenchimento solto, apague o preenchimento; raio solto (um RECTANGLE com `cornerRadius` vindo de um `<rect rx>` que não foi achatado), achate os nós desse componente com `figma.flatten` e ligue de novo o traço do vetor resultante a `color/text`.
6. Figma (ler): tire o print da seção "Ícones" com `get_screenshot` (o `nodeId` da seção) e entregue ao usuário para anexar como a evidência `icones.png`. Confira: os 36 conjuntos com três tamanhos e os 6 ícones de visualização aparecem legíveis.
7. `docs/figma.md` (alterar): gere as linhas do mapa a partir do retrato com
   `node -e 'for (const x of require("./vostok/work/tasks/SPEC-005/figma/componentes-icones.json")) console.log("| " + x.name + " | 4 | " + x.id + " | em dia |")'`
   e acrescente as 42 linhas impressas, sem edição, no fim da tabela da seção "## Componentes", logo depois da última linha da tabela (sem linha em branco no meio). Não mude as outras seções. Confira: `grep -c ' | 4 | ' docs/figma.md` mostra 42.
8. Terminal (ler): rode o bloco da Verificação. Confira: todas as contagens de problema em 0 e código de saída 0.
