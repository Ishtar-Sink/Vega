### Baseline

- `git status --porcelain -- src`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): a tabela "Componentes" ganha as 9 linhas desta tarefa.

### Verificação

O primeiro comando tem a lista de eixos levantada no detalhamento (tabela do passo 7, com a fonte de cada valor) e confere, antes de comparar, que cada união ainda está escrita igual no arquivo-fonte (`fonte_divergente`); a pasta de cada componente vem de `src/index.ts`. Depois compara com o retrato `componentes-lote1b.json`: tipo, eixos, o produto completo das variantes, a descrição, a linha em `docs/figma.md` e nenhum valor sem variável. O segundo junta os retratos da TASK-07 e desta tarefa e confere os 19 componentes do lote 1 (RF-06) e a soma de valores sem variável ou estilo.

```bash
# evidência: lote1b.txt
node --input-type=module -e 'import { readFileSync as r } from "node:fs"; const q = "\x27"; const idx = r("src/index.ts", "utf8"); const mapa = r("docs/figma.md", "utf8").split("\n").map((l) => l.trim()); const ret = JSON.parse(r("vostok/work/tasks/SPEC-005/figma/componentes-lote1b.json", "utf8")); const U = (f, v) => ({ f, t: v.map((x) => q + x + q).join(" | "), v }); const B = ["default", "hover", "focus", "disabled"]; const S = (f, t, x) => (f ? { f, t, v: [...B, x] } : { f: null, t: null, v: B }); const E = { Card: { tone: U("src/card/card.tsx", ["default", "primary", "accent", "success", "warning", "danger", "info"]) }, PageHeader: {}, Toolbar: {}, Tabs: { state: S() }, Badge: { tone: U("src/badge/badge.tsx", ["neutral", "primary", "accent", "success", "warning", "danger", "info"]) }, Callout: { tone: U("src/callout/callout.types.ts", ["neutral", "accent", "info", "success", "warning", "danger"]) }, Toast: { tone: U("src/toast/toast.tsx", ["info", "success", "warning", "danger"]) }, Dialog: { size: U("src/dialog/dialog.tsx", ["default", "wide"]) }, ConfirmDialog: { size: U("src/dialog/dialog.tsx", ["default", "wide"]) }, }; const c = { sem_variavel: 0, faltando: 0, duplicados: 0, nao_exportado: 0, tipo_errado: 0, eixos_diferentes: 0, variantes_faltando: 0, variantes_sobrando: 0, descricao_errada: 0, fonte_divergente: 0, mapa_faltando: 0 }; let total = 0, esperado = 0, solto = 0; for (const [n, ax] of Object.entries(E)) { const ks = Object.keys(ax); const comb = ks.reduce((a, k) => a.flatMap((p) => ax[k].v.map((v) => [...p, k + "=" + v])), [[]]).map((p) => p.join(", ")); esperado += ks.length ? comb.length : 0; for (const k of ks) if (ax[k].f && !r(ax[k].f, "utf8").includes(ax[k].t)) { c.fonte_divergente++; console.log(n + " fonte divergente: " + k + " em " + ax[k].f); } const m = idx.match(new RegExp("export \\{[^}]*\\b" + n + "\\b[^}]*\\} from " + q + "\\./([^/" + q + "]+)")); if (!m) { c.nao_exportado++; console.log(n + " nao exportado"); } const a = ret.filter((x) => x.name === n); if (a.length !== 1) { c[a.length ? "duplicados" : "faltando"]++; console.log(n + " encontrados=" + a.length); continue; } const x = a[0]; if (x.type !== (ks.length ? "COMPONENT_SET" : "COMPONENT")) { c.tipo_errado++; console.log(n + " tipo=" + x.type); } const ga = x.variantAxes || {}; const ok = Object.keys(ga).sort().join() === [...ks].sort().join() && ks.every((k) => [...(ga[k] || [])].sort().join() === [...ax[k].v].sort().join()); if (!ok) { c.eixos_diferentes++; console.log(n + " eixos=" + JSON.stringify(ga)); } const got = (x.variants || []).map((v) => { const o = Object.fromEntries(v.split(",").map((s) => s.trim().split("="))); return ks.map((k) => k + "=" + o[k]).join(", "); }); const fl = comb.filter((v) => ks.length && !got.includes(v)); const sb = got.filter((v) => !comb.includes(v)).length + got.length - new Set(got).size; c.variantes_faltando += fl.length; c.variantes_sobrando += sb; total += got.length; solto += x.unbound; c.sem_variavel += x.unbound; if ((x.description || "").trim() !== "@ishtar-sink/vega · " + n + "\nsrc/" + (m ? m[1] : "?") + "/") { c.descricao_errada++; console.log(n + " descricao=" + JSON.stringify(x.description)); } if (!mapa.includes("| " + n + " | 1 | " + x.id + " | em dia |")) { c.mapa_faltando++; console.log(n + " sem linha no mapa com " + x.id); } console.log(n + " " + x.type + " variantes=" + got.length + "/" + (ks.length ? comb.length : 0) + " sem_variavel=" + x.unbound); } console.log("componentes=" + Object.keys(E).length + " variantes_esperadas=" + esperado + " variantes_lidas=" + total + " sem_variavel=" + solto); for (const [k, v] of Object.entries(c)) console.log(k + "=" + v); process.exit(Object.values(c).some((v) => v) ? 1 : 0);'
# evidência: lote1-sem-valor-solto.txt
node --input-type=module -e 'import { readFileSync as r } from "node:fs"; const d = "vostok/work/tasks/SPEC-005/figma/componentes-"; const ret = [...JSON.parse(r(d + "lote1a.json", "utf8")), ...JSON.parse(r(d + "lote1b.json", "utf8"))]; const L = ["Button", "IconButton", "MenuButton", "TextField", "SelectField", "TextAreaField", "Checkbox", "Switch", "RadioGroup", "SegmentedField", "Card", "PageHeader", "Toolbar", "Tabs", "Badge", "Callout", "Toast", "Dialog", "ConfirmDialog"]; let falt = 0, solto = 0; for (const n of L) { const a = ret.filter((x) => x.name === n); if (a.length !== 1) falt++; const u = a.reduce((s, x) => s + x.unbound, 0); solto += u; console.log(n + " encontrados=" + a.length + " sem_variavel=" + u); } console.log("lote1=" + (L.length - falt) + "/" + L.length); console.log("faltando=" + falt); console.log("sem_variavel_lote1=" + solto); process.exit(falt || solto ? 1 : 0);'
```

