### Baseline

- `git status --porcelain -- src`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): a tarefa acrescenta as linhas que faltarem na tabela "Componentes" e remove as que sobrarem ou se repetirem.

### Verificação

```bash
verificar_1() {
node --input-type=module -e '
import { readFileSync, readdirSync } from "node:fs";
import { execSync } from "node:child_process";
const D = process.env.FIGMA_DIR || "vostok/work/tasks/SPEC-005/figma";
const DOC = process.env.FIGMA_DOC || "docs/figma.md";
const SPEC = "vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md";
const APROVADA = "2026-12-05T11:03:53Z";
const pasta = new Map();
const lerExports = (arq, base) => {
  for (const m of readFileSync(arq, "utf8").matchAll(/^export \{([^}]*)\} from ["\x27]\.\/([^"\x27\/]+)/gm))
    for (const n of m[1].split(",").map((s) => s.trim()).filter((s) => /^[A-Z][a-z]/.test(s)))
      if (n !== "ToastRegion") pasta.set(n, base || m[2]);
};
lerExports("src/index.ts");
lerExports("src/prose/index.ts", "prose");
const lote = new Map();
for (const l of readFileSync(SPEC, "utf8").split("\n")) {
  const m = l.match(/^\| RF-0([6-9]) \| [^:]*:(.*)\|\s*$/);
  if (!m) continue;
  for (const n of m[2].match(/\b[A-Z][A-Za-z]+\b/g) || []) if (pasta.has(n)) lote.set(n, m[1] === "6" ? 1 : Number(m[1]) - 5);
}
for (const [n, p] of pasta) if (p === "icons") lote.set(n, 4);
const mudou = new Set();
const git = execSync("git log --since=" + APROVADA + " --name-only --format= -- src && git status --porcelain -- src", { encoding: "utf8" });
for (const l of git.split("\n")) { const m = l.match(/src\/([^\/]+)\//); if (m) mudou.add(m[1]); }
const doc = readFileSync(DOC, "utf8");
const secao = (doc.split(/^## Componentes\s*$/m)[1] || "").split(/^## /m)[0];
const linhas = secao.split("\n").filter((l) => l.startsWith("|")).slice(2)
  .map((l) => l.split("|").slice(1, -1).map((c) => c.trim().replace(/`/g, "")));
const conf = JSON.parse(readFileSync(D + "/conferencia.json", "utf8"));
const noFigma = new Map(conf.componentes.map((c) => [c.name, c.id]));
const cont = { faltando: 0, sobrando: 0, duplicados: 0, toast_region: 0, faltantes: 0, lote_divergente: 0, no_divergente: 0, estado_divergente: 0 };
const vistos = new Map();
const nomesFigma = conf.componentes.map((c) => c.name);
cont.repetidos_no_figma = nomesFigma.filter((n, i) => nomesFigma.indexOf(n) !== i).length;
for (const [nome, lt, no, estado] of linhas) {
  vistos.set(nome, (vistos.get(nome) || 0) + 1);
  if (nome === "ToastRegion") { cont.toast_region++; console.log("toast_region_na_tabela"); continue; }
  if (!pasta.has(nome)) { cont.sobrando++; console.log("sobrando: " + nome); continue; }
  if (estado === "faltante") { cont.faltantes++; console.log("faltante: " + nome); continue; }
  if (Number(lt) !== lote.get(nome)) { cont.lote_divergente++; console.log("lote_divergente: " + nome + " tabela=" + lt + " spec=" + lote.get(nome)); }
  if ((no || "").replace(/-/g, ":") !== noFigma.get(nome)) { cont.no_divergente++; console.log("no_divergente: " + nome + " tabela=" + no + " figma=" + noFigma.get(nome)); }
  const esperado = mudou.has(pasta.get(nome)) ? "desatualizado" : "em dia";
  if (estado !== esperado) { cont.estado_divergente++; console.log("estado_divergente: " + nome + " tabela=" + estado + " esperado=" + esperado); }
}
for (const n of pasta.keys()) if (!vistos.has(n)) { cont.faltando++; console.log("faltando: " + n); }
for (const [n, q] of vistos) if (q > 1) { cont.duplicados++; console.log("duplicado: " + n); }
const lotes = ["icones", "lote1a", "lote1b", "lote2", "lote3", "lote4"];
const presentes = readdirSync(D).filter((f) => /^componentes-.*\.json$/.test(f));
let unboundLotes = 0;
for (const f of presentes) for (const c of JSON.parse(readFileSync(D + "/" + f, "utf8"))) unboundLotes += c.unbound;
const retratosFaltando = lotes.filter((l) => !presentes.includes("componentes-" + l + ".json"));
for (const l of retratosFaltando) console.log("retrato_faltando: componentes-" + l + ".json");
console.log("exportados=" + pasta.size);
for (const l of [1, 2, 3, 4]) console.log("lote" + l + "=" + [...lote.values()].filter((v) => v === l).length);
console.log("linhas=" + linhas.length);
for (const [k, v] of Object.entries(cont)) console.log(k + "=" + v);
console.log("retratos_faltando=" + retratosFaltando.length);
console.log("unbound_lotes=" + unboundLotes);
console.log("unbound_arquivo=" + conf.unbound);
console.log("copias_de_teste=" + conf.copias_de_teste);
const erros = Object.values(cont).reduce((a, b) => a + b, 0) + retratosFaltando.length + unboundLotes + conf.unbound + conf.copias_de_teste;
process.exit(erros ? 1 : 0);
'
}
# evidência: mapa-e-valores.txt
verificar_1
```

Resultado esperado: código 0, com `exportados=95`, `lote1=19`, `lote2=10`, `lote3=21`, `lote4=45`, `linhas=95` e zero em `faltando`, `sobrando`, `duplicados`, `toast_region`, `faltantes`, `lote_divergente`, `no_divergente`, `estado_divergente`, `repetidos_no_figma`, `retratos_faltando`, `unbound_lotes`, `unbound_arquivo` e `copias_de_teste`. Os números de exportados e de linhas acompanham o código: o script os lê de `src/index.ts`, de `src/prose/index.ts` e das listas de RF-06 a RF-09 da spec, sem ToastRegion.

### Evidências

- `mapa-e-valores.txt` (automática, da verificação)
  - Título: Mapa cobre todo componente e nada fica sem variável
  - Mostra: cada componente exportado pela biblioteca tem uma linha no mapa do Figma, com o lote, o nó e o estado certos, e nenhum componente do arquivo tem cor, raio, espaço ou texto sem variável ou estilo ligado.
  - Cobre: RF-12, RF-16, CT-08, CT-17, CB-04
  - Onde olhar: as linhas de contagem no fim do log, de `exportados` a `copias_de_teste`.
  - Trecho: as linhas `faltando=0`, `sobrando=0`, `duplicados=0`, `toast_region=0`, `no_divergente=0`, `estado_divergente=0`, `retratos_faltando=0`, `unbound_lotes=0`, `unbound_arquivo=0` e `copias_de_teste=0`.
  - Falha: se aparecer `faltando=1`, `faltando=2` ou mais, há componente exportado sem linha no mapa; se aparecer `estado_divergente=1` ou mais, um componente mudado no código não está marcado como desatualizado; se aparecer `unbound_arquivo=1` ou mais, há valor solto no Figma; se aparecer `toast_region=1`, o ToastRegion entrou no mapa.
  - Como: script Node que lê os exports do código, as listas de lotes da spec, o git desde a aprovação da spec, a tabela de `docs/figma.md` e os retratos do Figma, e conta as divergências.
