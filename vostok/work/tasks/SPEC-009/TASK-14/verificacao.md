### Baseline

- `grep '^| ' docs/figma.md`
- `pnpm exec prettier --check docs/figma-retrato.json docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): as assinaturas de `Topbar`, `PageHeader` e `AppShell`, que contém uma instância do Topbar, mudam com as propriedades e os slots novos

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const PASTA = "vostok/work/tasks/SPEC-009/figma/";
const ALVOS = [
  { arquivo: "topbar.json", nome: "Topbar", tipo: "COMPONENT", descricao: "@ishtar-sink/vega · Topbar\nsrc/app-shell/", eixos: {}, props: ["title:TEXT", "end:INSTANCE_SWAP"], teste: { titulo: "Specs", fim: "ConnectionStatus", sobrepoe: false, cabe: true, soltos: 0 } },
  { arquivo: "page-header.json", nome: "PageHeader", tipo: "COMPONENT", descricao: "@ishtar-sink/vega · PageHeader\nsrc/page-header/", eixos: {}, props: ["eyebrow:BOOLEAN", "subtitle:BOOLEAN", "actions:BOOLEAN", "back:BOOLEAN", "backLabel:TEXT", "action1:BOOLEAN", "action2:BOOLEAN", "action3:BOOLEAN", "action1Button:INSTANCE_SWAP", "action2Button:INSTANCE_SWAP", "action3Button:INSTANCE_SWAP"], teste: { voltar: true, botoes: 2, dentro: true, soltos: 0 } },
  { arquivo: "app-shell-topbar.json", nome: "AppShell", tipo: "COMPONENT", descricao: null, eixos: {}, props: [], teste: {} },
];
const ler = (f) => fs.readFileSync(f, "utf8");
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const n = { faltando: 0, eixos_diferentes: 0, props_faltando: 0, descricao_errada: 0, sem_variavel: 0, teste_errado: 0, mapa_faltando: 0, retrato_faltando: 0 };
const mapa = ler("docs/figma.md").split("\n");
const lista = JSON.parse(ler("docs/figma-retrato.json")).componentes;
for (const a of ALVOS) {
  const f = PASTA + a.arquivo;
  const c = fs.existsSync(f) ? JSON.parse(ler(f)) : null;
  if (!c || c.name !== a.nome || c.type !== a.tipo) { n.faltando++; console.log("faltando " + a.nome); continue; }
  const eixos = c.variantAxes ?? {};
  const total = Object.keys(a.eixos).length ? Object.values(a.eixos).reduce((s, v) => s * v.length, 1) : 0;
  if (!igual(Object.keys(eixos), Object.keys(a.eixos)) || Object.entries(a.eixos).some(([k, v]) => !igual(eixos[k] ?? [], v)) || c.variants.length !== total) { n.eixos_diferentes++; console.log("eixos_diferentes " + a.nome + ": " + JSON.stringify(eixos) + " com " + c.variants.length + " variantes"); }
  const faltam = a.props.filter((p) => !(c.props ?? []).includes(p));
  if (faltam.length) { n.props_faltando++; console.log("props_faltando " + a.nome + ": " + faltam.join(", ")); }
  if (a.descricao !== null && (c.description ?? "").trim() !== a.descricao) { n.descricao_errada++; console.log("descricao_errada " + a.nome); }
  n.sem_variavel += c.unbound ?? 1;
  for (const [k, v] of Object.entries(a.teste)) if (String(c.teste?.[k]) !== String(v)) { n.teste_errado++; console.log("teste_errado " + a.nome + ": " + k + " é " + String(c.teste?.[k]) + ", esperado " + String(v)); }
  const linha = mapa.find((l) => l.startsWith("| " + a.nome + " |"));
  const cel = linha ? linha.split("|").slice(1, -1).map((x) => x.trim()) : [];
  if ((cel[2] !== c.id || cel[3] !== "em dia")) { n.mapa_faltando++; console.log("mapa_faltando " + a.nome); }
  const r = lista.filter((x) => x.nome === a.nome);
  if (r.length !== 1 || r[0].no !== c.id || r[0].variantes !== (c.variants.length || 1) || r[0].assinatura !== c.assinatura) { n.retrato_faltando++; console.log("retrato_faltando " + a.nome); }
  console.log(a.nome + ": variantes=" + c.variants.length + " teste=" + JSON.stringify(c.teste ?? null));
}
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
pnpm exec prettier --check docs/figma-retrato.json docs/figma.md
test "$(grep -c 'Componentes com slot: .*PageHeader.*Topbar' docs/figma.md)" = 1
# evidência: figma-topbar-page-header.txt
verificar_figma
```

