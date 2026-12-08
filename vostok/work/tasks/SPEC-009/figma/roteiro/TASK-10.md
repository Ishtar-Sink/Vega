# TASK-10: BoardColumn (coluna de quadro)

Parte do Figma movida para o lote da TASK-14 (copiada sem resumo do texto original da tarefa). O print `board-column-360.png`, gerado no terminal, fica na tarefa.

## Ler

- `docs/figma.md` (seção `## Componentes`) e `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-009/TASK-08/execucao.md` (passos 7 a 12: seção `Lote 6`, leitura de volta, mapa e retrato, que esta tarefa repete com outro nome) e `vostok/work/tasks/SPEC-009/TASK-11/execucao.md` (passos 6, 8 e 10: seção, script de leitura com `props` e retrato)
- `vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md` (passos 12 e 13: conjunto de variantes com `combineAsVariants`, raio zerado e script de leitura de volta com `variantAxes`)

## Mudar

- `docs/figma.md` (alterar): linha `| BoardColumn | 6 | <nó> | em dia |` no fim da tabela `## Componentes` (RF-21).
- `docs/figma-retrato.json` (alterar): entrada do `BoardColumn` em `componentes` e `gerado_em` do dia (RF-21).
- `vostok/work/tasks/SPEC-009/figma/board-column.json` (criar): leitura de volta do conjunto no Figma, lida pela Verificação (RF-21, RNF-05).

## Passos

7. Figma (ler e seção): siga os passos 7 e 8 de `vostok/work/tasks/SPEC-009/TASK-08/execucao.md` (skills `figma-use` e `figma-generate-library`, página `0:1`, seção `Lote 6` conferida ou criada). Confira: a seção `Lote 6` existe e as variáveis `color/surface`, `color/surface-muted`, `color/text`, `color/text-muted`, `color/text-faint`, `color/primary`, `color/accent`, `color/success`, `color/warning`, `color/danger`, `color/info`, `space/0_5`, `space/2`, `space/3`, `space/4`, `radius/lg` e `radius/pill` e os estilos `body-strong/md`, `body-strong/xs` e `body/sm` existem.

8. Figma, seção `Lote 6` (criar o conjunto `BoardColumn`): à direita do último nó da seção, com 80 de distância, monte 7 variantes nomeadas `tone=<valor>`, na ordem `primary`, `accent`, `success`, `warning`, `danger`, `info` e `neutral`, com a tradução `var(--<cor>)` → `color/<cor>`, `var(--s<N>)` → `space/<N>`, `calc(var(--space) / 2)` → `space/0_5`, `var(--radius-<chave>)` → `radius/<chave>`, texto `md` semibold → `body-strong/md`, `xs` semibold → `body-strong/xs`, `sm` → `body/sm`; cor pelo `setBoundVariableForPaint`, padding, gap e raio pelo `setBoundVariable`, texto pelo `textStyleId`.
   - Cada variante é um `COMPONENT` com auto-layout vertical, largura fixa 280, altura ajustada ao conteúdo, padding `space/4`, gap `space/3`, preenchimento `color/surface-muted` e raio `radius/lg` nos quatro cantos.
   - Filho `cabeçalho`: auto-layout horizontal, largura preenchendo, gap `space/2`, alinhamento ao centro, com a elipse `ponto` de 8 × 8 (preenchimento `color/<tom>`; em `neutral`, `color/text-faint`), o texto `título` com `Coluna` (`body-strong/md`, `color/text`, `layoutGrow = 1`) e o frame `contagem` (auto-layout horizontal, padding `space/0_5` em cima e embaixo e `space/2` nas laterais, raio `radius/pill`, preenchimento `color/surface`) com o texto `3` (`body-strong/xs`, `color/text`).
   - Filho `vazio`: o texto `Nenhuma` (`body/sm`, `color/text-muted`).
   - Junte com `figma.combineAsVariants`, dê o nome `BoardColumn` e zere o raio do conjunto (`cornerRadius = 0`, KNW-002). No conjunto, com `addComponentProperty`, crie a propriedade de texto `título` (padrão `Coluna`) e as booleanas `contagem` (padrão verdadeiro) e `vazio` (padrão falso); em cada variante, ligue por `componentPropertyReferences` o texto `título` (`characters`), o frame `contagem` (`visible`) e o texto `Nenhuma` (`visible`).
   - Descrição do conjunto com exatamente duas linhas: `@ishtar-sink/vega · BoardColumn` e `src/board-column/`.
   - Tire `get_screenshot` do conjunto e compare com o print `board-column-360.png`; corrija a diferença.
   Confira: `get_metadata` da seção `Lote 6` lista `BoardColumn` com 7 filhos.

