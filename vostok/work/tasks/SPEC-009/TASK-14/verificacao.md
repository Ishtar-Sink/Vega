### Baseline

- `grep '^| ' docs/figma.md` (muda): as linhas `ProgressBar` e `StatCard` passam a apontar o nó do conjunto de variantes novo, e entram as linhas do lote 6 e a de `mono/sm`
- `pnpm exec prettier --check docs/figma-retrato.json docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): mudam as entradas de `Button`, `ProgressBar`, `StatCard`, `Tabs`, `Sidebar`, `Topbar`, `PageHeader`, `AppShell` e dos componentes que contêm um `Button`, e entram as 11 entradas novas

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const P = "vostok/work/tasks/SPEC-009/figma/";
const ler = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "");
const uniao = (f, re) => { const m = re.exec(ler(f)); return m ? m[1].split("|").map((s) => s.trim().replace(/^\x27|\x27$/g, "")).filter(Boolean) : []; };
const d = (nome, pasta) => "@ishtar-sink/vega · " + nome + "\n" + pasta;
const B = "src/button/button.tsx", PB = "src/progress-bar/progress-bar.tsx";
const ABAS = uniao("src/tabs/tabs.tsx", /\bvariant\?:([^;]+);/);
const TAM = { size: uniao("src/icons/icon.types.ts", /size\?:([^;]+);/) };
const N = (k, s) => Array.from({ length: 6 }, (_, i) => k + (i + 1) + s);
const ALVOS = [
  { a: "button.json", nome: "Button", lote: "1", desc: d("Button", "src/button/"), eixos: { variant: uniao(B, /type ButtonVariant =([^;]+);/), size: uniao(B, /size\?:([^;]+);/), state: ["default", "hover", "focus", "disabled", "loading"] }, props: ["label:TEXT", "icon:BOOLEAN", "iconSwap:INSTANCE_SWAP"], exato: true },
  { a: "progress-bar.json", nome: "ProgressBar", lote: "3", desc: d("ProgressBar", "src/progress-bar/"), eixos: { tone: uniao(PB, /tone\?:([^;]+);/), size: uniao(PB, /size\?:([^;]+);/) }, props: [], exato: true },
  { a: "stat-card.json", nome: "StatCard", lote: "5", desc: d("StatCard", "src/stat-card/"), eixos: { highlight: /highlight\?:\s*boolean;/.test(ler("src/stat-card/stat-card.types.ts")) ? ["false", "true"] : [] }, props: [], exato: true },
  { a: "tabs-tab.json", nome: "Tabs/Tab", lote: "6", desc: d("Tabs (aba)", "src/tabs/"), eixos: { variant: ABAS, state: ["default", "active", "hover", "focus"] }, props: ["label:TEXT", "count:BOOLEAN", "countText:TEXT"], exato: true, novo: true },
  { a: "tabs.json", nome: "Tabs", lote: "1", desc: d("Tabs", "src/tabs/"), eixos: { variant: ABAS, ativa: ["1", "2", "3", "4", "5", "6"] }, props: [...N("tab", ":BOOLEAN"), "panel:BOOLEAN"], teste: { abas: 4, ativa: 2, ativas: 1, pilulaAtiva: 3, pilulas: 4, contagens: 1, soltos: 0 } },
  { a: "slot-placeholder.json", nome: "SlotPlaceholder", lote: "6", desc: d("SlotPlaceholder", "só no Figma"), eixos: {}, props: ["label:TEXT"], exato: true, novo: true, teste: { rotulo: "Slot" } },
  { a: "sidebar-item.json", nome: "Sidebar/Item", lote: "6", desc: d("Sidebar (item)", "src/app-shell/"), eixos: { current: ["false", "true"] }, props: ["label:TEXT", "icon:INSTANCE_SWAP", "showIcon:BOOLEAN", "badge:BOOLEAN", "badgeText:TEXT"], exato: true, novo: true },
  { a: "sidebar.json", nome: "Sidebar", lote: "3", desc: d("Sidebar", "src/app-shell/"), eixos: {}, props: ["brand:TEXT", ...N("item", ":BOOLEAN"), "item7:BOOLEAN", "item8:BOOLEAN", "children:BOOLEAN", "childrenSlot:INSTANCE_SWAP", "footer1:BOOLEAN", "footer2:BOOLEAN", "footer3:BOOLEAN"], teste: { itens: 5, atuais: 1, rodape: 1, slotDepoisDosItens: true, slotAntesDoRodape: true, soltos: 0 } },
  { a: "app-shell.json", nome: "AppShell", lote: "3", desc: null, eixos: {}, props: [] },
  { a: "file-icon.json", nome: "FileIcon", lote: "6", desc: d("FileIcon", "src/icons/"), eixos: TAM, props: [], exato: true, novo: true },
  { a: "kanban-icon.json", nome: "KanbanIcon", lote: "6", desc: d("KanbanIcon", "src/icons/"), eixos: TAM, props: [], exato: true, novo: true },
  { a: "data-table.json", nome: "DataTable", lote: "6", desc: d("DataTable", "src/data-table/"), eixos: {}, props: ["coluna 3", "coluna 4", "coluna 5", "coluna 6", "linha 2", "linha 3", "linha 4", "linha 5", "linha 6"].map((p) => p + ":BOOLEAN"), exato: true, novo: true },
  { a: "description-list.json", nome: "DescriptionList", lote: "6", desc: d("DescriptionList", "src/description-list/"), eixos: {}, props: N("item ", ":BOOLEAN").slice(2).concat(["item 7:BOOLEAN", "item 8:BOOLEAN"]), exato: true, novo: true },
  { a: "board-column.json", nome: "BoardColumn", lote: "6", desc: d("BoardColumn", "src/board-column/"), eixos: { tone: ["primary", "accent", "success", "warning", "danger", "info", "neutral"] }, props: ["título:TEXT", "contagem:BOOLEAN", "vazio:BOOLEAN"], exato: true, novo: true },
  { a: "board-card.json", nome: "BoardCard", lote: "6", desc: d("BoardCard", "src/board-card/"), eixos: { state: ["default", "hover", "focus"] }, props: ["identificador:TEXT", "linha auxiliar:TEXT", "título:TEXT", "fatos:TEXT", "mostrar identificador:BOOLEAN", "mostrar linha auxiliar:BOOLEAN", "mostrar fatos:BOOLEAN"], exato: true, novo: true },
  { a: "count-strip.json", nome: "CountStrip", lote: "6", desc: d("CountStrip", "src/count-strip/"), eixos: {}, props: [...N("mostrar item ", ":BOOLEAN"), ...N("rótulo ", ":TEXT"), ...N("contagem ", ":TEXT")], exato: true, novo: true },
  { a: "pager-nav.json", nome: "PagerNav", lote: "6", desc: d("PagerNav", "src/pager-nav/"), eixos: {}, props: ["mostrar anterior:BOOLEAN", "mostrar próximo:BOOLEAN", "rótulo anterior:TEXT", "rótulo próximo:TEXT"], exato: true, novo: true },
  { a: "topbar.json", nome: "Topbar", lote: "3", desc: d("Topbar", "src/app-shell/"), eixos: {}, props: ["title:TEXT", "end:INSTANCE_SWAP"], teste: { titulo: "Specs", fim: "ConnectionStatus", sobrepoe: false, cabe: true, soltos: 0 } },
  { a: "page-header.json", nome: "PageHeader", lote: "1", desc: d("PageHeader", "src/page-header/"), eixos: {}, props: ["eyebrow:BOOLEAN", "subtitle:BOOLEAN", "actions:BOOLEAN", "back:BOOLEAN", "backLabel:TEXT", "action1:BOOLEAN", "action2:BOOLEAN", "action3:BOOLEAN", "action1Button:INSTANCE_SWAP", "action2Button:INSTANCE_SWAP", "action3Button:INSTANCE_SWAP"], teste: { voltar: true, botoes: 2, dentro: true, soltos: 0 } },
];
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const n = { faltando: 0, variantes_diferentes: 0, props_diferentes: 0, descricao_errada: 0, sem_variavel: 0, teste_errado: 0, mapa_faltando: 0, retrato_faltando: 0, contidos_desatualizados: 0, slot_sem_lista: 0, fonte_sem_mono: 0, tamanho_diferente: 0 };
const conta = (k, msg) => { n[k]++; console.log(k + " " + msg); };
const mapa = ler("docs/figma.md").split("\n");
const lista = JSON.parse(ler("docs/figma-retrato.json")).componentes;
const celulas = (nome) => { const l = mapa.find((x) => x.startsWith("| " + nome + " |")); return l ? l.split("|").slice(1, -1).map((x) => x.trim()) : []; };
for (const a of ALVOS) {
  const c = ler(P + a.a) ? JSON.parse(ler(P + a.a)) : null;
  const tipo = Object.keys(a.eixos).length ? "COMPONENT_SET" : "COMPONENT";
  if (!c || c.name !== a.nome || c.type !== tipo) { conta("faltando", a.nome); continue; }
  const nomes = Object.keys(a.eixos);
  const chave = (o) => nomes.map((e) => e + "=" + o[e]).join(", ");
  const esperadas = nomes.length ? nomes.reduce((acc, e) => acc.flatMap((p) => a.eixos[e].map((v) => ({ ...p, [e]: v }))), [{}]).map(chave) : [];
  const reais = c.variants.map((v) => chave(Object.fromEntries(v.split(",").map((p) => p.trim().split("=")))));
  const eixosOk = igual(Object.keys(c.variantAxes ?? {}), nomes) && nomes.every((e) => a.eixos[e].length > 0 && igual(c.variantAxes[e], a.eixos[e]));
  if (!eixosOk || !igual(esperadas, reais)) conta("variantes_diferentes", a.nome + ": esperadas " + esperadas.length + ", no Figma " + reais.length);
  const props = c.props ?? [];
  if (a.exato ? !igual(props, a.props) : a.props.some((p) => !props.includes(p))) conta("props_diferentes", a.nome + ": " + props.join(" | "));
  if (a.desc !== null && (c.description ?? "").trim() !== a.desc) conta("descricao_errada", a.nome);
  n.sem_variavel += c.unbound ?? 1;
  for (const [k, v] of Object.entries(a.teste ?? {})) if (String(c.teste?.[k]) !== String(v)) conta("teste_errado", a.nome + ": " + k + " é " + String(c.teste?.[k]) + ", esperado " + String(v));
  const cel = celulas(a.nome);
  if (cel[1] !== a.lote || cel[2] !== c.id || cel[3] !== "em dia") conta("mapa_faltando", a.nome);
  const i = lista.findIndex((x) => x.nome === a.nome);
  const r = lista[i];
  const ordem = !a.novo || ((i === 0 || lista[i - 1].nome.localeCompare(a.nome) < 0) && (i === lista.length - 1 || lista[i + 1].nome.localeCompare(a.nome) > 0));
  if (lista.filter((x) => x.nome === a.nome).length !== 1 || r.no !== c.id || r.variantes !== (c.variants.length || 1) || r.assinatura !== c.assinatura || !ordem) conta("retrato_faltando", a.nome);
  console.log(a.nome + ": variantes=" + c.variants.length + " props=" + props.length + " soltos=" + (c.unbound ?? "?") + " teste=" + JSON.stringify(c.teste ?? null));
}
const contidos = ler(P + "button-contidos.json") ? JSON.parse(ler(P + "button-contidos.json")) : null;
if (!contidos) conta("faltando", "button-contidos.json");
else {
  console.log("contidos=" + contidos.length + " " + contidos.map((c) => c.name).join(" "));
  for (const c of contidos) { const r = lista.find((x) => x.nome === c.name); if (r && (r.no !== c.id || r.assinatura !== c.assinatura)) conta("contidos_desatualizados", c.name); }
}
const slot = /Componentes com slot: ([^.]*)\./.exec(mapa.join("\n"));
if (!slot || ["PageHeader", "Sidebar", "Topbar"].some((x) => !slot[1].split(", ").includes(x))) conta("slot_sem_lista", slot ? slot[1] : "parágrafo ausente");
const mono = ler(P + "mono-sm.json") ? JSON.parse(ler(P + "mono-sm.json")) : null;
if (!mono || mono.name !== "mono/sm") conta("faltando", "mono/sm");
else {
  if (!/mono/i.test(mono.family ?? "") || mono.style !== "Regular") conta("fonte_sem_mono", mono.family + " " + mono.style);
  if (mono.fontSize !== mono.baseFontSize) conta("tamanho_diferente", mono.fontSize + " e body/sm " + mono.baseFontSize);
  if (!(mono.description ?? "").includes("fonts.mono")) conta("descricao_errada", "mono/sm");
  const cel = celulas("mono/sm");
  if (cel[1] !== mono.family + " Regular" || cel[2] !== String(mono.fontSize) || !(cel[3] ?? "").includes("--font-mono")) conta("mapa_faltando", "mono/sm");
  console.log("mono/sm: fonte=" + mono.family + " tamanho=" + mono.fontSize);
}
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
pnpm exec prettier --check docs/figma-retrato.json docs/figma.md
# evidência: figma-lote.txt
verificar_figma
```

