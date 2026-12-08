# TASK-01: Botão de perigo e com ícone

Parte do Figma tirada da tarefa por decisão do usuário (conector no limite); executada em lote pela TASK-14.

## Ler

- `docs/figma.md` (linha `| Button | 1 | 15:133 | em dia |`) e `docs/figma-retrato.json` (entrada `Button`)
- `vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md` (passos 11 a 17: montagem no Figma, leitura de volta com `assinatura`, mapa e retrato, que esta tarefa segue)

## Mudar

- `docs/figma-retrato.json` (alterar): entrada `Button` com 60 variantes, a assinatura nova e `gerado_em` do dia, e a assinatura nova de cada componente que contém uma instância de `Button` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/button.json` (criar): leitura de volta do conjunto `Button` no Figma, com eixos, propriedades, `unbound` e assinatura, lida pela Verificação (RF-21).
- `vostok/work/tasks/SPEC-009/figma/button-contidos.json` (criar): nome, nó, variantes e assinatura de cada componente que contém uma instância de `Button`, lidos de volta do Figma e conferidos pela Verificação (RF-21).

## Passos

Passo 2 (trecho a mexer no código): a Verificação do Figma lê a união `ButtonVariant`; ela precisa ficar escrita numa linha, como em `export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'muted' | 'success' | 'danger';` (a tarefa mantém a forma de uma linha).

5. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga-as. O conector tem limite de chamadas no plano do usuário: faça cada passo de Figma desta tarefa numa única chamada `use_figma`, sem leituras extras. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1` ("Fundamentos e componentes"), aberta com `await figma.setCurrentPageAsync(...)` (o `loadAllPagesAsync` não funciona, KNW-002). O conjunto `Button` é o nó `15:133`, na seção "Lote 1 · Ações e campos", com os eixos `variant` (primary, secondary, ghost, muted, success), `size` (md, lg) e `state` (default, hover, focus, disabled, loading), 50 variantes, e a propriedade de texto `label`. Cada variante é um auto-layout horizontal com o texto `label`; as de `state=loading` têm antes dele o frame `spinner` com um vetor. Se a chamada do limite falhar, **pare** e avise que o limite do conector do Figma foi atingido.

6. Figma, conjunto `Button` (alterar), num único script:
   - Variáveis: ache em `getLocalVariablesAsync("COLOR")` `color/danger`, `color/danger-soft` e `color/surface`; ache o componente `size=16` do conjunto `SearchIcon` (nó `13:730`).
   - Variante `danger`: para cada uma das 10 variantes `variant=secondary, size=<s>, state=<e>`, faça `clone()`, anexe ao conjunto e dê o nome `variant=danger, size=<s>, state=<e>`. Em cada clone: traço ligado a `color/danger`; preenchimento do texto `label` e do traço do vetor do `spinner` (quando houver) ligados a `color/danger`; preenchimento do clone ligado a `color/danger-soft` em `state=hover` e a `color/surface` em `default`, `focus` e `loading`. Os clones `state=disabled` ficam como o secundário desabilitado (o código usa `.root:disabled`). Posição: cada clone fica na mesma coluna (`x`) da variante secundária de origem, e as linhas novas ficam abaixo da última linha atual, com o mesmo passo vertical entre as linhas `size=md` e `size=lg` de `success` (`dy` = `y` da `variant=success, size=lg, state=default` menos o da `variant=success, size=md, state=default`): `y` = maior `y` atual + `dy` para `md` e + `2 * dy` para `lg`.
   - Ícone: `const icone = set.addComponentProperty("icon", "BOOLEAN", false)` e `const troca = set.addComponentProperty("iconSwap", "INSTANCE_SWAP", <id do size=16 do SearchIcon>)`. Em cada uma das 60 variantes, salvo as de `state=loading`, crie `createInstance()` do `size=16` do `SearchIcon`, dê o nome `icon`, insira na posição 0 (antes de `label`) com `insertChild(0, ...)`, ligue o traço do vetor dele à mesma variável de cor do preenchimento do `label` da variante (o `currentColor` do código) e grave `componentPropertyReferences = { visible: icone, mainComponent: troca }`.
   - Tamanho: depois de anexar os clones, ajuste o conjunto com `resizeWithoutConstraints(<largura atual>, <maior y + altura das variantes> + 40)` e zere o raio do conjunto (`cornerRadius = 0`, KNW-002). Se o conjunto cresceu `d` px, desça `d` px todo nó da seção "Lote 1 · Ações e campos" cujo `y` está abaixo da base antiga do conjunto, e aumente a seção em `d` px com `resizeWithoutConstraints`.
   - Descrição do conjunto: `@ishtar-sink/vega · Button` e, na linha seguinte, `src/button/`.
   - Devolva os ids mudados, o número de variantes e o de nós da seção movidos.
   Depois, tire `get_screenshot` do nó `15:133` e compare com o print `botao-perigo-icone-360.png` (cor do perigo, ícone antes do rótulo); corrija a diferença. Confira: o script devolve `variantes: 60`.