9. `vostok/work/tasks/SPEC-009/figma/board-column.json` (criar): rode o passo 10 de `vostok/work/tasks/SPEC-009/TASK-08/execucao.md` com `const NOME = "BoardColumn";` e grave o objeto devolvido, sem edição, nesse caminho. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/board-column.json"); console.log(c.name, c.type, c.variants.length, c.unbound, c.props.length, c.assinatura)'` imprime `BoardColumn COMPONENT_SET 7 0 3` e a assinatura de 8 caracteres hexadecimais.

10. `docs/figma.md` (alterar): acrescente, logo depois da última linha da tabela de `## Componentes` (a última linha que começa com `| ` antes de `## Do Figma para o código`), a linha `| BoardColumn | 6 | <id> | em dia |`, com o `id` de `board-column.json`, sem crases. Não mude as outras linhas. Confira: `grep -c '^| BoardColumn | 6 | ' docs/figma.md` imprime `1`.

11. `docs/figma-retrato.json` (alterar): rode o comando do passo 12 de `vostok/work/tasks/SPEC-009/TASK-08/execucao.md` trocando `data-table.json` por `board-column.json`. Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "BoardColumn").variantes)'` imprime `7`.

12. Verificação (rodar): rode o bloco inteiro. Se aparecer `faltando`, `variantes_diferentes`, `props_diferentes`, `descricao_errada`, `mapa_faltando` ou `retrato_faltando`, corrija no Figma ou nos documentos e repita os passos 9 a 11; com `sem_variavel` maior que 0, ligue o valor solto e repita o passo 9. Confira: código 0.

13. Evidência manual (gerar): tire `get_screenshot` do conjunto `BoardColumn` e anexe a imagem como `board-column-figma.png`. Confira: a imagem mostra as 7 variantes, com o ponto de cada tom.

## Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "BoardColumn";
const PASTA = "board-column";
const LEITURA = "vostok/work/tasks/SPEC-009/figma/board-column.json";
const EIXOS = { tone: ["primary", "accent", "success", "warning", "danger", "info", "neutral"] };
const PROPS = ["título:TEXT", "contagem:BOOLEAN", "vazio:BOOLEAN"];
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
# evidência: figma-board-column.txt
verificar_figma
```

Resultado esperado da parte do Figma: a checagem imprime `variantes=7`, `props=3`, `faltando=0`, `variantes_diferentes=0`, `props_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`. Os comandos de prettier da tarefa incluíam `docs/figma-retrato.json` (`pnpm exec prettier --check src/board-column docs/figma-retrato.json`).

## Evidências

- `figma-board-column.txt` (automática, da verificação)
  - Título: BoardColumn no Figma com os sete tons
  - Mostra: o conjunto BoardColumn está no arquivo "Vega", na seção do lote 6, com uma variante por tom do código, a descrição do pacote e da pasta, tudo ligado a variáveis, e está no mapa e no retrato.
  - Cobre: RF-21, RNF-05
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `variantes=7`, `props=3`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o conjunto não foi lido de volta; se aparecer `variantes_diferentes=1`, o Figma não tem os sete tons do código; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com os sete tons e as propriedades esperados, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `board-column-figma.png` (manual): print do conjunto `BoardColumn` na seção `Lote 6` do arquivo "Vega", tirado com `get_screenshot` (node-id do conjunto) e anexado pelo agente.
  - Título: BoardColumn no Figma igual ao código
  - Mostra: as sete variantes da coluna no Figma, uma por tom, com o ponto, o título, a pílula da contagem e o fundo da coluna.
  - Cobre: RF-21
  - Onde olhar: as sete variantes lado a lado, comparadas com o print `board-column-360.png`.
  - Trecho: as variantes `tone=primary` a `tone=neutral` e o texto `Coluna`.
  - Falha: um conjunto com menos de sete variantes, pontos da mesma cor ou a pílula sem o fundo de superfície.

## Concluída quando

- [ ] O `BoardColumn` está no arquivo "Vega" do Figma, na seção `Lote 6`, como conjunto com uma variante por tom, título, contagem e vazio ligados a propriedades, cores e espaços ligados a variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-21, RNF-05).

  > Como comprovar: em `figma-board-column.txt`, ver `variantes=7`, `props=3`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `board-column-figma.png` e conferir as sete variantes.
