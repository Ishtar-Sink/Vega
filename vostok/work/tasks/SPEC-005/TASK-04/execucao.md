### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (RF-03, RF-22, RNF-02, CT-03, CT-21 e os nomes `radius/*` e `space/*` em "Contratos e interfaces")
- `src/theme/tokens.ts` (`radii`, `spacing` e `space`: fonte dos raios e da escala)
- `src/theme/tokens.css` (linhas 76 a 100: `--radius-*`, `--space` e `--s1` a `--s10`, que a sintaxe de código das variáveis espelha)
- `src/button/button.module.css` (exemplo dos usos `calc(var(--space) * n)` e `calc(var(--space) / n)` que viram múltiplos extras)
- `vostok/work/tasks/SPEC-005/figma/arquivo.json` (retrato da TASK-01: `fileKey` e os modos da coleção "Vega", que a TASK-01 cria)

### Mudar

- `vostok/work/tasks/SPEC-005/figma/variaveis-medida.json` (criar): retrato das variáveis `radius/*` e `space/*` da coleção "Vega", lido pela Verificação e pelas tarefas dos componentes.

Nenhum arquivo de `src/` muda: as variáveis são criadas no Figma, pelo conector MCP do Figma, a partir de `src/theme/tokens.ts` e dos `*.module.css` (RN-01).

### Passos

1. Skills do conector (carregar): chame `get_figma_skill` com `skill://figma/figma-use/SKILL.md` e depois com `skill://figma/figma-generate-library/SKILL.md`, e leia as duas antes do primeiro `use_figma`. Em toda chamada a `use_figma` desta tarefa, passe `skillNames: "figma-use,figma-generate-library"`. Confira: as duas skills foram lidas sem erro.
2. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): guarde `fileKey` e os nomes de `modes`. Se o arquivo não existir, **PARE**: a TASK-01 não terminou.
3. Lista das medidas (gerar, na raiz do projeto): rode o comando abaixo, que lê `radii` e `spacing` de `src/theme/tokens.ts` e todos os múltiplos de `var(--space)` dos `*.module.css` de `src/` com o critério de RF-22 (`* n` vale `n`, `/ d` vale `1/d` e o uso puro vale 1, inclusive dentro de `min()`, `max()` e de somas com `%` ou `vw`), e imprime, numa linha, a lista JSON das variáveis: `radius/<chave>`, `space/<passo>` da escala e `space/<múltiplo>` para cada múltiplo fora da escala, inclusive frações e negativos, com o ponto da fração trocado por `_` (o Figma não aceita ponto no nome), o valor em px e a sintaxe CSS. Não digite valores à mão. Confira: hoje a lista tem 43 itens (5 raios, 8 passos e 30 múltiplos extras), começa com `{"name":"radius/sm","value":8`, tem `{"name":"space/0_25","value":1` e `{"name":"space/-1","value":-4`, e nenhum nome tem ponto.

   ```bash
   node --input-type=module -e '
   import { readFileSync, readdirSync } from "node:fs";
   import { join } from "node:path";
   import { radii, spacing } from "./src/theme/tokens.ts";
   const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith(".module.css") ? [join(d, e.name)] : []));
   const mult = new Set();
   for (const f of walk("src")) for (const m of readFileSync(f, "utf8").matchAll(/var\(--space\)(?:\s*([*\/])\s*(-?[\d.]+))?/g)) mult.add(m[1] === undefined ? 1 : m[1] === "*" ? Number(m[2]) : 1 / Number(m[2]));
   const px = (n) => Math.round(n * spacing.unit * 1000) / 1000;
   const out = [];
   for (const [k, v] of Object.entries(radii)) out.push({ name: "radius/" + k, value: v, css: "var(--radius-" + k + ")" });
   for (const s of spacing.steps) out.push({ name: "space/" + s, value: px(s), css: "var(--s" + s + ")" });
   for (const m of [...mult].filter((m) => !spacing.steps.includes(m)).sort((x, y) => x - y)) out.push({ name: "space/" + String(m).replace(".", "_"), value: px(m), css: "calc(var(--space) * " + m + ")" });
   console.log(JSON.stringify(out));
   '
   ```