Resultado esperado: todos com código 0; a checagem do Figma imprime `Topbar: variantes=0` com `"fim":"ConnectionStatus"` e `"sobrepoe":false`, `PageHeader: variantes=0` com `"voltar":true` e `"botoes":2`, e `faltando=0`, `eixos_diferentes=0`, `props_faltando=0`, `descricao_errada=0`, `sem_variavel=0`, `teste_errado=0`, `mapa_faltando=0` e `retrato_faltando=0`.

### Evidências

- `figma-topbar-page-header.txt` (automática, da verificação)
  - Título: Topbar com slot no fim e cabeçalho com voltar e ações
  - Mostra: no arquivo "Vega", o Topbar tem o título configurável e o slot do fim, onde o indicador de conexão cabe sem sobrepor nada, e o cabeçalho de página liga o voltar e mostra 2 botões nas ações; tudo sem valor solto, com o mapa e o retrato em dia.
  - Cobre: RF-16, RF-17, RF-21, CT-16, CT-17
  - Onde olhar: as linhas `Topbar: variantes=0 teste=...` e `PageHeader: variantes=0 teste=...` e as contagens no fim do log.
  - Trecho: `"titulo":"Specs"`, `"fim":"ConnectionStatus"`, `"sobrepoe":false`, `"cabe":true`, `"voltar":true`, `"botoes":2`, `props_faltando=0`, `teste_errado=0` e `retrato_faltando=0`.
  - Falha: se aparecer `"sobrepoe":true`, o indicador de conexão cobre o título ou o meio da barra; se aparecer `"botoes":1`, a segunda ação não aparece; se aparecer `props_faltando=1`, falta uma propriedade de título, de slot, de voltar ou de ação.
  - Como: compara as leituras de volta do Figma (propriedades, instância de teste, valores soltos e assinatura) com o esperado, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `topbar-figma.png` (manual): print de uma instância temporária do Topbar no arquivo "Vega", com o título `Specs` e o `ConnectionStatus` no slot do fim, tirado com `get_screenshot` e anexado pelo agente.
  - Título: Indicador de conexão no fim da barra superior
  - Mostra: a barra superior do Figma com o título "Specs" no início e o indicador de conexão no fim, sem sobreposição.
  - Cobre: RF-16, CT-16
  - Onde olhar: as duas pontas da barra.
  - Trecho: o título `Specs` à esquerda e o indicador `Ao vivo` à direita.
  - Falha: o indicador por cima do título, fora da barra ou cortado, ou o espaço reservado tracejado ainda no lugar.
- `page-header-figma.png` (manual): print de uma instância temporária do PageHeader no arquivo "Vega", com o voltar ligado e 2 botões nas ações, tirado com `get_screenshot` e anexado pelo agente.
  - Título: Cabeçalho com voltar e duas ações
  - Mostra: o cabeçalho de página do Figma com o link de voltar acima do título e dois botões lado a lado nas ações.
  - Cobre: RF-17, CT-17
  - Onde olhar: o canto de cima à esquerda (voltar) e a direita (ações).
  - Trecho: `Voltar` acima de `Título da página` e os botões `Novo` e `Ação 2`.
  - Falha: o voltar ausente, um botão só, três botões ou botões sobrepostos.
