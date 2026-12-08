# TASK-02: ProgressBar com tom de sucesso e formato compacto

Parte do Figma da TASK-02, movida para o lote da TASK-14 por decisão do usuário (conector do Figma no limite). O código da tarefa já está feito.

## Ler

- `docs/figma.md` (linha `| ProgressBar | 3 | 32:213 | em dia |`) e `docs/figma-retrato.json` (entrada `ProgressBar`)
- `vostok/work/tasks/SPEC-009/TASK-01/execucao.md` (passos 5 a 8: regras do Figma, script de leitura de volta e atualização do retrato no lugar, que esta tarefa reaproveita)

## Mudar

- `docs/figma.md` (alterar): a linha `ProgressBar` passa a apontar o nó do conjunto novo (RF-21).
- `docs/figma-retrato.json` (alterar): entrada `ProgressBar` com o nó do conjunto, 4 variantes, a assinatura nova e `gerado_em` do dia (RF-21).
- `vostok/work/tasks/SPEC-009/figma/progress-bar.json` (criar): leitura de volta do conjunto `ProgressBar` no Figma, lida pela Verificação (RF-21).

## Passos

Nota: no passo 2 da tarefa, as props `tone` e `size` ficam em JSDoc de bloco, com as uniões escritas numa linha cada, porque a Verificação do Figma as lê.

5. Figma (ler): siga o passo 5 da TASK-01 (`vostok/work/tasks/SPEC-009/TASK-01/execucao.md`): skills `figma-use` e `figma-generate-library`, uma chamada `use_figma` por passo, página `0:1`. O `ProgressBar` é hoje o `COMPONENT` simples `32:213` (320 × 33), na seção "Lote 3", em `x` 80 e `y` 1062, com o auto-layout vertical, o frame `bar` (altura ligada a uma variável, com o frame `fill` de 192 px preenchido por `color/primary`) e o texto `valueText` (`60%`). O próximo nó da seção, `Disclosure`, começa em `y` 1175.

6. Figma, conjunto `ProgressBar` (criar a partir do componente), num único script:
   - Dê ao `32:213` o nome `tone=primary, size=default` e apague a descrição dele (`description = ""`).
   - Faça 3 clones, anexados à mesma seção, com os nomes `tone=success, size=default`, `tone=primary, size=compact` e `tone=success, size=compact`.
   - Nos dois `tone=success`: preenchimento do `fill` ligado a `color/success`.
   - Nos dois `size=compact`: o componente passa a `layoutMode = "HORIZONTAL"`, com `counterAxisAlignItems = "CENTER"` e o `itemSpacing` ligado à variável `space/2`; a `bar` fica com `layoutGrow = 1` e a altura ligada à variável `space/1`; o `valueText` fica com o texto `3/5` e o `fill` com 60% da largura da `bar` (igual ao padrão).
   - Junte os 4 com `figma.combineAsVariants([...], <seção "Lote 3">)`, dê o nome `ProgressBar`, zere o raio (`cornerRadius = 0`, KNW-002), esvazie `fills` e `strokes` do conjunto e grave a descrição `@ishtar-sink/vega · ProgressBar` e, na linha seguinte, `src/progress-bar/`.
   - Posição: dentro do conjunto, as variantes em linha, com `y` 0 e `x` 0, 360, 720 e 1080, na ordem acima; o conjunto em `x` 80 e `y` 1062, com `resizeWithoutConstraints(1400, <maior altura das variantes>)`. Confira que a base do conjunto fica acima de `y` 1175 (o `Disclosure`); se não ficar, **pare** e avise.
   - Devolva o id do conjunto e os ids das 4 variantes.
   Depois, tire `get_screenshot` do conjunto e compare com o print `progresso-tom-compacto-360.png`; corrija a diferença. Confira: o script devolve 4 variantes.

7. `vostok/work/tasks/SPEC-009/figma/progress-bar.json` (criar): rode com `use_figma` o script do passo 7 da TASK-01, trocando só a primeira linha por `const NOME = "ProgressBar";`, e grave o objeto devolvido, sem edição, nesse caminho. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/progress-bar.json"); console.log(c.name, c.type, c.variants.length, c.unbound)'` imprime `ProgressBar COMPONENT_SET 4 0`.

