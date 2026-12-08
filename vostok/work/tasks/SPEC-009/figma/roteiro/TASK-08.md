# TASK-08: DataTable

Parte do Figma movida para o lote da TASK-14 (copiada sem resumo do texto original da tarefa). A seção `Lote 6` era criada por esta tarefa; ela cria a seção só se não existir.

## Ler

- `docs/figma.md` (seção `## Componentes`) e `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-009/TASK-11/execucao.md` (passos 6, 8 e 10: seção `Lote 6`, script de leitura com `props` e retrato) e `vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md` (passos 13 e 15: script de leitura de volta e comando do retrato citados por ela)
- `vostok/work/.archive/SPEC-007/tasks/TASK-06/execucao.md` (passos 16 a 19: tradução CSS → variáveis, mapa e retrato de um `COMPONENT` simples)

## Mudar

- `docs/figma.md` (alterar): linha `| DataTable | 6 | <nó> | em dia |` no fim da tabela `## Componentes` (RF-21).
- `docs/figma-retrato.json` (alterar): entrada do `DataTable` em `componentes` e `gerado_em` do dia (RF-21).
- `vostok/work/tasks/SPEC-009/figma/data-table.json` (criar): leitura de volta do componente no Figma, lida pela Verificação (RF-21, RNF-05).

## Passos

7. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`; entre na página com `await figma.setCurrentPageAsync(figma.root.children.find((p) => p.id === '0:1'))` (o `loadAllPagesAsync` não funciona no conector, KNW-002). Confira: a página tem a seção `Gráficos` e as variáveis `color/border`, `color/text`, `color/text-muted`, `color/primary`, `space/0_5`, `space/3` e `space/4` e os estilos de texto `body/xs`, `body/md` e `body-strong/sm` existem.

8. Figma, seção `Lote 6` (conferir ou criar): procure na página `0:1` a `SECTION` de nome `Lote 6`. Se não existir, crie-a com `figma.createSection()`, nome `Lote 6`, em `x = 14449`, `y = 0` (200 à direita da seção `Gráficos`, nó `45:334`), como no passo 6 da TASK-11. Os componentes desta tarefa entram dentro dela, à direita do último nó já existente na seção, com 80 de distância, sem sobrepor nada; aumente a seção com `resizeWithoutConstraints` para conter o novo nó com 80 de margem. Confira: `get_metadata` da página lista a seção `Lote 6`.

9. Figma, seção `Lote 6` (criar o `DataTable`): um `COMPONENT` simples de nome `DataTable` (o código não tem prop de variação), com a tradução `var(--<cor>)` → `color/<cor>`, `var(--s<N>)` → `space/<N>`, texto `sm` semibold → `body-strong/sm`, texto `md` → `body/md`, `xs` → `body/xs`; cor pelo `setBoundVariableForPaint`, padding e gap pelo `setBoundVariable`, texto pelo `textStyleId`; largura de traço fica como número.
   - Raiz: auto-layout vertical, largura fixa 560, altura ajustada ao conteúdo, gap 0, sem preenchimento.
   - Linha `cabeçalho`: auto-layout horizontal, largura preenchendo a raiz, traço só embaixo, de 1, em `color/border`. Seis células `coluna 1` a `coluna 6`, cada uma com auto-layout horizontal, `layoutGrow = 1`, padding `space/3` em cima e embaixo e `space/4` nas laterais, com o texto `Coluna N` (`body-strong/sm`, `color/text-muted`).
   - Linhas `linha 1` a `linha 6`: auto-layout horizontal, largura preenchendo a raiz, traço só embaixo, de 1, em `color/border`, com seis células, cada uma com auto-layout, `layoutGrow = 1` e padding `space/4` nos quatro lados. A célula 1 tem auto-layout vertical com gap `space/0_5` e os textos `SPEC-00N` (`body/xs`, `color/primary`) e `Título N` (`body/md`, `color/text`); as células 2 a 6 têm o texto `Valor` (`body/md`, `color/text`).
   - Propriedades booleanas com `addComponentProperty`: `coluna 3` (padrão verdadeiro), `coluna 4`, `coluna 5` e `coluna 6` (padrão falso), cada uma ligada por `componentPropertyReferences = { visible: <id> }` à célula N do cabeçalho e à célula N de cada linha; `linha 2` e `linha 3` (padrão verdadeiro), `linha 4`, `linha 5` e `linha 6` (padrão falso), cada uma ligada à linha N. A coluna 1, a coluna 2 e a linha 1 ficam sempre visíveis.
   - Descrição com exatamente duas linhas: `@ishtar-sink/vega · DataTable` e `src/data-table/`.
   - Tire `get_screenshot` do componente e compare com o print `data-table-360.png` (cabeçalho, bordas, textos); corrija a diferença.
   Confira: `get_metadata` da seção `Lote 6` lista `DataTable`.

10. `vostok/work/tasks/SPEC-009/figma/data-table.json` (criar; crie a pasta `figma/` se não existir): rode com `use_figma` o script do passo 8 de `vostok/work/tasks/SPEC-009/TASK-11/execucao.md` (o do passo 13 da TASK-07 da SPEC-007 com o campo `props`), com `const NOME = "DataTable";` na primeira linha. Grave o objeto devolvido, sem edição, nesse caminho. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/data-table.json"); console.log(c.name, c.type, c.unbound, c.props.length, c.assinatura)'` imprime `DataTable COMPONENT 0 9` e a assinatura de 8 caracteres hexadecimais.

