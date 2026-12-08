### Baseline

- `grep '^## ' docs/figma.md` (muda): o mapa ganha a seção `## Piloto do Vostok`.
- `grep '^| ' docs/figma.md` (muda): o mapa ganha as linhas das tabelas da troca e dos componentes que ficam locais.
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'`
- `node -p 'require("./docs/figma-retrato.json").gerado_em'` (muda): a data passa a ser a da conferência final.
- `pnpm exec prettier --check docs/figma.md docs/figma-retrato.json`

### Verificação

```bash
verificar_secao() {
node --input-type=module -e '
import fs from "node:fs";
const ARQ = "vostok/work/tasks/SPEC-009/figma/secao-vostok.json";
const s = fs.existsSync(ARQ) ? JSON.parse(fs.readFileSync(ARQ, "utf8")) : { locais: [], telas: [], soltos: ["sem leitura"], sobrescritas: [] };
const FICAM = ["Vostok/Spec em andamento", "Vostok/Cartão de spec em andamento", "Vostok/Link de documento", "Vostok/Item da ordem das specs", "Vostok/Item de tarefa que falta"];
const TROCADOS = ["Vostok/Item de navegação", "Vostok/Sidebar", "Vostok/Barra superior", "Vostok/Voltar", "Vostok/Pílula de filtro", "Vostok/Aba", "Vostok/Célula de ID e título", "Vostok/Tabela · cabeçalho", "Vostok/Tabela · célula", "Vostok/Progresso compacto", "Vostok/Linha de metadado", "Vostok/Cartão de tarefa", "Vostok/Cabeçalho de raia", "Vostok/Item da faixa de contagem", "Vostok/Navegação entre tarefas"];
const EXIGE = {
  "Vostok · Início": { StatCard: 4, Card: 1 },
  "Vostok · Projetos": { Tabs: 1, DataTable: 1, ProgressBar: 1 },
  "Vostok · Specs": { Tabs: 1, DataTable: 1, ProgressBar: 1 },
  "Vostok · Projeto": { DataTable: 1, ProgressBar: 1 },
  "Vostok · Spec · documento": { Tabs: 1, DescriptionList: 1, Button: 1 },
  "Vostok · Spec · plano": { Tabs: 1, DataTable: 1 },
  "Vostok · Quadro de tarefas": { Tabs: 1, CountStrip: 1, BoardColumn: 6, BoardCard: 2 },
  "Vostok · Documentos": { DataTable: 1 },
  "Vostok · Tarefa": { Tabs: 1, DescriptionList: 1, PagerNav: 1 },
  "Vostok · Configurações": { Button: 1 },
};
const VARIANTE = { "Vostok · Projetos": ["Tabs", "pill"], "Vostok · Specs": ["Tabs", "pill"], "Vostok · Quadro de tarefas": ["Tabs", "pill"], "Vostok · Spec · documento": ["Button", "danger"] };
const n = { locais_errados: 0, telas_faltando: 0, local_trocado_em_uso: 0, local_desconhecido: 0, vega_faltando: 0, variante_faltando: 0, slot_sidebar_errado: 0, slot_card_errado: 0, espaco_reservado_em_tela: 0, instancia_fora_da_vega: 0, soltos: 0, sobrescritas: 0, mapa_faltando: 0 };
const nomes = s.locais.map((l) => l.nome).sort();
console.log("locais em 59:379: " + nomes.join(", "));
if (nomes.join("|") !== [...FICAM].sort().join("|")) { n.locais_errados++; console.log("locais_errados " + nomes.join(", ")); }
for (const [nome, exige] of Object.entries(EXIGE)) {
  const t = s.telas.find((x) => x.nome === nome);
  if (!t) { n.telas_faltando++; console.log("tela_faltando " + nome); continue; }
  for (const [comp, min] of Object.entries({ Sidebar: 1, Topbar: 1, PageHeader: 1, ...exige })) if ((t.vega[comp] ?? 0) < min) { n.vega_faltando++; console.log("vega_faltando " + nome + " " + comp + " " + (t.vega[comp] ?? 0) + " de " + min); }
  for (const [loc, q] of Object.entries(t.local)) {
    if (TROCADOS.includes(loc)) { n.local_trocado_em_uso += q; console.log("local_trocado_em_uso " + nome + " " + loc + " " + q); }
    else if (!FICAM.includes(loc)) { n.local_desconhecido += q; console.log("local_desconhecido " + nome + " " + loc); }
  }
  const v = VARIANTE[nome];
  if (v && !(t.variantes[v[0]] ?? []).some((x) => x.includes(v[1]))) { n.variante_faltando++; console.log("variante_faltando " + nome + " " + v.join(" ")); }
  if (!t.slotSidebar.includes("Vostok/Spec em andamento")) { n.slot_sidebar_errado++; console.log("slot_sidebar_errado " + nome); }
  if (nome === "Vostok · Início" && !t.slotCard.includes("Vostok/Cartão de spec em andamento")) { n.slot_card_errado++; console.log("slot_card_errado " + nome); }
  if (t.espaco > 0) { n.espaco_reservado_em_tela += t.espaco; console.log("espaco_reservado_em_tela " + nome + " " + t.espaco); }
  if (t.outros > 0) { n.instancia_fora_da_vega += t.outros; console.log("instancia_fora_da_vega " + nome + " " + t.outros); }
}
const compacta = s.telas.some((t) => (t.variantes.ProgressBar ?? []).some((x) => x.includes("compact")));
if (!compacta) { n.variante_faltando++; console.log("variante_faltando ProgressBar compact"); }
n.soltos = s.soltos.length; for (const x of s.soltos.slice(0, 20)) console.log("solto " + x);
n.sobrescritas = s.sobrescritas.length; for (const x of s.sobrescritas.slice(0, 20)) console.log("sobrescrita " + x);
const doc = fs.readFileSync("docs/figma.md", "utf8");
const piloto = (doc.split(/^## Piloto do Vostok\s*$/m)[1] || "").split(/^## /m)[0];
for (const l of s.locais) if (!new RegExp("^\\| " + l.nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + " \\| " + l.id + " \\|", "m").test(piloto)) { n.mapa_faltando++; console.log("mapa_faltando " + l.nome); }
for (const t of TROCADOS) if (!piloto.includes("| " + t + " |")) { n.mapa_faltando++; console.log("mapa_faltando " + t); }
console.log("telas=" + s.telas.length);
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
verificar_retrato() {
node --input-type=module -e '
import fs from "node:fs";
const ARQ = "vostok/work/tasks/SPEC-009/figma/conferencia.json";
const conf = fs.existsSync(ARQ) ? JSON.parse(fs.readFileSync(ARQ, "utf8")) : { componentes: [] };
const NOMES = ["Button", "ProgressBar", "StatCard", "Tabs", "Sidebar", "Topbar", "PageHeader", "Card", "Autocomplete", "DataTable", "DescriptionList", "BoardColumn", "BoardCard", "CountStrip", "PagerNav", "FileIcon", "KanbanIcon"];
const retrato = JSON.parse(fs.readFileSync("docs/figma-retrato.json", "utf8"));
const doc = fs.readFileSync("docs/figma.md", "utf8");
const secao = (doc.split(/^## Componentes\s*$/m)[1] || "").split(/^## /m)[0];
const mapa = new Map(secao.split("\n").filter((l) => l.startsWith("| ")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim().replaceAll("`", ""))).map((c) => [c[0], c]));
const extras = conf.componentes.map((c) => c.name).filter((x) => !NOMES.includes(x));
const todos = [...NOMES, ...new Set(extras)];
const n = { faltando: 0, repetido: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0 };
let variantes = 0;
for (const nome of todos) {
  const achados = conf.componentes.filter((c) => c.name === nome);
  if (achados.length === 0) { n.faltando++; console.log("faltando " + nome); continue; }
  if (achados.length > 1) { n.repetido++; console.log("repetido " + nome); }
  const c = achados[0];
  const q = c.type === "COMPONENT_SET" ? c.variants.length : 1;
  variantes += q;
  n.sem_variavel += c.unbound ?? 0;
  if ((c.unbound ?? 0) > 0) console.log("sem_variavel " + nome + " " + c.unbound);
  const linha = mapa.get(nome);
  if (!linha || linha[2] !== c.id || linha[3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando " + nome); }
  const r = retrato.componentes.find((x) => x.nome === nome);
  if (!r || r.no !== c.id || r.variantes !== q || r.assinatura !== c.assinatura) { n.retrato_faltando++; console.log("retrato_faltando " + nome); }
}
console.log("espaco_reservado=" + (extras.join(", ") || "nenhum"));
console.log("componentes=" + todos.length);
console.log("variantes_total=" + variantes);
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) || todos.length !== 18 ? 1 : 0);
'
}
# evidência: figma-secao-vostok.txt
verificar_secao
# evidência: figma-conferencia.txt
verificar_retrato
pnpm exec prettier --check docs/figma.md docs/figma-retrato.json
```

Resultado esperado: código 0. `figma-secao-vostok.txt` com os 5 componentes locais, `telas=10` e zero em todas as contagens; `figma-conferencia.txt` com `componentes=18` (os 17 da spec e o espaço reservado dos slots) e zero em todas as contagens; o Prettier sem arquivo listado.

### Evidências

- `figma-secao-vostok.txt` (automática, da verificação)
  - Título: Piloto do Vostok montado com a Vega
  - Mostra: nas dez telas do piloto, os componentes locais trocados estão sem uso, cada tela usa a Sidebar, a Topbar, o PageHeader e os componentes novos da Vega, os slots recebem o conteúdo do Vostok, só os 5 blocos próprios ficam locais e nada tem cor solta ou estilo sobrescrito à mão.
  - Cobre: RF-15, RF-16, RF-17, RF-18, RF-19, RF-22, RF-26, RNF-05, CT-22
  - Onde olhar: a linha `locais em 59:379` no topo e as contagens no fim; antes delas, uma linha por diferença, com a tela e o componente.
  - Trecho: `telas=10`, `locais_errados=0`, `local_trocado_em_uso=0`, `vega_faltando=0`, `slot_sidebar_errado=0`, `espaco_reservado_em_tela=0`, `soltos=0`, `sobrescritas=0` e `mapa_faltando=0`.
  - Falha: se aparecer `local_trocado_em_uso=1` ou mais, alguma tela ainda usa um componente local trocado; `vega_faltando=1` aponta a tela sem o componente da Vega; `sobrescritas=1` ou mais quer dizer estilo mudado à mão numa instância.
  - Como: compara a leitura de volta da section Vostok com a tabela de troca da spec, os componentes esperados por tela e a seção `## Piloto do Vostok` do mapa.
