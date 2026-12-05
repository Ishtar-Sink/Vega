### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-01, RF-02, RF-22, CT-20, RN-06, decisões 5 e 27)
- `vostok/work/tasks/SPEC-007/TASK-04/tecnico.md`
- `src/theme/tokens.ts` (`light`, `dark` e `CHART_TOKENS`, criados pela TASK-01: fonte de todos os valores)
- `docs/figma.md` (link do arquivo, com o `fileKey` `Arzmo5h6QLuT1Yn2aokL5X`, e a seção "## Tema escuro", no fim)
- `vostok/work/.archive/SPEC-005/tasks/TASK-03/execucao.md` (modelo: lista gerada de `tokens.ts`, criação das variáveis na coleção "Vega" e leitura de volta)

### Mudar

- `vostok/work/tasks/SPEC-007/figma/variaveis-chart.json` (criar): retrato das variáveis `chart/1` a `chart/8` lidas de volta do Figma, conferido pela Verificação (CT-20).
- `docs/figma.md` (alterar): a seção "## Tema escuro" explica que o arquivo tem só o modo claro e registra, numa tabela, os valores claros e os oito valores escuros provisórios da paleta de gráficos (RF-22).

As variáveis são criadas no arquivo "Vega" do Figma, pelo conector MCP do Figma, a partir de `src/theme/tokens.ts`; nenhum arquivo de `src/` muda.

### Passos

1. Skills do conector (carregar): chame `get_figma_skill` com `skill://figma/figma-use/SKILL.md` e depois com `skill://figma/figma-generate-library/SKILL.md`, e leia as duas antes do primeiro `use_figma`. Em toda chamada a `use_figma` desta tarefa, passe `fileKey: "Arzmo5h6QLuT1Yn2aokL5X"` e `skillNames: "figma-use,figma-generate-library"`. Confira: as duas skills foram lidas sem erro.
2. Lista das variáveis (gerar, na raiz do projeto): rode o comando abaixo, que lê `src/theme/tokens.ts` e imprime, numa linha, a lista JSON das oito variáveis. Não digite valores à mão. Confira: a lista tem 8 itens e começa com `[{"name":"chart/1","light":"#6d4ce2","css":"var(--chart-1)"}`. Se o comando falhar com `CHART_TOKENS` indefinido, **PARE**: a TASK-01 não terminou.

   ```bash
   node --input-type=module -e '
   import { light, CHART_TOKENS } from "./src/theme/tokens.ts";
   console.log(JSON.stringify(CHART_TOKENS.map((t, i) => ({ name: "chart/" + (i + 1), light: light[t].toLowerCase(), css: "var(--chart-" + (i + 1) + ")" }))));
   '
   ```

3. Variáveis de gráfico (Figma, `use_figma`): no código abaixo, troque `/* lista do passo 2 */` pela saída do passo 2, colada sem edição, e rode. O código acha a coleção "Vega" só pelo nome, nunca cria coleção nem modo, cria ou atualiza cada `chart/N` como `COLOR` no modo "light", liga a sintaxe WEB `var(--chart-N)` e restringe o escopo a preenchimento de forma e de quadro e a traço (sem texto, RNF-08). Confira o retorno:
   - `colecoes_vega` igual a 1. Se for diferente, **PARE** e avise o usuário com o template `blocker`: a coleção "Vega" falta ou está duplicada.
   - `modos` igual a `["light"]`. Se for diferente, **PARE** e avise o usuário com o template `blocker`: a coleção não tem o único modo "light" que a spec supõe (decisão 27).
   - `total` igual a 8.

   ```js
   const DATA = /* lista do passo 2 */;
   const SCOPES = ["FRAME_FILL", "SHAPE_FILL", "STROKE_COLOR"];
   const rgb = (h) => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
   const achadas = (await figma.variables.getLocalVariableCollectionsAsync()).filter((c) => c.name === "Vega");
   if (achadas.length !== 1) return { colecoes_vega: achadas.length };
   const col = achadas[0];
   const modos = col.modes.map((m) => m.name);
   if (modos.length !== 1 || modos[0] !== "light") return { colecoes_vega: 1, modos };
   const light = col.modes[0];
   const existentes = new Map();
   for (const id of col.variableIds) {
     const v = await figma.variables.getVariableByIdAsync(id);
     existentes.set(v.name, v);
   }
   for (const d of DATA) {
     const v = existentes.get(d.name) ?? figma.variables.createVariable(d.name, col, "COLOR");
     v.setValueForMode(light.modeId, rgb(d.light));
     v.setVariableCodeSyntax("WEB", d.css);
     v.scopes = SCOPES;
   }
   return { colecoes_vega: 1, modos, total: DATA.length };
   ```

