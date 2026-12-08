# TASK-03: Cartão de número em destaque

Parte do Figma movida para o lote da TASK-14 (copiada sem resumo do texto original da tarefa).

## Ler

- `docs/figma.md` (linha `| StatCard | 5 | 46:354 | em dia |`) e `docs/figma-retrato.json` (entrada `StatCard`)
- `vostok/work/tasks/SPEC-009/TASK-01/execucao.md` (passos 5 a 8: regras do Figma, script de leitura de volta e atualização do retrato no lugar, que esta tarefa reaproveita)

## Mudar

- `docs/figma.md` (alterar): a linha `StatCard` passa a apontar o nó do conjunto novo (RF-21).
- `docs/figma-retrato.json` (alterar): entrada `StatCard` com o nó do conjunto, 2 variantes, a assinatura nova e `gerado_em` do dia (RF-21).
- `vostok/work/tasks/SPEC-009/figma/stat-card.json` (criar): leitura de volta do conjunto `StatCard` no Figma, lida pela Verificação (RF-21).

## Passos

6. Figma (ler): siga o passo 5 da TASK-01 (`vostok/work/tasks/SPEC-009/TASK-01/execucao.md`): skills `figma-use` e `figma-generate-library`, uma chamada `use_figma` por passo, página `0:1`. O `StatCard` é hoje o `COMPONENT` simples `46:354` (280 × 173), na seção "Gráficos", em `x` 864 e `y` 40, com auto-layout vertical, preenchimento `color/surface`, traço `color/border`, raio `radius/lg`, os textos `Rótulo` e `Valor`, o frame `Variação` e a instância `Sparkline`. À direita dele, o `BarChart` começa em `x` 1224; abaixo dele, até `y` 680 (fim da seção), não há nó entre `x` 864 e 1144.

7. Figma, conjunto `StatCard` (criar a partir do componente), num único script:
   - Dê ao `46:354` o nome `highlight=false` e apague a descrição dele (`description = ""`).
   - Faça 1 clone, anexado à mesma seção, com o nome `highlight=true`, o preenchimento ligado a `color/primary-soft` e o traço ligado a `color/primary`; o resto fica igual.
   - Junte os 2 com `figma.combineAsVariants([...], <seção "Gráficos">)`, dê o nome `StatCard`, zere o raio (`cornerRadius = 0`, KNW-002), esvazie `fills` e `strokes` do conjunto e grave a descrição `@ishtar-sink/vega · StatCard` e, na linha seguinte, `src/stat-card/`.
   - Posição: dentro do conjunto, `highlight=false` em `x` 0 e `y` 0 e `highlight=true` em `x` 0 e `y` 213 (173 + 40); o conjunto em `x` 864 e `y` 40, com `resizeWithoutConstraints(280, 386)`.
   - Devolva o id do conjunto e os ids das 2 variantes.
   Depois, tire `get_screenshot` do conjunto e compare com o print `cartao-destaque-360.png`; corrija a diferença. Confira: o script devolve 2 variantes.

8. `vostok/work/tasks/SPEC-009/figma/stat-card.json` (criar): rode com `use_figma` o script do passo 7 da TASK-01, trocando só a primeira linha por `const NOME = "StatCard";`, e grave o objeto devolvido, sem edição, nesse caminho. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/stat-card.json"); console.log(c.name, c.type, c.variants.length, c.unbound)'` imprime `StatCard COMPONENT_SET 2 0`.

9. `docs/figma.md` (alterar): na linha `| StatCard | 5 | 46:354 | em dia |`, troque só o nó pelo `id` de `stat-card.json`, sem crases; não mude as outras linhas. Confira: `grep -E '^\| StatCard \| 5 \| ' docs/figma.md` imprime a linha com o id do conjunto.

10. `docs/figma-retrato.json` (alterar): rode o comando `node` do passo 8 da TASK-01, trocando `button.json` por `stat-card.json` (atualiza a entrada no lugar). Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "StatCard").variantes)'` imprime `2`.

11. Verificação (rodar): rode o bloco inteiro; com alguma contagem maior que 0, corrija no Figma, no mapa ou no retrato e repita os passos 8 a 10. Confira: código 0.

12. Evidência manual (gerar): tire `get_screenshot` do conjunto `StatCard` e anexe a imagem como `cartao-destaque-figma.png`. Confira: a imagem mostra o cartão comum e o em destaque.

## Verificação

Comandos de Baseline do Figma (a subseção Baseline da tarefa não muda):

- `grep -E '^\| StatCard \|' docs/figma.md` (muda): o nó passa de `46:354` (componente simples) para o id do conjunto de variantes.
- `node -e 'const c = require("./docs/figma-retrato.json").componentes.find((x) => x.nome === "StatCard"); console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): a entrada `StatCard` passa a apontar o conjunto, com 2 variantes e outra assinatura.

Função e chamada, com os rótulos:

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const ler = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "");
const ALVOS = [{
  nome: "StatCard", pasta: "stat-card", lote: "5", arquivo: "vostok/work/tasks/SPEC-009/figma/stat-card.json",
  eixos: { highlight: /highlight\?:\s*boolean;/.test(ler("src/stat-card/stat-card.types.ts")) ? ["false", "true"] : [] },
  props: {},
}];
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const n = { faltando: 0, variantes_diferentes: 0, propriedades_diferentes: 0, descricao_errada: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0 };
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
  if (!eixosOk || !igual(esperadas, reais)) { n.variantes_diferentes++; console.log("variantes_diferentes " + a.nome + ": no código " + esperadas.join(" | ") + "; no Figma " + reais.join(" | ")); }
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
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: figma-cartao-destaque.txt
verificar_figma
```

Prettier da tarefa trazia também `docs/figma-retrato.json` (`pnpm exec prettier --check src/stat-card docs/figma-retrato.json`).

Resultado esperado do Figma: a checagem imprime `StatCard variantes=2`, `faltando=0`, `variantes_diferentes=0`, `propriedades_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

## Evidências

- `figma-cartao-destaque.txt` (automática, da verificação)
  - Título: StatCard no Figma com destaque, no mapa e no retrato
  - Mostra: o cartão de número virou no Figma um conjunto com a variante comum e a em destaque, ligado a variáveis, e o mapa e o retrato apontam o conjunto.
  - Cobre: RF-05, RF-21
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `StatCard variantes=2`, `faltando=0`, `variantes_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o conjunto não foi lido de volta ou ainda é um componente simples; se aparecer `mapa_faltando=1`, o mapa ainda aponta o nó antigo; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com a prop `highlight` do código, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `cartao-destaque-figma.png` (manual): print do conjunto `StatCard` na seção "Gráficos" do arquivo "Vega", tirado com `get_screenshot` (node-id do conjunto) e anexado pelo agente.
  - Título: StatCard no Figma com o cartão em destaque
  - Mostra: o cartão de número no Figma nas variantes comum e em destaque, uma abaixo da outra.
  - Cobre: RF-05, RF-21
  - Onde olhar: a variante de baixo, comparada com o primeiro cartão do print `cartao-destaque-360.png`.
  - Trecho: a variante `highlight=true` com fundo lilás e borda roxa.
  - Falha: uma só variante, o destaque igual ao comum ou o conjunto sobreposto ao `BarChart`.

## Concluída quando

- [ ] O `StatCard` no arquivo "Vega" do Figma é um conjunto com a variante comum e a em destaque, ligado a variáveis, e o mapa e o retrato apontam o conjunto (RF-21).

  > Como comprovar: em `figma-cartao-destaque.txt`, ver `StatCard variantes=2`, `variantes_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `cartao-destaque-figma.png` e conferir as duas variantes.