7. `vostok/work/tasks/SPEC-009/figma/button.json` (criar): rode com `use_figma` o script abaixo e grave o objeto devolvido, sem edição, nesse caminho (crie a pasta `vostok/work/tasks/SPEC-009/figma/` se não existir). O script é o mesmo das TASK-02 e TASK-03, que trocam só a primeira linha. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/button.json"); console.log(c.name, c.variants.length, c.unbound, JSON.stringify(c.props))'` imprime `Button 60 0` e as propriedades `label`, `icon`, `iconSwap`, `variant`, `size` e `state`.

   ```js
   const NOME = "Button";
   function fnv(s) {
     let h = 0x811c9dc5;
     for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
     return h.toString(16).padStart(8, "0");
   }
   const pinta = (p) => p === figma.mixed ? "mixed" : JSON.stringify(p);
   function linha(n, nivel) {
     const partes = [nivel, n.type, n.name, Math.round(n.width), Math.round(n.height)];
     if ("fills" in n) partes.push(pinta(n.fills));
     if ("strokes" in n) partes.push(pinta(n.strokes));
     if ("cornerRadius" in n) partes.push(String(n.cornerRadius === figma.mixed ? "mixed" : n.cornerRadius));
     if ("layoutMode" in n) partes.push(n.layoutMode, n.paddingLeft, n.paddingRight, n.paddingTop, n.paddingBottom, n.itemSpacing);
     if (n.boundVariables) partes.push(JSON.stringify(n.boundVariables));
     if (n.type === "TEXT") partes.push(n.characters, String(n.textStyleId === figma.mixed ? "mixed" : n.textStyleId));
     if ("effectStyleId" in n) partes.push(n.effectStyleId);
     if ("description" in n) partes.push(n.description);
     if (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && !(n.parent && n.parent.type === "COMPONENT_SET")))
       partes.push(JSON.stringify(n.componentPropertyDefinitions));
     return partes.join("|");
   }
   function assinatura(raiz) {
     const linhas = [];
     (function andar(n, nivel) {
       linhas.push(linha(n, nivel));
       if ("children" in n) for (const f of n.children) andar(f, nivel + 1);
     })(raiz, 0);
     return fnv(linhas.join("\n"));
   }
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
   const pagina = figma.root.children.find((p) => p.id === "0:1");
   await figma.setCurrentPageAsync(pagina);
   const c = pagina.findOne((n) => n.name === NOME && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
   if (!c) return null;
   const set = c.type === "COMPONENT_SET";
   const defs = c.componentPropertyDefinitions;
   const eixos = Object.fromEntries(Object.entries(defs).filter(([, d]) => d.type === "VARIANT").map(([k, d]) => [k, d.variantOptions]));
   const props = Object.fromEntries(Object.entries(defs).map(([k, d]) => [k.split("#")[0], d.type]));
   return { name: c.name, id: c.id, type: c.type, description: c.description, variantAxes: eixos, props, variants: set ? c.children.map((v) => v.name) : [], unbound: set ? c.children.reduce((s, v) => s + conta(v), 0) : conta(c), assinatura: assinatura(c) };
   ```