4. `vostok/work/tasks/SPEC-007/figma/variaveis-chart.json` (criar): rode com `use_figma` o código abaixo, sem mudar nada além do que a skill `figma-use` exigir para devolver o valor, e grave o JSON devolvido, sem edição, nesse caminho (crie a pasta `vostok/work/tasks/SPEC-007/figma/` se não existir). O código lê toda variável da coleção cujo nome contém `chart`, para que um nome errado (como `color/chart-1`) apareça como sobrando. Confira: `node -e 'const r = require("./vostok/work/tasks/SPEC-007/figma/variaveis-chart.json"); console.log(r.collection, r.modes.length, r.variables.length)'` imprime `Vega 1 8`.

   ```js
   const h = (x) => Math.round(x * 255).toString(16).padStart(2, "0");
   const hex = (c) => "#" + h(c.r) + h(c.g) + h(c.b) + (c.a !== undefined && c.a < 1 ? h(c.a) : "");
   const col = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === "Vega");
   const variables = [];
   for (const id of col.variableIds) {
     const v = await figma.variables.getVariableByIdAsync(id);
     if (!v.name.includes("chart")) continue;
     const valuesByMode = {};
     for (const m of col.modes) {
       const val = v.valuesByMode[m.modeId];
       valuesByMode[m.name] = val && val.type === "VARIABLE_ALIAS" ? "alias:" + val.id : v.resolvedType === "COLOR" ? hex(val) : val;
     }
     variables.push({ name: v.name, type: v.resolvedType, valuesByMode, scopes: [...v.scopes].sort(), web: v.codeSyntax.WEB ?? null });
   }
   variables.sort((a, b) => a.name.localeCompare(b.name));
   return { collection: col.name, modes: col.modes.map((m) => ({ modeId: m.modeId, name: m.name })), variables };
   ```

5. Tabela da paleta (gerar, na raiz do projeto): rode o comando abaixo, que imprime as dez linhas da tabela (cabeçalho, separador e uma linha por variável) a partir de `src/theme/tokens.ts`. Confira: a primeira linha de dados é ``| `chart/1` | `#6D4CE2` | `#9887EF` |``.

   ```bash
   node --input-type=module -e '
   import { light, dark, CHART_TOKENS } from "./src/theme/tokens.ts";
   console.log("| Variável | Claro | Escuro (provisório) |");
   console.log("|---|---|---|");
   CHART_TOKENS.forEach((t, i) => console.log("| `chart/" + (i + 1) + "` | `" + light[t] + "` | `" + dark[t] + "` |"));
   '
   ```

6. `docs/figma.md` (alterar): troque o parágrafo abaixo de "## Tema escuro" (o que começa com "Recusado: o plano Free não aceitou um segundo modo") por este texto, seguido de uma linha em branco e das dez linhas do passo 5, coladas sem edição. A seção continua sendo a última do arquivo.

   ```markdown
   O plano Free aceita um único modo de variáveis, e o arquivo tem só o tema claro: a coleção "Vega" não tem o modo escuro. Os valores escuros das variáveis `color/*` ficam no código, no objeto `dark` de `src/theme/tokens.ts`.

   As variáveis da paleta de gráficos, `chart/1` a `chart/8`, têm no arquivo só o valor claro. Os valores escuros delas ficam registrados aqui. Eles são provisórios e serão revistos quando o tema escuro for refeito.
   ```

   Confira: `sed -n '/^## Tema escuro/,$p' docs/figma.md | grep -c '^| `chart/'` imprime `8`.
7. Verificação (rodar): execute o bloco de "Verificação" a partir da raiz do projeto. Confira: as contagens todas em `0`, `doc_provisorio=sim` e código de saída 0. Com diferença nas variáveis, rode de novo os passos 3 e 4 (o passo 3 atualiza as variáveis existentes); com diferença no documento, refaça os passos 5 e 6.
8. Print das variáveis (Figma): peça ao usuário um print da janela de variáveis locais do arquivo "Vega" (coleção "Vega", grupo `chart`, coluna do modo "light"), ou tire-o se a ferramenta permitir, e anexe-o como a evidência `variaveis-chart.png`. Confira: a imagem mostra as variáveis `1` a `8` do grupo `chart` com as amostras de cor.