Resultado esperado: todos com código 0; a checagem do Figma imprime uma linha por componente (`Button: variantes=60`, `ProgressBar: variantes=4`, `StatCard: variantes=2`, `Tabs/Tab: variantes=8`, `Tabs: variantes=12`, `SlotPlaceholder: variantes=0`, `Sidebar/Item: variantes=2`, `Sidebar: variantes=0`, `AppShell: variantes=0`, `FileIcon: variantes=3`, `KanbanIcon: variantes=3`, `DataTable: variantes=0 props=9`, `DescriptionList: variantes=0 props=6`, `BoardColumn: variantes=7 props=3`, `BoardCard: variantes=3 props=7`, `CountStrip: variantes=0 props=18`, `PagerNav: variantes=0 props=4`, `Topbar: variantes=0`, `PageHeader: variantes=0`), a linha `contidos=` com `PageHeader` entre os nomes, a linha `mono/sm: fonte=... tamanho=13` e todas as contagens em 0.

### Evidências

- `figma-lote.txt` (automática, da verificação)
  - Título: Lote do Figma em dia com o código, o mapa e o retrato
  - Mostra: no arquivo "Vega", os 19 componentes do lote têm as variantes e as propriedades do código, sem valor solto, as instâncias de teste do Topbar, do PageHeader, do Tabs e da Sidebar saem certas, o estilo mono existe, e o mapa e o retrato estão em dia.
  - Cobre: RF-01, RF-02, RF-03, RF-04, RF-05, RF-13, RF-15, RF-16, RF-17, RF-18, RF-21, RF-25, RF-26, CT-13, CT-15, CT-16, CT-17, CT-18, CT-26, RNF-05
  - Onde olhar: uma linha por componente com `variantes=`, `props=`, `soltos=` e `teste=`; depois `contidos=`, `mono/sm:` e as contagens no fim do log.
  - Trecho: `Button: variantes=60`, `ProgressBar: variantes=4`, `StatCard: variantes=2`, `Tabs/Tab: variantes=8`, `Tabs: variantes=12`, `Sidebar/Item: variantes=2`, `FileIcon: variantes=3`, `KanbanIcon: variantes=3`, `DataTable: variantes=0 props=9`, `DescriptionList: variantes=0 props=6`, `BoardColumn: variantes=7 props=3`, `BoardCard: variantes=3 props=7`, `CountStrip: variantes=0 props=18`, `PagerNav: variantes=0 props=4`, `"rotulo":"Slot"`, `"itens":5`, `"slotAntesDoRodape":true`, `"abas":4`, `"pilulaAtiva":3`, `"fim":"ConnectionStatus"`, `"sobrepoe":false`, `"botoes":2`, `faltando=0`, `sem_variavel=0`, `teste_errado=0`, `retrato_faltando=0` e `contidos_desatualizados=0`.
  - Falha: se aparecer `faltando=1`, um componente não foi lido de volta; se aparecer `variantes_diferentes=1`, o Figma não tem as variantes do código; se aparecer `"sobrepoe":true`, o indicador de conexão cobre o título; se aparecer `"botoes":1`, a segunda ação não aparece; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara as leituras de volta do Figma (variantes, propriedades, instâncias de teste, valores soltos e assinaturas) com as uniões do código, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `figma-lote1-acoes.png` (manual): print da seção `Lote 1 · Ações e campos` do arquivo "Vega", tirado com `get_screenshot` e anexado pelo agente.
  - Título: Button com perigo e ícone no Figma
  - Mostra: o conjunto do botão com as linhas novas da variante de perigo, nos dois tamanhos e cinco estados, sem sobrepor os outros componentes da seção.
  - Cobre: RF-01, RF-02, RF-21
  - Onde olhar: as duas últimas linhas do `Button`, comparadas com `botao-perigo-icone-360.png`.
  - Trecho: as variantes `variant=danger` com texto e borda no tom de perigo.
  - Falha: as linhas de perigo ausentes, em cinza ou roxo, ou sobrepostas a outro componente.