4. Variáveis de medida (Figma, `use_figma` com o `fileKey` do passo 2): no código abaixo, troque `/* lista do passo 3 */` pela saída do passo 3, colada sem edição, e rode. O código encontra a coleção "Vega", criada pela TASK-01, só pelo nome; nunca cria coleção nem modo. Com zero ou mais de uma coleção "Vega", ele não grava nada e devolve `colecoes_vega`. Ele cria ou atualiza cada variável numérica com o mesmo valor em todos os modos existentes da coleção (o raio e o espaço não mudam com o tema) e liga a sintaxe WEB. Confira o retorno:
   - `colecoes_vega` igual a 1. Se for diferente, **PARE** e avise o usuário, com o template `blocker`: a coleção "Vega" da TASK-01 falta ou está duplicada.
   - `modos` igual aos nomes de `modes` de `arquivo.json`.
   - `total` igual ao número de itens do passo 3.

   ```js
   const DATA = /* lista do passo 3 */;
   const achadas = (await figma.variables.getLocalVariableCollectionsAsync()).filter((c) => c.name === "Vega");
   if (achadas.length !== 1) return { colecoes_vega: achadas.length };
   const col = achadas[0];
   const existentes = new Map();
   for (const id of col.variableIds) {
     const v = await figma.variables.getVariableByIdAsync(id);
     existentes.set(v.name, v);
   }
   for (const d of DATA) {
     const v = existentes.get(d.name) ?? figma.variables.createVariable(d.name, col, "FLOAT");
     for (const m of col.modes) v.setValueForMode(m.modeId, d.value);
     v.setVariableCodeSyntax("WEB", d.css);
   }
   return { colecoes_vega: achadas.length, modos: col.modes.map((m) => m.name), total: DATA.length };
   ```

5. Retrato das medidas (Figma, `use_figma`): rode o código abaixo, sem mudar nada, e grave o JSON devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/variaveis-medida.json`. Os números saem arredondados em quatro casas, porque o Figma guarda o valor com precisão simples (1,4 vira 1,39999…). Confira: o arquivo tem `collection: "Vega"`, `modes` e o mesmo número de itens do passo 3 em `variables`.

   ```js
   const PREFIXOS = ["radius/", "space/"];
   const col = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === "Vega");
   const variables = [];
   for (const id of col.variableIds) {
     const v = await figma.variables.getVariableByIdAsync(id);
     if (!PREFIXOS.some((p) => v.name.startsWith(p))) continue;
     const valuesByMode = {};
     for (const m of col.modes) {
       const val = v.valuesByMode[m.modeId];
       valuesByMode[m.name] = val && val.type === "VARIABLE_ALIAS" ? "alias:" + val.id : Math.round(val * 10000) / 10000;
     }
     variables.push({ name: v.name, type: v.resolvedType, valuesByMode });
   }
   return { collection: col.name, modes: col.modes.map((m) => ({ modeId: m.modeId, name: m.name })), variables };
   ```

6. Verificação (rodar): execute o bloco de "Verificação" a partir da raiz do projeto. Confira: `faltando=0`, `diferentes=0`, `sobrando=0` e código de saída 0. Com diferença, corrija rodando de novo o passo 4 (ele atualiza as variáveis existentes) e depois os passos 5 e 6.
7. Print das variáveis (Figma): peça ao usuário um print da janela de variáveis locais do arquivo "Vega" (coleção "Vega", grupos `radius` e `space`), ou tire-o se a ferramenta permitir, e anexe-o como a evidência `variaveis-medida.png`. Confira: a imagem mostra os grupos `radius` e `space` com os valores em px.