11. `docs/figma.md` (alterar): acrescente, logo depois da última linha da tabela de `## Componentes` (a última linha que começa com `| ` antes de `## Do Figma para o código`), a linha `| DataTable | 6 | <id> | em dia |`, com o `id` de `data-table.json`, sem crases. Não mude as outras linhas. Confira: `grep -c '^| DataTable | 6 | ' docs/figma.md` imprime `1`.

12. `docs/figma-retrato.json` (alterar): rode o comando `node` do passo 15 da TASK-07 da SPEC-007 (`vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md`) trocando `vostok/work/tasks/SPEC-007/figma/bar-chart.json` por `vostok/work/tasks/SPEC-009/figma/data-table.json` (inserção na posição pela `localeCompare`, sem reordenar a lista, com `variantes` 1 para o componente simples), como no passo 10 da TASK-11. Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "DataTable").variantes)'` imprime `1`.

13. Verificação (rodar): rode o bloco inteiro. Se aparecer `faltando`, `variantes_diferentes`, `props_diferentes`, `descricao_errada`, `mapa_faltando` ou `retrato_faltando`, corrija no Figma ou nos documentos e repita os passos 10 a 12; com `sem_variavel` maior que 0, ligue o valor solto à variável ou ao estilo e repita o passo 10. Confira: código 0.

14. Evidência manual (gerar): tire `get_screenshot` do componente `DataTable` e anexe a imagem como `data-table-figma.png`. Confira: a imagem mostra o cabeçalho, as três colunas e as três linhas visíveis por padrão.

## Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "DataTable";
const PASTA = "data-table";
const LEITURA = "vostok/work/tasks/SPEC-009/figma/data-table.json";
const EIXOS = {};
const PROPS = ["coluna 3:BOOLEAN", "coluna 4:BOOLEAN", "coluna 5:BOOLEAN", "coluna 6:BOOLEAN", "linha 2:BOOLEAN", "linha 3:BOOLEAN", "linha 4:BOOLEAN", "linha 5:BOOLEAN", "linha 6:BOOLEAN"];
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
# evidência: figma-data-table.txt
verificar_figma
```

Comandos de Verificação da tarefa que citam o retrato: `pnpm exec prettier --check src/data-table docs/figma-retrato.json` (a parte `docs/figma-retrato.json`).

Resultado esperado da checagem do Figma: imprime `variantes=0`, `props=9`, `faltando=0`, `variantes_diferentes=0`, `props_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

## Evidências

- `figma-data-table.txt` (automática, da verificação)
  - Título: DataTable no Figma, no mapa e no retrato
  - Mostra: o componente DataTable está no arquivo "Vega", na seção do lote 6, com a descrição do pacote e da pasta, tudo ligado a variáveis, e está no mapa e no retrato.
  - Cobre: RF-21, RNF-05
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `variantes=0`, `props=9`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o componente não foi lido de volta; se aparecer `sem_variavel=1` ou maior, há cor, espaço ou texto solto no Figma; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com as propriedades esperadas, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `data-table-figma.png` (manual): print do componente `DataTable` na seção `Lote 6` do arquivo "Vega", tirado com `get_screenshot` (node-id do componente) e anexado pelo agente.
  - Título: DataTable no Figma igual ao código
  - Mostra: a tabela no Figma com o cabeçalho, três colunas e três linhas visíveis, a primeira coluna com ID e título, e as bordas entre as linhas.
  - Cobre: RF-21
  - Onde olhar: o componente inteiro, comparado com o print `data-table-360.png`.
  - Trecho: os textos `Coluna 1`, `SPEC-001` e `Título 1`.
  - Falha: um componente sem as bordas entre as linhas, com as seis colunas visíveis por padrão ou com cores diferentes das do print do código.

## Concluída quando

- [ ] O `DataTable` está no arquivo "Vega" do Figma, na seção `Lote 6`, com colunas e linhas ligadas a propriedades, cores e espaços ligados a variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-21, RNF-05).

  > Como comprovar: em `figma-data-table.txt`, ver `props=9`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `data-table-figma.png` e conferir o cabeçalho e as três linhas.