- `figma-lote1-estrutura.png` (manual): print da seção `Lote 1 · Estrutura e avisos` do arquivo "Vega", com a instância temporária `Temp/PageHeader` (`back=true` e as três ações ligadas), tirado com `get_screenshot` e anexado pelo agente; a instância é apagada depois.
  - Título: Abas em pílula e cabeçalho com voltar e ações
  - Mostra: o conjunto das abas sublinhadas e em pílula, a aba avulsa e o cabeçalho de página com o voltar e as três ações.
  - Cobre: RF-17, RF-18, RF-25
  - Onde olhar: o `Tabs`, o `Tabs/Tab` à direita dele e a instância `Temp/PageHeader`, comparados com `tabs-pill.png`.
  - Trecho: a linha de variantes `variant=pill` e o `Voltar` acima do título.
  - Falha: abas sublinhadas na linha de pílula, o voltar ou alguma das três ações ausente na `Temp/PageHeader`, o voltar colado ao título ou nós da seção sobrepostos.
- `figma-lote3.png` (manual): print da seção `Lote 3` do arquivo "Vega", com a instância temporária `Temp/Sidebar` (`children=true`), tirado com `get_screenshot` e anexado pelo agente; a instância é apagada depois.
  - Título: Sidebar com slot, Topbar com slot e barra compacta
  - Mostra: a barra de progresso nos tons e formatos, o espaço reservado único, o item da barra lateral, a Sidebar com itens, slot e rodapé e o Topbar com o slot no fim.
  - Cobre: RF-03, RF-04, RF-15, RF-16, RF-26
  - Onde olhar: o `ProgressBar`, a instância `Temp/Sidebar` e o `Topbar`, comparados com `progresso-tom-compacto-360.png` e `sidebar-slot.png`.
  - Trecho: o retângulo tracejado `Slot` na Sidebar e no fim do Topbar.
  - Falha: o slot ausente na `Temp/Sidebar`, o rodapé da Sidebar no meio da barra, o slot do Topbar cobrindo o título ou nós sobrepostos.
