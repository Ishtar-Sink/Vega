### Baseline

- `git status --porcelain -- src`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): o lote 2 acrescenta 10 linhas na tabela "Componentes".

### Verificação

```bash
verificar_1() {
node --input-type=module -e '
import fs from "node:fs";
const LOTE = "2";
const RETRATO = "vostok/work/tasks/SPEC-005/figma/componentes-lote2.json";
const S = ["default", "hover", "focus", "disabled"];
const E = [...S, "error"];
const ESPERADO = {
  Autocomplete: { pasta: "autocomplete", tipos: ["src/autocomplete/autocomplete.tsx", "interface AutocompleteBaseProps"], eixos: { state: E }, props: [["src/autocomplete/autocomplete.tsx", "error?: string", true]] },
  TagField: { pasta: "tag-field", tipos: ["src/tag-field/tag-field.tsx", "interface TagFieldProps"], eixos: { state: E }, props: [["src/tag-field/tag-field.tsx", "error?: string", true]] },
  ColorField: { pasta: "color-field", tipos: ["src/color-field/color-field.tsx", "interface ColorFieldProps"], eixos: { state: E }, props: [["src/color-field/color-field.tsx", "error?: string", true]] },
  ColorPicker: { pasta: "color-field", tipos: ["src/color-field/color-picker.tsx", "interface ColorPickerProps"], eixos: { state: S }, props: [["src/color-field/color-picker.tsx", "error?: string", false]] },
  Calendar: { pasta: "calendar", tipos: ["src/calendar/calendar.tsx", "interface CalendarProps"], eixos: { state: S }, props: [["src/calendar/calendar.tsx", "error?: string", false]] },
  DateField: { pasta: "date-field", tipos: ["src/date-field/date-field.tsx", "interface DateFieldProps"], eixos: { state: E }, props: [["src/date-field/date-field.tsx", "error?: string", true]] },
  TimeField: { pasta: "time-field", tipos: ["src/time-field/time-field.tsx", "interface TimeFieldProps"], eixos: { state: E }, props: [["src/time-field/time-field.tsx", "error?: string", true]] },
  DateTimeField: { pasta: "date-time-field", tipos: ["src/date-time-field/date-time-field.tsx", "interface DateTimeFieldProps"], eixos: { state: E }, props: [["src/date-time-field/date-time-field.tsx", "error?: string", true]] },
  PeriodField: { pasta: "period-field", tipos: ["src/period-field/period-field.tsx", "interface PeriodFieldProps"], eixos: { state: S }, props: [["src/period-field/period-field.tsx", "error?: string", false]] },
  MoneyField: { pasta: "money-field", tipos: ["src/money-field/money-field.tsx", "interface MoneyFieldProps"], eixos: { state: E }, props: [["src/text-field/text-field.tsx", "error?: string", true], ["src/money-field/money-field.tsx", "\x27error\x27", false]] },
};
const ler = (f) => fs.readFileSync(f, "utf8");
const bloco = ([f, m]) => { const t = ler(f); const i = t.indexOf(m); if (i < 0) return null; return t.slice(i, t.indexOf("\n}", i)); };
const uniao = ([f, m]) => { const t = ler(f); const i = t.indexOf(m); if (i < 0) return []; return [...t.slice(i, t.indexOf(";", i)).matchAll(/\x27([^\x27]+)\x27/g)].map((x) => x[1]); };
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const exportados = ler("src/index.ts") + ler("src/prose/index.ts");
const retrato = JSON.parse(ler(RETRATO));
const mapa = new Map(ler("docs/figma.md").split("\n").filter((l) => l.startsWith("| ")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim().replaceAll("`", ""))).map((c) => [c[0], c]));
const n = { codigo_divergente: 0, faltando: 0, tipo_errado: 0, eixos_diferentes: 0, variantes_faltando: 0, variantes_extras: 0, descricao_diferente: 0, unbound: 0, mapa_faltando: 0 };
let total = 0;
for (const [nome, e] of Object.entries(ESPERADO)) {
  const b = bloco(e.tipos);
  const achados = b ? [...new Set([...b.matchAll(/^\s+(variant|tone|size)\??:/gm)].map((x) => x[1]))] : null;
  const uniaoEsperada = Object.keys(e.uniao ?? {}).filter((k) => ["variant", "tone", "size"].includes(k));
  let ok = achados !== null && igual(achados, uniaoEsperada) && new RegExp("export \\{[^}]*\\b" + nome + "\\b").test(exportados);
  for (const [eixo, fonte] of Object.entries(e.uniao ?? {})) ok = ok && igual(uniao(fonte), e.eixos[eixo]);
  for (const [f, trecho, presente] of e.props ?? []) ok = ok && ler(f).includes(trecho) === presente;
  if (!ok) { n.codigo_divergente++; console.log("codigo_divergente " + nome); }
  const c = retrato.find((x) => x.name === nome);
  if (!c) { n.faltando++; console.log("faltando " + nome); continue; }
  const eixos = Object.keys(e.eixos);
  if (c.type !== (eixos.length ? "COMPONENT_SET" : "COMPONENT")) { n.tipo_errado++; console.log("tipo_errado " + nome); }
  const ax = c.variantAxes ?? {};
  if (!igual(Object.keys(ax), eixos) || eixos.some((k) => !igual(ax[k] ?? [], e.eixos[k]))) { n.eixos_diferentes++; console.log("eixos_diferentes " + nome); }
  const combos = eixos.reduce((acc, k) => acc.flatMap((p) => e.eixos[k].map((v) => ({ ...p, [k]: v }))), [{}]);
  const chave = (o) => eixos.map((k) => k + "=" + o[k]).join(", ");
  const esperadas = eixos.length ? combos.map(chave) : [];
  const reais = (c.variants ?? []).map((v) => chave(Object.fromEntries(v.split(",").map((p) => p.trim().split("=")))));
  for (const v of esperadas) if (!reais.includes(v)) { n.variantes_faltando++; console.log("variante_faltando " + nome + " " + v); }
  for (const v of reais) if (!esperadas.includes(v)) { n.variantes_extras++; console.log("variante_extra " + nome + " " + v); }
  total += reais.length;
  const pacote = nome === "Prose" ? "@ishtar-sink/vega/prose" : "@ishtar-sink/vega";
  if ((c.description ?? "").trim() !== pacote + " · " + nome + "\nsrc/" + e.pasta + "/") { n.descricao_diferente++; console.log("descricao_diferente " + nome); }
  n.unbound += c.unbound ?? 0;
  const linha = mapa.get(nome);
  if (!linha || linha[1] !== LOTE || linha[2] !== c.id || linha[3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando " + nome); }
}
console.log("componentes=" + Object.keys(ESPERADO).length);
console.log("variantes_total=" + total);
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: componentes-lote2.txt
verificar_1
test -z "$(git status --porcelain -- src)" && echo src_inalterado=sim
```

Resultado esperado: código 0, com `componentes=10`, `variantes_total=47`, `codigo_divergente=0`, `faltando=0`, `tipo_errado=0`, `eixos_diferentes=0`, `variantes_faltando=0`, `variantes_extras=0`, `descricao_diferente=0`, `unbound=0`, `mapa_faltando=0` e `src_inalterado=sim`.

### Evidências

- `componentes-lote2.txt` (automática, da verificação)
  - Título: Lote 2 no Figma com todos os estados e sem valor solto
  - Mostra: os dez componentes do lote 2 estão no Figma, cada um com uma variante por estado, a descrição certa, tudo ligado a variáveis e estilos, e uma linha no mapa.
  - Cobre: RF-07, RF-10, RF-11, RF-12, RF-13, CT-07, CT-12
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `componentes=10`, `variantes_total=47`, `faltando=0` e `unbound=0`.
  - Falha: se aparecer `variante_faltando`, falta uma combinação de eixos; se aparecer `descricao_diferente=1`, uma descrição não segue o formato; se aparecer `mapa_faltando=1`, falta a linha do componente no mapa; se aparecer `codigo_divergente=1`, o código mudou depois do detalhamento.
  - Como: compara o retrato lido do Figma com os eixos levantados no código, confere as uniões de tipos em `src/` e lê o mapa em `docs/figma.md`.
- `lote2-figma.png` (manual): print da seção `Lote 2` da página de componentes do arquivo "Vega", tirado com `get_screenshot` (node-id da seção) e anexado pelo usuário ou pelo agente.
  - Título: Componentes do lote 2 desenhados como no código
  - Mostra: os dez componentes do lote 2 lado a lado, com as variantes de estado de cada um.
  - Cobre: RF-07, RF-10, RF-11, CT-12
  - Onde olhar: na seção `Lote 2`, uma linha por conjunto, com as colunas `default`, `hover`, `focus`, `disabled` e, nos campos com erro, `error` com a mensagem em vermelho.
  - Trecho: os conjuntos `Autocomplete`, `TagField`, `ColorField`, `ColorPicker`, `Calendar`, `DateField`, `TimeField`, `DateTimeField`, `PeriodField` e `MoneyField`.
  - Falha: um conjunto com menos colunas de estado que a tabela da tarefa, ou um componente desenhado sem os ícones e componentes internos.
