### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (RF-04, RF-05, CB-01, CB-05, CT-04, a matriz dos estilos de texto em "Contratos e interfaces" e as decisões 12 e 19)
- `src/theme/tokens.ts` (`fonts`, `fontSizes`, `fontWeights`, `lineHeights` e `light.shadowSm`, `light.shadowMd`, `light.shadowLg`)
- `vostok/work/tasks/SPEC-005/figma/arquivo.json` (retrato da TASK-01: `fileKey`)

### Mudar

- `vostok/work/tasks/SPEC-005/figma/estilos.json` (criar): retrato dos estilos de texto e de efeito do arquivo "Vega", lido pela Verificação e pelas tarefas dos componentes.

Nenhum arquivo de `src/` muda: os estilos são criados no Figma, pelo conector MCP do Figma, a partir de `src/theme/tokens.ts` (RN-01).

### Passos

1. Skills do conector (carregar): chame `get_figma_skill` com `skill://figma/figma-use/SKILL.md` e depois com `skill://figma/figma-generate-library/SKILL.md`, e leia as duas antes do primeiro `use_figma`. Em toda chamada a `use_figma` desta tarefa, passe `skillNames: "figma-use,figma-generate-library"`. Confira: as duas skills foram lidas sem erro.
2. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): guarde `fileKey`. Se o arquivo não existir, **PARE**: a TASK-01 não terminou.
3. Lista dos estilos (gerar, na raiz do projeto): rode o comando abaixo, que lê `src/theme/tokens.ts` e imprime, numa linha, o JSON com `text` (os 40 estilos da matriz de RF-04: cinco grupos vezes os oito tamanhos de `fontSizes`, com a família tirada de `fonts.display` ou `fonts.body`, o peso e a altura de linha) e `effect` (as camadas de `shadow-sm`, `shadow-md` e `shadow-lg` de `light`, com deslocamento, desfoque, espalhamento e cor). Não digite valores à mão. Confira: `text` tem 40 itens, o primeiro é `{"name":"display/xs","family":"Outfit","weight":700,"size":12,"lineHeight":1.1}`, e `effect` tem 3 itens, `shadow-md` e `shadow-lg` com duas camadas cada.

   ```bash
   node --input-type=module -e '
   import { light, fonts, fontSizes, fontWeights, lineHeights } from "./src/theme/tokens.ts";
   const fam = (s) => s.split(",")[0].replace(/[^A-Za-z0-9 ]/g, "").trim();
   const grupos = [
     ["display", fam(fonts.display), fontWeights.bold, lineHeights.tight],
     ["display-semibold", fam(fonts.display), fontWeights.semibold, lineHeights.tight],
     ["display-extrabold", fam(fonts.display), fontWeights.extrabold, lineHeights.tight],
     ["body", fam(fonts.body), 400, lineHeights.relaxed],
     ["body-strong", fam(fonts.body), fontWeights.semibold, lineHeights.relaxed],
   ];
   const text = grupos.flatMap(([g, family, weight, lineHeight]) => Object.entries(fontSizes).map(([k, size]) => ({ name: g + "/" + k, family, weight, size, lineHeight })));
   const hex = (n) => n.toString(16).padStart(2, "0");
   const camadas = (css) => [...css.matchAll(/(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?(?:\s+(-?[\d.]+)(?:px)?)?\s+rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/g)].map((m) => ({ type: "DROP_SHADOW", x: Number(m[1]), y: Number(m[2]), blur: Number(m[3]), spread: Number(m[4] ?? 0), color: "#" + hex(Number(m[5])) + hex(Number(m[6])) + hex(Number(m[7])) + hex(Math.round(Number(m[8]) * 255)), r: Number(m[5]), g: Number(m[6]), b: Number(m[7]), a: Number(m[8]) }));
   const effect = [["shadow-sm", light.shadowSm], ["shadow-md", light.shadowMd], ["shadow-lg", light.shadowLg]].map(([name, css]) => ({ name, effects: camadas(css) }));
   console.log(JSON.stringify({ text, effect }));
   '
   ```

