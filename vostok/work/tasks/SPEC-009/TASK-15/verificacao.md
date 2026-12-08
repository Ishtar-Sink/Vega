### Baseline

- `grep '^| ' docs/figma.md`
- `pnpm exec prettier --check docs/figma-retrato.json docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): a assinatura de `Card` muda com o slot, e a entrada `Autocomplete` passa de 5 para 10 variantes, com a assinatura nova

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const PASTA = "vostok/work/tasks/SPEC-009/figma/";
const ALVOS = [
  { arquivo: "card.json", nome: "Card", tipo: "COMPONENT_SET", descricao: "@ishtar-sink/vega · Card\nsrc/card/", eixos: { tone: ["default", "primary", "accent", "success", "warning", "danger", "info"] }, props: ["conteudo:TEXT", "showText:BOOLEAN", "slot:BOOLEAN", "content:INSTANCE_SWAP"], teste: { texto: false, slot: true, filhos: 4, dentro: true, padrao: "SlotPlaceholder", soltos: 0 } },
  { arquivo: "autocomplete.json", nome: "Autocomplete", tipo: "COMPONENT_SET", descricao: "@ishtar-sink/vega · Autocomplete\nsrc/autocomplete/", eixos: { state: ["default", "hover", "focus", "disabled", "error"], multiple: ["false", "true"] }, props: [], teste: { pilulas: 2, valores: "Backend, Frontend", soltos: 0 } },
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
test "$(grep -c 'Componentes com slot: .*Card' docs/figma.md)" = 1
# evidência: figma-card-autocomplete.txt
verificar_figma
```

Resultado esperado: todos com código 0; a checagem do Figma imprime `Card: variantes=7` com `"slot":true` e `"filhos":4`, `Autocomplete: variantes=10` com `"pilulas":2`, e `faltando=0`, `eixos_diferentes=0`, `props_faltando=0`, `descricao_errada=0`, `sem_variavel=0`, `teste_errado=0`, `mapa_faltando=0` e `retrato_faltando=0`.

### Evidências

- `figma-card-autocomplete.txt` (automática, da verificação)
  - Título: Cartão com conteúdo livre e busca com seleção múltipla
  - Mostra: no arquivo "Vega", o cartão recebe um conteúdo livre com ID, título, selo e barra de progresso no lugar do texto, e o campo de busca tem a variante de seleção múltipla com dois valores escolhidos; tudo sem valor solto, com o mapa e o retrato em dia.
  - Cobre: RF-19, RF-20, RF-21, CT-19, CT-20
  - Onde olhar: as linhas `Card: variantes=7 teste=...` e `Autocomplete: variantes=10 teste=...` e as contagens no fim do log.
  - Trecho: `"padrao":"SlotPlaceholder"`, `"slot":true`, `"filhos":4`, `"dentro":true`, `"pilulas":2`, `"valores":"Backend, Frontend"`, `eixos_diferentes=0`, `teste_errado=0` e `retrato_faltando=0`.
  - Falha: se aparecer `"dentro":false`, o conteúdo do slot sai da borda do cartão; se aparecer `eixos_diferentes=1`, o campo de busca não tem as variantes `multiple`; se aparecer `props_faltando=1`, falta a propriedade do slot ou a do texto.
  - Como: compara as leituras de volta do Figma (eixos, propriedades, instância de teste, valores soltos e assinatura) com o esperado, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `card-figma.png` (manual): print de uma instância temporária do Card no arquivo "Vega", com o slot ligado e um conteúdo com ID, título, `Badge` e `ProgressBar`, tirado com `get_screenshot` e anexado pelo agente.
  - Título: Cartão do Figma com conteúdo livre
  - Mostra: o cartão do Figma com o ID, o título, o selo e a barra de progresso dentro da borda, no lugar do texto padrão.
  - Cobre: RF-19, CT-19
  - Onde olhar: o interior do cartão.
  - Trecho: `SPEC-001`, `Catálogo`, o selo e a barra de progresso dentro do cartão.
  - Falha: o texto "Conteúdo do cartão" ainda visível, o conteúdo fora da borda ou o retângulo tracejado do espaço reservado no lugar do conteúdo.
- `autocomplete-figma.png` (manual): print de uma instância temporária do Autocomplete no arquivo "Vega", com `multiple=true`, tirado com `get_screenshot` e anexado pelo agente.
  - Título: Busca do Figma com dois valores escolhidos
  - Mostra: o campo de busca do Figma na variante de seleção múltipla, com as pílulas dos valores escolhidos abaixo do campo.
  - Cobre: RF-20, CT-20
  - Onde olhar: abaixo do campo de busca.
  - Trecho: as pílulas `Backend` e `Frontend`, cada uma com o `×`.
  - Falha: nenhuma pílula, pílulas por cima do campo ou sem o tom primário.