8. `docs/figma.md` (alterar): na linha `| ProgressBar | 3 | 32:213 | em dia |`, troque só o nó pelo `id` de `progress-bar.json`, sem crases; não mude as outras linhas. Confira: `grep -E '^\| ProgressBar \| 3 \| ' docs/figma.md` imprime a linha com o id do conjunto.

9. `docs/figma-retrato.json` (alterar): rode o comando `node` do passo 8 da TASK-01, trocando `button.json` por `progress-bar.json` (atualiza a entrada no lugar). Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "ProgressBar").variantes)'` imprime `4`.

10. Verificação (rodar): rode o bloco inteiro; com alguma contagem maior que 0, corrija no Figma, no mapa ou no retrato e repita os passos 7 a 9. Confira: código 0.

11. Evidência manual (gerar): tire `get_screenshot` do conjunto `ProgressBar` e anexe a imagem como `progresso-figma.png`. Confira: a imagem mostra as 4 variantes.

## Verificação

Rótulo e chamada na tarefa original: `# evidência: figma-progresso.txt` seguido da linha `verificar_figma`. A função e o prettier do retrato:

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const ler = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "");
const uniao = (arquivo, re) => { const m = re.exec(ler(arquivo)); return m ? m[1].split("|").map((s) => s.trim().replace(/^\x27|\x27$/g, "")).filter(Boolean) : []; };
const ALVOS = [{
  nome: "ProgressBar", pasta: "progress-bar", lote: "3", arquivo: "vostok/work/tasks/SPEC-009/figma/progress-bar.json",
  eixos: { tone: uniao("src/progress-bar/progress-bar.tsx", /tone\?:([^;]+);/), size: uniao("src/progress-bar/progress-bar.tsx", /size\?:([^;]+);/) },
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
# evidência: figma-progresso.txt
verificar_figma
```

Comando de prettier que incluía o retrato (na tarefa, depois da mudança, fica só `src/progress-bar`): `pnpm exec prettier --check src/progress-bar docs/figma-retrato.json`

Resultado esperado da parte do Figma: a checagem do Figma imprime `ProgressBar variantes=4`, `faltando=0`, `variantes_diferentes=0`, `propriedades_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

## Evidências

- `figma-progresso.txt` (automática, da verificação)
  - Título: ProgressBar no Figma com tom e formato, mapa e retrato
  - Mostra: a barra de progresso virou no Figma um conjunto com as quatro combinações de tom e formato do código, ligado a variáveis, e o mapa e o retrato apontam o conjunto.
  - Cobre: RF-03, RF-04, RF-21
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `ProgressBar variantes=4`, `faltando=0`, `variantes_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o conjunto não foi lido de volta ou ainda é um componente simples; se aparecer `mapa_faltando=1`, o mapa ainda aponta o nó antigo; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com as uniões `tone` e `size` do código, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `progresso-figma.png` (manual): print do conjunto `ProgressBar` na seção "Lote 3" do arquivo "Vega", tirado com `get_screenshot` (node-id do conjunto) e anexado pelo agente.
  - Título: ProgressBar no Figma com as quatro variantes
  - Mostra: a barra de progresso no Figma com os tons primário e de sucesso, no formato padrão e no compacto.
  - Cobre: RF-03, RF-04, RF-21
  - Onde olhar: as quatro variantes em linha, comparadas com o print `progresso-tom-compacto-360.png`.
  - Trecho: as variantes `tone=success` em verde e as `size=compact` finas, com o texto ao lado.
  - Falha: menos de quatro variantes, a de sucesso em roxo ou a compacta com o texto embaixo.

## Concluída quando

- [ ] O `ProgressBar` no arquivo "Vega" do Figma é um conjunto com as quatro combinações de tom e formato, ligado a variáveis, e o mapa e o retrato apontam o conjunto (RF-21).

  > Como comprovar: em `figma-progresso.txt`, ver `ProgressBar variantes=4`, `variantes_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `progresso-figma.png` e conferir as quatro variantes.

Também do Figma, citados em outros critérios da tarefa: RF-03 e RF-04 (a parte do Figma do tom e do formato).