4. Estilos de texto e de efeito (Figma, `use_figma` com o `fileKey` do passo 2): no código abaixo, troque `/* JSON do passo 3 */` pela saída do passo 3, colada sem edição, e rode. O código primeiro procura, entre as fontes disponíveis no Figma, o estilo de cada família e peso (Outfit 600, 700 e 800; Inter 400 e 600), comparando o nome do estilo sem espaços (o Figma chama o 600 do Inter de `Semi Bold`). Se faltar algum, ele devolve `erro` antes de criar qualquer estilo. Depois cria ou atualiza os 40 estilos de texto (altura de linha em porcentagem) e os três estilos de efeito com sombra projetada. Confira o retorno:
   - Com `erro: "fonte ausente"`: **PARE** e avise o usuário, com o template `blocker`, citando a família e o peso que faltaram (CB-05). Nenhum estilo foi criado.
   - Sem erro: `texto` igual a 40 e `sombra` igual a 3.

   ```js
   const DATA = /* JSON do passo 3 */;
   const ESTILO = { 400: "regular", 600: "semibold", 700: "bold", 800: "extrabold" };
   const norm = (s) => s.toLowerCase().replace(/[\s_-]/g, "");
   const fontes = await figma.listAvailableFontsAsync();
   const nomes = new Map();
   for (const t of DATA.text) {
     const chave = t.family + "|" + t.weight;
     if (nomes.has(chave)) continue;
     const f = fontes.find((x) => x.fontName.family === t.family && norm(x.fontName.style) === ESTILO[t.weight]);
     if (!f) return { erro: "fonte ausente", family: t.family, weight: t.weight };
     nomes.set(chave, f.fontName);
   }
   for (const fn of nomes.values()) await figma.loadFontAsync(fn);
   const textos = new Map((await figma.getLocalTextStylesAsync()).map((s) => [s.name, s]));
   for (const t of DATA.text) {
     const s = textos.get(t.name) ?? figma.createTextStyle();
     s.name = t.name;
     s.fontName = nomes.get(t.family + "|" + t.weight);
     s.fontSize = t.size;
     s.lineHeight = { unit: "PERCENT", value: Math.round(t.lineHeight * 100) };
   }
   const efeitos = new Map((await figma.getLocalEffectStylesAsync()).map((s) => [s.name, s]));
   for (const e of DATA.effect) {
     const s = efeitos.get(e.name) ?? figma.createEffectStyle();
     s.name = e.name;
     s.effects = e.effects.map((l) => ({ type: "DROP_SHADOW", color: { r: l.r / 255, g: l.g / 255, b: l.b / 255, a: l.a }, offset: { x: l.x, y: l.y }, radius: l.blur, spread: l.spread, visible: true, blendMode: "NORMAL" }));
   }
   return { texto: DATA.text.length, sombra: DATA.effect.length, fontes: [...nomes.values()] };
   ```

5. Retrato dos estilos (Figma, `use_figma`): rode o código abaixo, sem mudar nada, e grave o JSON devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/estilos.json`. O peso sai do nome do estilo da fonte, e a altura de linha sai como proporção do tamanho (1.1 para 110%). Confira: o arquivo tem 40 itens em `text` e 3 em `effect`.

   ```js
   const PESO = { thin: 100, extralight: 200, light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 };
   const norm = (s) => s.toLowerCase().replace(/[\s_-]/g, "");
   const h = (x) => Math.round(x * 255).toString(16).padStart(2, "0");
   const alturas = (s) => (s.lineHeight.unit === "PERCENT" ? Math.round(s.lineHeight.value) / 100 : s.lineHeight.unit === "PIXELS" ? Math.round((s.lineHeight.value / s.fontSize) * 1000) / 1000 : "auto");
   const text = (await figma.getLocalTextStylesAsync()).map((s) => ({ name: s.name, family: s.fontName.family, style: s.fontName.style, weight: PESO[norm(s.fontName.style)] ?? null, size: s.fontSize, lineHeight: alturas(s) }));
   const effect = (await figma.getLocalEffectStylesAsync()).map((s) => ({ name: s.name, effects: s.effects.map((e) => ({ type: e.type, x: e.offset ? e.offset.x : null, y: e.offset ? e.offset.y : null, blur: e.radius, spread: e.spread ?? 0, color: e.color ? "#" + h(e.color.r) + h(e.color.g) + h(e.color.b) + h(e.color.a) : null })) }));
   return { text, effect };
   ```

6. Verificação (rodar): execute o bloco de "Verificação" a partir da raiz do projeto. Confira: `faltando=0`, `diferentes=0`, `sobrando=0`, `sombras_diferentes=0` e código de saída 0. Com diferença, corrija rodando de novo o passo 4 (ele atualiza os estilos existentes) e depois os passos 5 e 6.
7. Print dos estilos (Figma): peça ao usuário um print do painel de estilos locais do arquivo "Vega" (sem nada selecionado, a barra da direita lista os estilos de texto e de efeito), ou tire-o se a ferramenta permitir, e anexe-o como a evidência `estilos.png`. Confira: a imagem mostra os grupos `display`, `display-semibold`, `display-extrabold`, `body` e `body-strong` e os três estilos de sombra.
