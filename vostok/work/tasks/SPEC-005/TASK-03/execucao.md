### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (RF-02, RF-20, RF-21, RNF-01, RNF-02, CB-01, CT-02, CT-19, CT-20, FA-01 e os nomes das variáveis em "Contratos e interfaces")
- `src/theme/tokens.ts` (`light`, `dark`, `gradients` e `itemPalette`: fonte de todos os valores)
- `src/theme/tokens.css` (linhas 1 a 75: os nomes das variáveis CSS em `kebab-case`, que os nomes do Figma espelham)
- `vostok/work/tasks/SPEC-005/figma/arquivo.json` (retrato da TASK-01: `fileKey`, `modes_ok` e os modos da coleção "Vega", que a TASK-01 cria)

### Mudar

- `vostok/work/tasks/SPEC-005/figma/variaveis-cor.json` (criar): retrato das variáveis `color/*`, `gradient/*` e `item-palette/*` da coleção "Vega", lido pela Verificação e pelas tarefas seguintes.

Nenhum arquivo de `src/` muda: as variáveis são criadas no Figma, pelo conector MCP do Figma, a partir de `src/theme/tokens.ts` (RN-01).

### Passos

1. Skills do conector (carregar): chame `get_figma_skill` com `skill://figma/figma-use/SKILL.md` e depois com `skill://figma/figma-generate-library/SKILL.md`, e leia as duas antes do primeiro `use_figma`. Em toda chamada a `use_figma` desta tarefa, passe `skillNames: "figma-use,figma-generate-library"`. Confira: as duas skills foram lidas sem erro.
2. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): guarde `fileKey` e `modes_ok`. Se o arquivo não existir, **PARE**: a TASK-01 não terminou. Confira: `modes_ok` é `true` ou `false`.
3. Lista das cores (gerar, na raiz do projeto): rode o comando abaixo, que lê `src/theme/tokens.ts` e imprime, numa linha, a lista JSON das 56 variáveis de cor: 30 `color/*` (as chaves de `light` sem as sombras, CB-01), 6 `gradient/*` e 20 `item-palette/*`, com o valor claro, o escuro (nas de gradiente e paleta, igual ao claro, RF-21) e a sintaxe CSS das `color/*`. Não digite valores à mão. Confira: a lista tem 56 itens e começa com `{"name":"color/bg","light":"#f3f0fa","dark":"#0b0816"`.

   ```bash
   node --input-type=module -e '
   import { light, dark, gradients, itemPalette } from "./src/theme/tokens.ts";
   const k = (s) => s.replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();
   const out = [];
   for (const [c, v] of Object.entries(light)) {
     if (c.startsWith("shadow")) continue;
     out.push({ name: "color/" + k(c), light: v.toLowerCase(), dark: dark[c].toLowerCase(), css: "var(--" + k(c) + ")" });
   }
   for (const [g, [s, e]] of Object.entries(gradients)) {
     out.push({ name: "gradient/" + g + "-start", light: s.toLowerCase(), dark: s.toLowerCase() });
     out.push({ name: "gradient/" + g + "-end", light: e.toLowerCase(), dark: e.toLowerCase() });
   }
   itemPalette.forEach(([s, e], i) => {
     out.push({ name: "item-palette/" + (i + 1) + "-start", light: s.toLowerCase(), dark: s.toLowerCase() });
     out.push({ name: "item-palette/" + (i + 1) + "-end", light: e.toLowerCase(), dark: e.toLowerCase() });
   });
   console.log(JSON.stringify(out));
   '
   ```

4. Variáveis de cor (Figma, `use_figma` com o `fileKey` do passo 2): no código abaixo, troque `/* lista do passo 3 */` pela saída do passo 3, colada sem edição, e rode. O código encontra a coleção "Vega", criada pela TASK-01, só pelo nome; nunca cria coleção nem modo. Com zero ou mais de uma coleção "Vega", ele não grava nada e devolve `colecoes_vega`. Ele cria ou atualiza cada variável no modo "light" e, se a coleção tiver o modo "dark", no "dark" (FA-01). Confira o retorno:
   - `colecoes_vega` igual a 1. Se for diferente, **PARE** e avise o usuário, com o template `blocker`: a coleção "Vega" da TASK-01 falta ou está duplicada.
   - `modos` igual a `["light","dark"]` com `modes_ok` `true`, ou `["light"]` com `false`. Se for diferente, **PARE** e avise o usuário, com o template `blocker`: os modos da coleção não seguem o retrato da TASK-01.
   - `total` igual a 56.

   ```js
   const DATA = /* lista do passo 3 */;
   const rgb = (h) => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
   const achadas = (await figma.variables.getLocalVariableCollectionsAsync()).filter((c) => c.name === "Vega");
   if (achadas.length !== 1) return { colecoes_vega: achadas.length };
   const col = achadas[0];
   const light = col.modes.find((m) => m.name === "light");
   const dark = col.modes.find((m) => m.name === "dark");
   const existentes = new Map();
   for (const id of col.variableIds) {
     const v = await figma.variables.getVariableByIdAsync(id);
     existentes.set(v.name, v);
   }
   for (const d of DATA) {
     const v = existentes.get(d.name) ?? figma.variables.createVariable(d.name, col, "COLOR");
     v.setValueForMode(light.modeId, rgb(d.light));
     if (dark) v.setValueForMode(dark.modeId, rgb(d.dark));
     if (d.css) v.setVariableCodeSyntax("WEB", d.css);
   }
   return { colecoes_vega: achadas.length, modos: col.modes.map((m) => m.name), total: DATA.length };
   ```

5. Retrato das cores (Figma, `use_figma`): rode o código abaixo, sem mudar nada, e grave o JSON devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/variaveis-cor.json`. Confira: o arquivo tem `collection: "Vega"`, `modes` e 56 itens em `variables`.

   ```js
   const PREFIXOS = ["color/", "gradient/", "item-palette/"];
   const h = (x) => Math.round(x * 255).toString(16).padStart(2, "0");
   const hex = (c) => "#" + h(c.r) + h(c.g) + h(c.b) + (c.a !== undefined && c.a < 1 ? h(c.a) : "");
   const col = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === "Vega");
   const variables = [];
   for (const id of col.variableIds) {
     const v = await figma.variables.getVariableByIdAsync(id);
     if (!PREFIXOS.some((p) => v.name.startsWith(p))) continue;
     const valuesByMode = {};
     for (const m of col.modes) {
       const val = v.valuesByMode[m.modeId];
       valuesByMode[m.name] = val && val.type === "VARIABLE_ALIAS" ? "alias:" + val.id : v.resolvedType === "COLOR" ? hex(val) : Math.round(val * 10000) / 10000;
     }
     variables.push({ name: v.name, type: v.resolvedType, valuesByMode });
   }
   return { collection: col.name, modes: col.modes.map((m) => ({ modeId: m.modeId, name: m.name })), variables };
   ```

6. Verificação (rodar): execute o bloco de "Verificação" a partir da raiz do projeto. Confira: `faltando=0`, `diferentes=0`, `diferentes_dark=0`, `sobrando=0` e código de saída 0. Com diferença, corrija rodando de novo o passo 4 (ele atualiza as variáveis existentes) e depois os passos 5 e 6.
7. Print das variáveis (Figma): peça ao usuário um print da janela de variáveis locais do arquivo "Vega" (coleção "Vega", grupo `color`, com as colunas dos modos), ou tire-o se a ferramenta permitir, e anexe-o como a evidência `variaveis-cor.png`. Confira: a imagem mostra a coleção "Vega" com os grupos `color`, `gradient` e `item-palette`.