Resultado esperado no primeiro: `Card COMPONENT_SET variantes=7/7`, `PageHeader COMPONENT variantes=0/0`, `Toolbar COMPONENT variantes=0/0`, `Tabs COMPONENT_SET variantes=4/4`, `Badge COMPONENT_SET variantes=7/7`, `Callout COMPONENT_SET variantes=6/6`, `Toast COMPONENT_SET variantes=4/4`, `Dialog COMPONENT_SET variantes=2/2` e `ConfirmDialog COMPONENT_SET variantes=2/2`, cada um com `sem_variavel=0`; a linha `componentes=9 variantes_esperadas=32 variantes_lidas=32 sem_variavel=0`; todas as contagens em 0; código de saída 0. No segundo: uma linha por componente com `encontrados=1 sem_variavel=0`, `lote1=19/19`, `faltando=0`, `sem_variavel_lote1=0` e código de saída 0.

### Evidências

- `lote1b.txt` (automática, da verificação)
  - Título: Estrutura e avisos têm as variações do código
  - Mostra: os 9 componentes de estrutura e avisos estão no Figma com o nome do código, uma variante para cada tom ou tamanho, os estados das abas, a descrição com o pacote e a pasta, a linha no mapa e nenhuma cor, raio, espaço ou texto solto.
  - Cobre: RF-06, RF-10, RF-11, RF-12, RF-13, CT-05, CT-07, CT-09
  - Onde olhar: as linhas de cada componente e, no fim do log, `componentes=9 ...` e as contagens.
  - Trecho: `componentes=9 variantes_esperadas=32 variantes_lidas=32 sem_variavel=0`, `Tabs COMPONENT_SET variantes=4/4`, `eixos_diferentes=0`, `variantes_faltando=0`, `descricao_errada=0`, `fonte_divergente=0` e `mapa_faltando=0`.
  - Falha: se aparecer `encontrados=0`, um componente não foi montado; se aparecer `fonte divergente`, uma união mudou no código; se aparecer `sem linha no mapa`, falta a linha em `docs/figma.md`; se aparecer `sem_variavel=1`, há valor solto.
  - Como: compara o retrato lido do Figma com os eixos levantados no código, depois de conferir que cada união ainda está no arquivo-fonte.
- `lote1-sem-valor-solto.txt` (automática, da verificação)
  - Título: O lote 1 inteiro está no Figma, sem valor solto
  - Mostra: os 19 componentes do lote 1 existem uma única vez no Figma e nenhum tem cor, raio, espaço ou texto fora das variáveis e estilos do arquivo.
  - Cobre: RF-06, RF-12, CT-05, CT-08
  - Onde olhar: no fim do log, as três linhas de resumo.
  - Trecho: `lote1=19/19`, `faltando=0` e `sem_variavel_lote1=0`.
  - Falha: se aparecer `encontrados=0` ou `encontrados=2`, um componente falta ou está duplicado; se aparecer `sem_variavel_lote1=1`, há valor solto no lote 1.
  - Como: soma a contagem de valores sem variável dos retratos da TASK-07 e desta tarefa.
- `lote1b.png` (manual): print da seção "Lote 1 · Estrutura e avisos" do arquivo "Vega", tirado com `get_screenshot` no passo 10.
  - Título: Estrutura e avisos aparecem no Figma
  - Mostra: os cartões, selos, avisos e diálogos em cada tom ou tamanho, o cabeçalho de página, a barra de busca e as abas nos quatro estados, nas cores do tema claro.
  - Cobre: RF-06, RF-10
  - Onde olhar: a seção inteira, um componente por faixa.
  - Trecho: os tons lado a lado em Card, Badge, Callout e Toast e as duas larguras de Dialog e ConfirmDialog.
  - Falha: se um tom aparece com a cor de outro ou um diálogo sem os botões, o desenho não seguiu o CSS do componente.