8. `docs/figma-retrato.json` (alterar): atualize a entrada existente no lugar, sem mudar a ordem da lista, com `node --input-type=module -e 'import fs from "node:fs"; const f = "docs/figma-retrato.json"; const r = JSON.parse(fs.readFileSync(f, "utf8")); const c = JSON.parse(fs.readFileSync("vostok/work/tasks/SPEC-009/figma/button.json", "utf8")); const e = r.componentes.find((x) => x.nome === c.name); Object.assign(e, { no: c.id, variantes: c.variants.length || 1, assinatura: c.assinatura }); r.gerado_em = process.argv[1]; fs.writeFileSync(f, JSON.stringify(r, null, 2) + "\n");' "$(date +%F)"`. A linha do `Button` em `docs/figma.md` (`| Button | 1 | 15:133 | em dia |`) continua certa, porque o nó do conjunto não muda: não a altere. Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "Button").variantes)'` imprime `60`.

9. `vostok/work/tasks/SPEC-009/figma/button-contidos.json` (criar) e `docs/figma-retrato.json` (alterar): a assinatura percorre também os filhos das instâncias, então todo componente que contém uma instância de `Button`, direta ou dentro de outra instância (como `PageHeader`, `Dialog`, `ConfirmDialog`, `FormActions` e `Toolbar`), muda de assinatura.
   - Rode com `use_figma` o script do passo 7, mantendo a primeira linha `const NOME = "Button";` e trocando as linhas a partir de `const pagina = ...` (até o `return` final) pelas abaixo, e grave a lista devolvida, sem edição, em `vostok/work/tasks/SPEC-009/figma/button-contidos.json`:
     ```js
     const pagina = figma.root.children.find((p) => p.id === "0:1");
     await figma.setCurrentPageAsync(pagina);
     const alvo = pagina.findOne((n) => n.name === NOME && n.type === "COMPONENT_SET");
     const raizes = pagina.findAll((n) => n.id !== alvo.id && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
     const lista = [];
     for (const r of raizes) {
       for (const i of r.findAll((n) => n.type === "INSTANCE")) {
         const m = await i.getMainComponentAsync();
         if (m && (m.id === alvo.id || (m.parent && m.parent.id === alvo.id))) { lista.push({ name: r.name, id: r.id, variants: r.type === "COMPONENT_SET" ? r.children.map((v) => v.name) : [], assinatura: assinatura(r) }); break; }
       }
     }
     return lista.sort((a, b) => a.name.localeCompare(b.name));
     ```
   - Regrave as entradas com o comando do passo 12 da TASK-05 (`vostok/work/tasks/SPEC-009/TASK-05/execucao.md`), aplicado a cada item da lista, só para os nomes que já estão no retrato: `node --input-type=module -e 'import fs from "node:fs"; const f = "docs/figma-retrato.json"; const r = JSON.parse(fs.readFileSync(f, "utf8")); for (const c of JSON.parse(fs.readFileSync(process.argv[1], "utf8"))) { const j = r.componentes.findIndex((x) => x.nome === c.name); if (j >= 0) r.componentes[j] = { nome: c.name, no: c.id, variantes: c.variants.length || 1, assinatura: c.assinatura }; } r.gerado_em = process.argv[2]; fs.writeFileSync(f, JSON.stringify(r, null, 2) + "\n");' vostok/work/tasks/SPEC-009/figma/button-contidos.json "$(date +%F)"`.
   Confira: `node -e 'console.log(require("./vostok/work/tasks/SPEC-009/figma/button-contidos.json").map((c) => c.name).join(" "))'` lista `PageHeader` entre os nomes, e `pnpm exec prettier --check docs/figma-retrato.json` passa.