- `figma-conferencia.txt` (automática, da verificação)
  - Título: Retrato dos componentes da 0.5.0 sem diferenças
  - Mostra: os 17 componentes criados ou alterados na versão e o espaço reservado dos slots estão no Figma ligados a variáveis, cada um com a linha em dia no mapa e o retrato igual à leitura do arquivo.
  - Cobre: RF-21, CT-21
  - Onde olhar: as linhas de contagem no fim; antes delas, uma linha por diferença, com o nome do componente.
  - Trecho: `componentes=18`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `retrato_faltando=1` ou mais, o retrato de algum componente não bate com o Figma; `faltando=1` aponta um componente que não foi lido de volta.
  - Como: compara a leitura de volta da página de componentes com `docs/figma.md` e `docs/figma-retrato.json`.
- `vostok-telas-figma.png` (manual): print da section "Vostok" (`59:378`) do arquivo "Vega", tirado com `get_screenshot` e anexado pelo agente.
  - Título: As dez telas do piloto com componentes da Vega
  - Mostra: as telas do painel do Vostok no Figma com a Sidebar e a Topbar da Vega, as tabelas, o quadro, as abas em pílula, a faixa de contagem e a navegação entre tarefas.
  - Cobre: RF-22, CT-15, CT-16, CT-17, CT-18, CT-19
  - Onde olhar: a Sidebar de cada tela, com o grupo "Em andamento" entre os itens e o rodapé; o quadro de tarefas, com as seis colunas.
  - Trecho: o grupo "Em andamento" na Sidebar, o status de conexão no fim da Topbar e o botão "Cancelar a spec" no tom de perigo.
  - Falha: se aparecer o espaço reservado cinza num slot, texto cortado ou elementos sobrepostos, a troca ficou incompleta.
- `vostok-locais-figma.png` (manual): print do frame "Componentes locais do Vostok" (`59:379`), tirado com `get_screenshot` e anexado pelo agente.
  - Título: Só os blocos próprios do Vostok ficam locais
  - Mostra: o frame dos componentes locais com só os cinco blocos próprios do fluxo do Vostok.
  - Cobre: RF-22, CT-22
  - Onde olhar: o frame inteiro, sem espaço vazio deixado pelos componentes apagados.
  - Trecho: os blocos "Spec em andamento", "Cartão de spec em andamento", "Link de documento", "Item da ordem das specs" e "Item de tarefa que falta".
  - Falha: se aparecer a Sidebar, a barra superior, a tabela ou outro componente local trocado, a limpeza do frame ficou incompleta.
