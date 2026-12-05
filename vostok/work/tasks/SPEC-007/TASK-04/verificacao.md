### Baseline

- `grep '^## ' docs/figma.md`
- `sed -n '/^## Componentes/,/^## Do Figma/p' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): a tabela da paleta escura acrescenta 10 linhas (cabeçalho, separador e as oito variáveis) na seção "## Tema escuro".

### Verificação

O script lê de `src/theme/tokens.ts` os valores claros e escuros das oito cores de gráfico, lê o retrato `variaveis-chart.json` gravado do Figma e a seção "## Tema escuro" de `docs/figma.md`, e confere: a coleção "Vega" com o único modo "light"; cada `chart/N` do tipo cor, com o valor claro de `light`, a sintaxe WEB `var(--chart-N)` e o escopo de preenchimento e traço; nenhuma outra variável com `chart` no nome; e, no documento, uma linha por variável com o valor claro e o escuro de `dark`, mais o aviso de provisória. Sai com código 1 em qualquer diferença.

```bash
verificar_1() {
node --input-type=module -e '
import { readFileSync } from "node:fs";
import { light, dark, CHART_TOKENS } from "./src/theme/tokens.ts";
const r = JSON.parse(readFileSync("vostok/work/tasks/SPEC-007/figma/variaveis-chart.json", "utf8"));
const md = readFileSync("docs/figma.md", "utf8");
const secao = md.slice(md.indexOf("## Tema escuro"));
const low = (x) => String(x).toLowerCase();
const ESCOPO = "FRAME_FILL,SHAPE_FILL,STROKE_COLOR";
const modos = r.modes.map((m) => m.name);
const lidas = new Map(r.variables.map((v) => [v.name, v]));
const doc = new Map([...secao.matchAll(/^\| `(chart\/\d)` \| `(#[0-9A-Fa-f]{6})` \| `(#[0-9A-Fa-f]{6})` \|$/gm)].map((m) => [m[1], [m[2], m[3]]]));
const esperadas = new Set();
const n = { faltando: 0, diferentes: 0, sintaxe_errada: 0, escopo_errado: 0, doc_faltando: 0, doc_diferentes: 0 };
CHART_TOKENS.forEach((t, i) => {
  const nome = "chart/" + (i + 1);
  esperadas.add(nome);
  const v = lidas.get(nome);
  if (!v) { n.faltando++; console.log("faltando: " + nome); }
  else {
    if (v.type !== "COLOR" || low(v.valuesByMode.light) !== low(light[t])) { n.diferentes++; console.log("diferente: " + nome + " " + v.valuesByMode.light + " esperado " + low(light[t])); }
    if (v.web !== "var(--chart-" + (i + 1) + ")") { n.sintaxe_errada++; console.log("sintaxe errada: " + nome + " " + v.web); }
    if ([...v.scopes].sort().join(",") !== ESCOPO) { n.escopo_errado++; console.log("escopo errado: " + nome + " " + v.scopes.join(",")); }
  }
  const d = doc.get(nome);
  if (!d) { n.doc_faltando++; console.log("doc faltando: " + nome); }
  else if (low(d[0]) !== low(light[t]) || low(d[1]) !== low(dark[t])) { n.doc_diferentes++; console.log("doc diferente: " + nome + " " + d.join(" ") + " esperado " + light[t] + " " + dark[t]); }
});
const sobrando = [...lidas.keys()].filter((k) => !esperadas.has(k));
for (const k of sobrando) console.log("sobrando: " + k);
const provisorio = /provisóri/.test(secao) && secao.includes("Escuro (provisório)");
console.log("colecao=" + r.collection);
console.log("modos=" + modos.join(","));
console.log("total=" + esperadas.size);
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
console.log("sobrando=" + sobrando.length);
console.log("doc_provisorio=" + (provisorio ? "sim" : "nao"));
const ok = r.collection === "Vega" && modos.join(",") === "light" && sobrando.length === 0 && provisorio && Object.values(n).every((x) => x === 0);
process.exit(ok ? 0 : 1);
'
}
# evidência: variaveis-chart.txt
verificar_1
```

Resultado esperado: `colecao=Vega`, `modos=light`, `total=8`, `faltando=0`, `diferentes=0`, `sintaxe_errada=0`, `escopo_errado=0`, `doc_faltando=0`, `doc_diferentes=0`, `sobrando=0`, `doc_provisorio=sim` e código de saída 0.

### Evidências

- `variaveis-chart.txt` (automática, da verificação)
  - Título: Cores de gráfico do Figma iguais às do código
  - Mostra: as oito variáveis de gráfico existem no Figma com as cores claras do código, e o documento do Figma registra as oito cores escuras provisórias, iguais às do código.
  - Cobre: RF-22, CT-20
  - Onde olhar: as contagens no fim do log; acima delas, uma linha por variável faltando ou diferente, quando houver.
  - Trecho: as linhas `colecao=Vega`, `modos=light`, `total=8`, `faltando=0`, `diferentes=0`, `escopo_errado=0`, `doc_faltando=0`, `doc_diferentes=0`, `sobrando=0` e `doc_provisorio=sim`.
  - Falha: se aparecer `faltando=1` ou mais, uma cor de gráfico não está no Figma; se aparecer `doc_diferentes=1` ou mais, o documento registra um valor escuro diferente do código; se aparecer `sobrando=1`, há uma variável com nome fora de `chart/N`; se aparecer `doc_provisorio=nao`, o documento não marca a paleta escura como provisória.
  - Como: deriva os valores de `src/theme/tokens.ts` e os compara com o retrato lido do Figma e com a tabela de `docs/figma.md`.
  - Requer: `vostok/work/tasks/SPEC-007/figma/variaveis-chart.json`
- `variaveis-chart.png` (manual): print da janela de variáveis locais do arquivo "Vega", com a coleção "Vega", o grupo `chart` e a coluna do modo "light", anexado pelo usuário.
  - Título: Grupo chart com as oito cores no Figma
  - Mostra: o grupo de variáveis `chart` na coleção "Vega", com as oito amostras de cor do tema claro.
  - Cobre: RF-22, CT-20
  - Onde olhar: a lista de grupos à esquerda e as amostras na coluna "light".
  - Trecho: o grupo chart com as variáveis 1 a 8, em violeta, laranja, ciano, amarelo, rosa, verde, azul e vermelho.
  - Falha: se aparecer uma coluna `dark`, a coleção ganhou um segundo modo; amostras cinzas ou repetidas indicam valores errados.
- `figma-md.diff` (diff): `docs/figma.md`
  - Título: Paleta escura registrada no documento do Figma
  - Mostra: a seção do tema escuro explica que o arquivo tem só o modo claro e traz a tabela das oito cores de gráfico, com o valor claro e o escuro provisório.
  - Cobre: RF-22
  - Onde olhar: o fim da diff, na seção "Tema escuro".
  - Trecho: `| Variável | Claro | Escuro (provisório) |` e a linha `chart/1` com `#6D4CE2` e `#9887EF`.
  - Falha: se aparecer `-## Tema escuro`, a seção foi removida em vez de reescrita; se aparecer `-| Componente | Lote | Nó no Figma | Estado |`, o mapa de componentes foi alterado por engano.