- `figma-graficos.png` (manual): print da seção `Gráficos` do arquivo "Vega", tirado com `get_screenshot` e anexado pelo agente.
  - Título: Cartão de número comum e em destaque
  - Mostra: o cartão de número nas variantes comum e em destaque, uma abaixo da outra, sem encostar no gráfico de barras.
  - Cobre: RF-05, RF-21
  - Onde olhar: o `StatCard`, comparado com `cartao-destaque-360.png`.
  - Trecho: a variante `highlight=true` com fundo lilás e borda roxa.
  - Falha: uma só variante, o destaque igual ao comum ou o conjunto sobre o `BarChart`.
- `figma-icones.png` (manual): print da seção `Ícones` do arquivo "Vega", tirado com `get_screenshot` e anexado pelo agente.
  - Título: Ícones de arquivo e de quadro na biblioteca
  - Mostra: os dois ícones novos nos tamanhos 16, 20 e 24, na grade dos outros ícones.
  - Cobre: RF-21
  - Onde olhar: a última linha da grade, comparada com `icones-arquivo-quadro-360.png`.
  - Trecho: os conjuntos `FileIcon` e `KanbanIcon`.
  - Falha: um ícone preenchido, menos de três tamanhos ou a seção encostando na seção de baixo.
- `figma-lote6.png` (manual): print da seção `Lote 6` do arquivo "Vega", tirado com `get_screenshot` e anexado pelo agente.
  - Título: Os seis componentes novos do painel no Figma
  - Mostra: a tabela, a lista de rótulo e valor, a coluna e o cartão do quadro, a faixa de contagem e a navegação anterior e próxima, lado a lado e sem sobreposição.
  - Cobre: RF-21, RNF-05
  - Onde olhar: cada componente, comparado com o print `-360.png` da tarefa dele.
  - Trecho: `Coluna 1`, `Rótulo 1`, as 7 colunas coloridas, `Recibo`, `Em execução 3` e `Anterior`.
  - Falha: um componente faltando, sobreposto a outro ou com cores diferentes das do print do código.
