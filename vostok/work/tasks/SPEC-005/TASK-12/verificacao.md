### Baseline

- `git status --porcelain -- src`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): o lote 4 acrescenta 3 linhas na tabela "Componentes".

### Verificação

```bash
verificar_1() {
node --input-type=module -e '
import fs from "node:fs";
const LOTE = "4";
const RETRATO = "vostok/work/tasks/SPEC-005/figma/componentes-lote4.json";
const ESPERADO = {
  Timer: { pasta: "timer", tipos: ["src/timer/timer.types.ts", "interface TimerBaseProps"], eixos: {} },
  Countdown: { pasta: "countdown", tipos: ["src/countdown/countdown.types.ts", "interface CountdownProps"], eixos: { size: ["display", "inline"] }, uniao: { size: ["src/countdown/countdown.types.ts", "size?:"] } },
  ConnectionStatus: { pasta: "connection-status", tipos: ["src/connection-status/connection-status.types.ts", "interface ConnectionStatusProps"], eixos: { variant: ["chip", "detail"], state: ["online", "offline", "syncing", "synced", "error"] }, uniao: { variant: ["src/connection-status/connection-status.types.ts", "variant?:"], state: ["src/connection-status/connection-status.types.ts", "type ConnectionState ="] } },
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
# evidência: componentes-lote4.txt
verificar_1
test -z "$(git status --porcelain -- src)" && echo src_inalterado=sim
```

Resultado esperado: código 0, com `componentes=3`, `variantes_total=12`, `codigo_divergente=0`, `faltando=0`, `tipo_errado=0`, `eixos_diferentes=0`, `variantes_faltando=0`, `variantes_extras=0`, `descricao_diferente=0`, `unbound=0`, `mapa_faltando=0` e `src_inalterado=sim`.

### Evidências

- `componentes-lote4.txt` (automática, da verificação)
  - Título: Lote 4 no Figma com variantes e sem valor solto
  - Mostra: Timer, Countdown e ConnectionStatus estão no Figma, com as variantes de tamanho, formato e estado de conexão, a descrição certa, tudo ligado a variáveis e estilos, e uma linha no mapa.
  - Cobre: RF-09, RF-10, RF-12, RF-13, CT-14
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `componentes=3`, `variantes_total=12`, `faltando=0` e `unbound=0`.
  - Falha: se aparecer `variante_faltando`, falta uma combinação de eixos; se aparecer `descricao_diferente=1`, uma descrição não segue o formato; se aparecer `mapa_faltando=1`, falta a linha do componente no mapa; se aparecer `codigo_divergente=1`, o código mudou depois do detalhamento.
  - Como: compara o retrato lido do Figma com os eixos levantados no código, confere as uniões de tipos em `src/` e lê o mapa em `docs/figma.md`.
- `lote4-figma.png` (manual): print da seção `Lote 4` da página de componentes do arquivo "Vega", tirado com `get_screenshot` (node-id da seção) e anexado pelo usuário ou pelo agente.
  - Título: Timer, Countdown e ConnectionStatus como no código
  - Mostra: o Timer, o Countdown nos dois tamanhos e o ConnectionStatus nos dois formatos e nos cinco estados de conexão.
  - Cobre: RF-09, RF-10, CT-14
  - Onde olhar: na seção `Lote 4`, o ConnectionStatus em grade de dois formatos por cinco estados, com o ícone de cada estado e o `online` sem ícone.
  - Trecho: os componentes `Timer`, `Countdown` e `ConnectionStatus`.
  - Falha: um conjunto com menos colunas de estado que a tabela da tarefa, ou um componente desenhado sem os ícones e componentes internos.
