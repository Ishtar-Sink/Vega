# TASK-12: Faixa de contagem

## Ler

- `docs/figma.md` (tabela `## Componentes`) e `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-009/TASK-11/execucao.md` (passos 6 a 10: seção `Lote 6`, script de leitura com `props`, mapa e retrato, que esta tarefa reaproveita)
- `vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md` (passos 13 e 15: script de leitura e inserção no retrato, citados pela TASK-11)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução CSS → variáveis do Figma)

## Mudar

- `docs/figma.md` (alterar): linha `| CountStrip | 6 | <nó> | em dia |` no fim da tabela `## Componentes` (RF-21).
- `docs/figma-retrato.json` (alterar): entrada do `CountStrip` em `componentes` e `gerado_em` do dia (RF-21).
- `vostok/work/tasks/SPEC-009/figma/count-strip.json` (criar): leitura de volta do componente no Figma, com `unbound`, `props` e a assinatura, lida pela Verificação (RF-21).

## Passos

6. Figma (ler): siga o passo 6 da TASK-11 (`vostok/work/tasks/SPEC-009/TASK-11/execucao.md`): skills `figma-use` e `figma-generate-library`, página `0:1` e seção `Lote 6`, criada em `x = 14449`, `y = 0` se ainda não existir.

7. Figma, seção `Lote 6` (criar o componente `CountStrip`): à direita do último nó da seção, com 80 de folga (ou em `x = 40`, `y = 40` com a seção vazia), sem sobrepor nada, monte um `COMPONENT` simples (sem eixo de variante) em auto-layout horizontal, com largura e altura pelo conteúdo, traduzindo o CSS do passo 4 pela tabela do passo 5 da TASK-12 da SPEC-005: preenchimento `color/surface`, traço `color/border` de largura 1, raio `radius/md`, efeito `shadow-sm`, padding `space/1` e gap `space/1`. Dentro, 6 itens `item 1` a `item 6`, cada um em auto-layout horizontal com altura fixa 32 (`min-height: var(--s8)`), padding horizontal `space/3`, gap `space/2`, raio `radius/sm` e sem preenchimento, com dois textos: `label` (estilo `body/sm`, cor `color/text-muted`) e `count` (estilo `body-strong/sm`, cor `color/text`). Textos padrão: `Em execução` 3, `Para conferir` 1, `Bloqueadas` 0, `Concluídas` 12, `Item 5` 0 e `Item 6` 0. Crie no componente as 18 propriedades, ligadas por `componentPropertyReferences`: BOOLEAN `mostrar item 1` a `mostrar item 6` (visibilidade de cada item; `true` nos 4 primeiros e `false` no 5 e no 6), TEXT `rótulo 1` a `rótulo 6` (o `label` de cada item) e TEXT `contagem 1` a `contagem 6` (o `count` de cada item). Grave a descrição com as duas linhas `@ishtar-sink/vega · CountStrip` e `src/count-strip/`. Ajuste a seção para conter o componente com 40 de folga. Tire `get_screenshot` do componente e compare com o print `count-strip-360.png`; corrija a diferença. Confira: `get_metadata` da seção lista `CountStrip`.

8. `vostok/work/tasks/SPEC-009/figma/count-strip.json` (criar): rode com `use_figma` o script do passo 8 da TASK-11 (o do passo 13 da TASK-07 da SPEC-007 com o campo `props`), com a primeira linha `const NOME = "CountStrip";`, e grave o objeto devolvido, sem edição, nesse caminho. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/count-strip.json"); console.log(c.name, c.type, c.unbound, c.props.length, c.assinatura)'` imprime `CountStrip COMPONENT 0 18` e a assinatura.

9. `docs/figma.md` (alterar): acrescente, logo depois da última linha da tabela de `## Componentes`, a linha `| CountStrip | 6 | <id> | em dia |`, com o `id` de `count-strip.json`, sem crases. Não mude as outras linhas. Confira: `grep -c '^| CountStrip | 6 | ' docs/figma.md` imprime `1`.

10. `docs/figma-retrato.json` (alterar): rode o comando `node` do passo 15 da TASK-07 da SPEC-007 trocando `vostok/work/tasks/SPEC-007/figma/bar-chart.json` por `vostok/work/tasks/SPEC-009/figma/count-strip.json`. Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "CountStrip").variantes)'` imprime `1`.

11. Verificação (rodar): rode o bloco inteiro; com `faltando`, `variantes_diferentes`, `props_diferentes`, `descricao_errada`, `sem_variavel` maior que 0, `mapa_faltando` ou `retrato_faltando`, corrija no Figma ou nos documentos e repita os passos 8 a 10. Confira: código 0.

12. Evidência manual (gerar): tire `get_screenshot` do componente `CountStrip` e anexe a imagem como `count-strip-figma.png`. Confira: a imagem mostra a faixa com 4 itens, um deles com 0.

## Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "CountStrip";
const PASTA = "count-strip";
const LEITURA = "vostok/work/tasks/SPEC-009/figma/count-strip.json";
const EIXOS = {};
const PROPS = ["mostrar item 1:BOOLEAN", "mostrar item 2:BOOLEAN", "mostrar item 3:BOOLEAN", "mostrar item 4:BOOLEAN", "mostrar item 5:BOOLEAN", "mostrar item 6:BOOLEAN", "rótulo 1:TEXT", "rótulo 2:TEXT", "rótulo 3:TEXT", "rótulo 4:TEXT", "rótulo 5:TEXT", "rótulo 6:TEXT", "contagem 1:TEXT", "contagem 2:TEXT", "contagem 3:TEXT", "contagem 4:TEXT", "contagem 5:TEXT", "contagem 6:TEXT"];
const ler = (f) => fs.readFileSync(f, "utf8");
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const n = { faltando: 0, variantes_diferentes: 0, props_diferentes: 0, descricao_errada: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0 };
const c = fs.existsSync(LEITURA) ? JSON.parse(ler(LEITURA)) : null;
const tipo = Object.keys(EIXOS).length > 0 ? "COMPONENT_SET" : "COMPONENT";
if (!c || c.name !== NOME || c.type !== tipo) { n.faltando++; console.log("faltando " + NOME); }
else {
  const eixosOk = igual(Object.keys(c.variantAxes ?? {}), Object.keys(EIXOS)) && Object.keys(EIXOS).every((e) => igual(c.variantAxes[e], EIXOS[e]));
  const esperadas = Object.values(EIXOS).reduce((t, v) => t * v.length, tipo === "COMPONENT" ? 0 : 1);
  if (!eixosOk || c.variants.length !== esperadas) { n.variantes_diferentes++; console.log("variantes_diferentes " + NOME + ": " + c.variants.join(" | ")); }
  console.log("variantes=" + c.variants.length);
  if (!igual(c.props ?? [], PROPS)) { n.props_diferentes++; console.log("props_diferentes " + NOME + ": " + (c.props ?? []).join(" | ")); }
  console.log("props=" + (c.props ?? []).length);
  if ((c.description ?? "").trim() !== "@ishtar-sink/vega · " + NOME + "\nsrc/" + PASTA + "/") { n.descricao_errada++; console.log("descricao_errada " + NOME); }
  n.sem_variavel += c.unbound ?? 1;
  const linha = ler("docs/figma.md").split("\n").find((l) => l.startsWith("| " + NOME + " |"));
  const cel = linha ? linha.split("|").slice(1, -1).map((x) => x.trim()) : [];
  if (cel[1] !== "6" || cel[2] !== c.id || cel[3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando " + NOME); }
  const lista = JSON.parse(ler("docs/figma-retrato.json")).componentes;
  const i = lista.findIndex((x) => x.nome === NOME);
  const r = lista[i];
  const vizinhosOk = i >= 0 && (i === 0 || lista[i - 1].nome.localeCompare(NOME) < 0) && (i === lista.length - 1 || lista[i + 1].nome.localeCompare(NOME) > 0);
  if (!r || r.no !== c.id || r.variantes !== (c.variants.length || 1) || r.assinatura !== c.assinatura || !vizinhosOk) { n.retrato_faltando++; console.log("retrato_faltando " + NOME); }
}
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: figma-count-strip.txt
verificar_figma
```

## Evidências

- `figma-count-strip.txt` (automática, da verificação)
  - Título: CountStrip no Figma com seis itens configuráveis
  - Mostra: o componente CountStrip está no arquivo "Vega" com seis itens, cada um com visibilidade, rótulo e contagem próprios, a descrição com o pacote e a pasta, tudo ligado a variáveis, e está no mapa e no retrato.
  - Cobre: RF-21
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `props=18`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o componente não foi lido de volta; se aparecer `props_diferentes=1`, faltam propriedades no Figma; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com as propriedades esperadas, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `count-strip-figma.png` (manual): print do componente `CountStrip` na seção `Lote 6` do arquivo "Vega", tirado com `get_screenshot` (node-id do componente) e anexado pelo agente.
  - Título: CountStrip no Figma igual ao código
  - Mostra: a faixa de contagem no Figma com quatro itens visíveis, um deles com contagem zero, no mesmo desenho do código.
  - Cobre: RF-21
  - Onde olhar: a faixa inteira, comparada com o print `count-strip-360.png`.
  - Trecho: os itens `Em execução 3`, `Para conferir 1`, `Bloqueadas 0` e `Concluídas 12`.
  - Falha: menos de quatro itens visíveis, o item de contagem zero sem o número ou a faixa sem borda.

## Concluída quando

- [ ] O `CountStrip` está no arquivo "Vega" do Figma com seis itens configuráveis por visibilidade, rótulo e contagem, cores ligadas às variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-21).

  > Como comprovar: em `figma-count-strip.txt`, ver `props=18`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `count-strip-figma.png` e conferir os quatro itens visíveis.