10. Verificação (rodar): rode o bloco inteiro. Com `faltando`, `variantes_diferentes`, `propriedades_diferentes`, `descricao_errada`, `sem_variavel` maior que 0, `mapa_faltando`, `retrato_faltando` ou `contidos_desatualizados`, corrija no Figma ou no retrato e repita os passos 7 a 9. Confira: código 0.

11. Evidência manual (gerar): tire `get_screenshot` do nó `15:133` e anexe a imagem como `botao-figma.png`. Confira: a imagem mostra as linhas novas `variant=danger` com texto e borda no tom de perigo.

## Verificação

A função e a chamada abaixo saíram do bloco de Verificação da tarefa; o `docs/figma-retrato.json` também saiu do comando de prettier (`pnpm exec prettier --check src/button docs/figma-retrato.json`) e do Baseline permanece como estava.

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const ler = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "");
const uniao = (arquivo, re) => { const m = re.exec(ler(arquivo)); return m ? m[1].split("|").map((s) => s.trim().replace(/^\x27|\x27$/g, "")).filter(Boolean) : []; };
const ALVOS = [{
  nome: "Button", pasta: "button", lote: "1", arquivo: "vostok/work/tasks/SPEC-009/figma/button.json",
  eixos: { variant: uniao("src/button/button.tsx", /type ButtonVariant =([^;]+);/), size: uniao("src/button/button.tsx", /size\?:([^;]+);/), state: ["default", "hover", "focus", "disabled", "loading"] },
  props: { label: "TEXT", icon: "BOOLEAN", iconSwap: "INSTANCE_SWAP" },
}];
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const n = { faltando: 0, variantes_diferentes: 0, propriedades_diferentes: 0, descricao_errada: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0, contidos_desatualizados: 0 };
const mapa = ler("docs/figma.md").split("\n");
const retrato = JSON.parse(ler("docs/figma-retrato.json")).componentes;
for (const a of ALVOS) {
  const c = ler(a.arquivo) ? JSON.parse(ler(a.arquivo)) : null;
  if (!c || c.name !== a.nome || c.type !== "COMPONENT_SET") { n.faltando++; console.log("faltando " + a.nome); continue; }
  const nomes = Object.keys(a.eixos);
  const combos = nomes.reduce((acc, e) => acc.flatMap((p) => a.eixos[e].map((v) => ({ ...p, [e]: v }))), [{}]);
  const chave = (o) => nomes.map((e) => e + "=" + o[e]).join(", ");
  const esperadas = combos.map(chave);
  const reais = c.variants.map((v) => chave(Object.fromEntries(v.split(",").map((p) => p.trim().split("=")))));
  const eixosOk = igual(Object.keys(c.variantAxes ?? {}), nomes) && nomes.every((e) => a.eixos[e].length > 0 && igual(c.variantAxes[e], a.eixos[e]));
  if (!eixosOk || !igual(esperadas, reais)) { n.variantes_diferentes++; console.log("variantes_diferentes " + a.nome + ": no código " + esperadas.length + ", no Figma " + reais.length); }
  console.log(a.nome + " variantes=" + reais.length);
  const props = Object.entries(c.props ?? {}).filter(([, t]) => t !== "VARIANT").map(([k, t]) => k + ":" + t);
  if (!igual(props, Object.entries(a.props).map(([k, t]) => k + ":" + t))) { n.propriedades_diferentes++; console.log("propriedades_diferentes " + a.nome + ": " + props.join(" ")); }
  if ((c.description ?? "").trim() !== "@ishtar-sink/vega · " + a.nome + "\nsrc/" + a.pasta + "/") { n.descricao_errada++; console.log("descricao_errada " + a.nome); }
  n.sem_variavel += c.unbound ?? 1;
  const linha = mapa.find((l) => l.startsWith("| " + a.nome + " |"));
  const cel = linha ? linha.split("|").slice(1, -1).map((x) => x.trim()) : [];
  if (cel[1] !== a.lote || cel[2] !== c.id || cel[3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando " + a.nome); }
  const r = retrato.find((x) => x.nome === a.nome);
  if (!r || r.no !== c.id || r.variantes !== reais.length || r.assinatura !== c.assinatura) { n.retrato_faltando++; console.log("retrato_faltando " + a.nome); }
}
const CONTIDOS = "vostok/work/tasks/SPEC-009/figma/button-contidos.json";
const contidos = ler(CONTIDOS) ? JSON.parse(ler(CONTIDOS)) : null;
if (!contidos) { n.faltando++; console.log("faltando button-contidos.json"); }
else {
  console.log("contidos=" + contidos.length);
  for (const c of contidos) { const r = retrato.find((x) => x.nome === c.name); if (r && (r.no !== c.id || r.assinatura !== c.assinatura)) { n.contidos_desatualizados++; console.log("contidos_desatualizados " + c.name); } }
}
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: figma-botao.txt
verificar_figma
```

Resultado esperado (parte do Figma): a checagem do Figma imprime `Button variantes=60`, `faltando=0`, `variantes_diferentes=0`, `propriedades_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0`, `retrato_faltando=0` e `contidos_desatualizados=0`, depois de `contidos=` com o número de componentes que contêm um `Button`.

## Evidências

- `figma-botao.txt` (automática, da verificação)
  - Título: Button no Figma com perigo e ícone, no mapa e retrato
  - Mostra: o conjunto Button do Figma tem as 60 variantes do código, as propriedades de ícone ligado e ícone trocável, tudo ligado a variáveis, e está em dia no mapa e no retrato.
  - Cobre: RF-01, RF-02, RF-21
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `Button variantes=60`, `faltando=0`, `variantes_diferentes=0`, `propriedades_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0`, `retrato_faltando=0` e `contidos_desatualizados=0`.
  - Falha: se aparecer `variantes_diferentes=1`, o Figma não tem a variante `danger` do código; se aparecer `propriedades_diferentes=1`, faltam as propriedades do ícone; se aparecer `retrato_faltando=1`, o retrato não foi atualizado; se aparecer `contidos_desatualizados=1`, um componente que contém o botão ficou com a assinatura antiga no retrato.
  - Como: compara a leitura de volta do Figma com a união `ButtonVariant` e o `size` do código, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`, inclusive as assinaturas dos componentes que contêm um `Button`.
- `botao-figma.png` (manual): print do conjunto `Button` (nó `15:133`) na página "Fundamentos e componentes" do arquivo "Vega", tirado com `get_screenshot` e anexado pelo agente.
  - Título: Button no Figma com as linhas de perigo
  - Mostra: o conjunto do botão no Figma com as linhas novas da variante de perigo, nos dois tamanhos e cinco estados, ao lado das variantes que já existiam.
  - Cobre: RF-01, RF-21
  - Onde olhar: as duas últimas linhas do conjunto, comparadas com o print `botao-perigo-icone-360.png`.
  - Trecho: as variantes `variant=danger` com texto e borda no tom de perigo.
  - Falha: as linhas de perigo ausentes, em cinza ou roxo, ou sobrepostas a outro componente da seção.

## Concluída quando

- [ ] O `Button` no arquivo "Vega" do Figma tem a variante de perigo, as propriedades de ícone, tudo ligado a variáveis e a descrição com o pacote e a pasta, e o retrato está atualizado (RF-21).

  > Como comprovar: em `figma-botao.txt`, ver `Button variantes=60`, `variantes_diferentes=0`, `propriedades_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `botao-figma.png` e conferir as linhas de perigo.
