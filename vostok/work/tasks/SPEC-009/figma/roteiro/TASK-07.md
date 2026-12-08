# TASK-07: Ícones de arquivo e de quadro

Parte do Figma movida para o lote da TASK-14 (copiada sem resumo do texto original da tarefa). O print `icones-arquivo-quadro-360.png`, gerado no terminal, fica na tarefa.

## Ler

- `docs/figma.md` (linhas dos ícones de interface, lote 4, em ordem alfabética) e `docs/figma-retrato.json` (entradas `*Icon`)
- `vostok/work/.archive/SPEC-005/tasks/TASK-06/execucao.md` (passos 3 e 4: SVG gerado do código e montagem dos conjuntos de ícone no Figma, que esta tarefa repete para dois ícones)
- `vostok/work/tasks/SPEC-009/TASK-11/execucao.md` (passos 8 e 10: script de leitura de volta com `props` e inserção no retrato pela `localeCompare`)

## Mudar

- `docs/figma.md` (alterar): linhas `FileIcon` e `KanbanIcon` no lote 6 (RF-21).
- `docs/figma-retrato.json` (alterar): entradas `FileIcon` e `KanbanIcon`, inseridas na ordem pela `localeCompare` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/file-icon.json` (criar, e a pasta `figma/` se não existir): leitura de volta do conjunto `FileIcon` no Figma (RF-21).
- `vostok/work/tasks/SPEC-009/figma/kanban-icon.json` (criar): leitura de volta do conjunto `KanbanIcon` no Figma (RF-21).

## Passos

5. Figma (ler): siga o passo 6 da TASK-11 (`vostok/work/tasks/SPEC-009/TASK-11/execucao.md`) só nas regras: skills `figma-use` e `figma-generate-library`, página `0:1` aberta com `figma.setCurrentPageAsync`, uma chamada `use_figma` por passo; se o conector recusar por limite de chamadas, pare e devolva o bloqueio ao Coordenador. Os ícones não vão para a seção `Lote 6`: ficam na seção "Ícones" (`13:2`), em `x` 0 e `y` 0, 880 × 600, com os 42 ícones numa grade de 6 colunas (`x = (i % 6) * 140 + 40`, `y = Math.floor(i / 6) * 80 + 40`); a última linha ocupa `y` 520 e a seção seguinte, "Lote 1 · Ações e campos", começa em `y` 800.

6. Terminal (ler): na raiz do projeto, gere o SVG dos dois ícones a 24 px, a partir do próprio código:
   ```bash
   node --input-type=module -e 'import { renderToStaticMarkup as m } from "react-dom/server"; import { createElement as h } from "react"; import * as L from "lucide-react"; const o = {}; for (const [n, lu] of [["FileIcon", "File"], ["KanbanIcon", "Kanban"]]) o[n] = m(h(L[lu], { size: 24, strokeWidth: 2 })).replace(/ class="[^"]*"| aria-hidden="true"/g, "").replace(/currentColor/g, "#000000"); console.log(JSON.stringify(o)); console.error("icones=" + Object.keys(o).length)'
   ```
   Confira: a saída de erro mostra `icones=2` e a saída padrão é um objeto JSON `{ "FileIcon": "<svg ...>", "KanbanIcon": "<svg ...>" }`.

7. Figma, seção "Ícones" (criar os conjuntos `FileIcon` e `KanbanIcon`): rode com `use_figma` o script do passo 4 da TASK-06 da SPEC-005 (`vostok/work/.archive/SPEC-005/tasks/TASK-06/execucao.md`) com estas trocas:
   - `const SVGS =` recebe a saída do passo 6, sem edição; apague as linhas `const PAGINA`, `const VISUALIZACAO` e a busca da página, e abra a página com `await figma.setCurrentPageAsync(await figma.getNodeByIdAsync("0:1"));`.
   - Troque a criação da seção por `const secao = await figma.getNodeByIdAsync("13:2");` e comece com `let i = 42;`.
   - Remova o ramo `VISUALIZACAO.includes(nome)`: os dois são conjuntos `size=16`, `size=20` e `size=24`; logo depois do `combineAsVariants`, acrescente `no.cornerRadius = 0;` (KNW-002).
   - Troque o `resizeWithoutConstraints` final por `secao.resizeWithoutConstraints(880, 680);` e devolva `{ montados: i - 42, ids: secao.children.filter((x) => ["FileIcon", "KanbanIcon"].includes(x.name)).map((x) => x.name + "=" + x.id) }`.
   Resultado: `FileIcon` em `x` 40 e `y` 600, `KanbanIcon` em `x` 180 e `y` 600, traço ligado a `color/text`, sem preenchimento, com a descrição `@ishtar-sink/vega · <Nome>` e, na linha seguinte, `src/icons/`. Depois, tire `get_screenshot` da seção e compare com o print `icones-arquivo-quadro-360.png`; corrija a diferença. Confira: `montados` é 2 e a seção não encosta na seção "Lote 1 · Ações e campos".

8. `vostok/work/tasks/SPEC-009/figma/file-icon.json` e `kanban-icon.json` (criar): rode o script do passo 8 da TASK-11 duas vezes, com `const NOME = "FileIcon";` e depois `const NOME = "KanbanIcon";`, e grave cada objeto devolvido, sem edição, no arquivo do nome. Confira: `node -e 'for (const f of ["file-icon", "kanban-icon"]) { const c = require("./vostok/work/tasks/SPEC-009/figma/" + f + ".json"); console.log(c.name, c.variants.length, c.unbound, c.props.length) }'` imprime `FileIcon 3 0 0` e `KanbanIcon 3 0 0`.

9. `docs/figma.md` (alterar): logo depois da linha `| EyeIcon | 4 | 13:356 | em dia |`, acrescente `| FileIcon | 6 | <id> | em dia |`; logo depois da linha `| InfoIcon | 4 | 13:413 | em dia |`, acrescente `| KanbanIcon | 6 | <id> | em dia |`; cada `<id>` vem do arquivo do passo 8, sem crases. Não mude as outras linhas. Confira: `grep -cE '^\| (FileIcon|KanbanIcon) \| 6 \| ' docs/figma.md` imprime `2`.

10. `docs/figma-retrato.json` (alterar): rode o comando `node` do passo 15 da TASK-07 da SPEC-007 (`vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md`, o mesmo do passo 10 da TASK-11) duas vezes, trocando `vostok/work/tasks/SPEC-007/figma/bar-chart.json` por `vostok/work/tasks/SPEC-009/figma/file-icon.json` e depois com `vostok/work/tasks/SPEC-009/figma/kanban-icon.json` (inserção na posição pela `localeCompare`, sem reordenar a lista). Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'const l = require("./docs/figma-retrato.json").componentes; console.log(l.filter((c) => ["FileIcon", "KanbanIcon"].includes(c.nome)).map((c) => c.nome + "=" + c.variantes).join(" "))'` imprime `FileIcon=3 KanbanIcon=3`.

11. Verificação (rodar): rode o bloco inteiro; com alguma contagem maior que 0, corrija no Figma, no mapa ou no retrato e repita os passos 8 a 10. Confira: código 0.

12. Evidência manual (gerar): tire `get_screenshot` da última linha da seção "Ícones", com os dois conjuntos novos, e anexe a imagem como `icones-figma.png`. Confira: a imagem mostra os dois ícones nos três tamanhos.

## Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const ALVOS = [["FileIcon", "vostok/work/tasks/SPEC-009/figma/file-icon.json"], ["KanbanIcon", "vostok/work/tasks/SPEC-009/figma/kanban-icon.json"]];
const PASTA = "icons";
const ler = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "");
const m = ler("src/icons/icon.types.ts").match(/size\?:([^;]+);/);
const EIXOS = { size: m ? m[1].split("|").map((s) => s.trim()) : [] };
const PROPS = [];
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const n = { faltando: 0, variantes_diferentes: 0, props_diferentes: 0, descricao_errada: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0 };
const mapa = ler("docs/figma.md").split("\n");
const lista = JSON.parse(ler("docs/figma-retrato.json")).componentes;
for (const [NOME, LEITURA] of ALVOS) {
  const c = ler(LEITURA) ? JSON.parse(ler(LEITURA)) : null;
  if (!c || c.name !== NOME || c.type !== "COMPONENT_SET") { n.faltando++; console.log("faltando " + NOME); continue; }
  const eixosOk = igual(Object.keys(c.variantAxes ?? {}), Object.keys(EIXOS)) && EIXOS.size.length > 0 && igual(c.variantAxes.size, EIXOS.size);
  if (!eixosOk || c.variants.length !== EIXOS.size.length) { n.variantes_diferentes++; console.log("variantes_diferentes " + NOME + ": " + c.variants.join(" | ")); }
  console.log(NOME + " variantes=" + c.variants.length);
  if (!igual(c.props ?? [], PROPS)) { n.props_diferentes++; console.log("props_diferentes " + NOME + ": " + (c.props ?? []).join(" | ")); }
  if ((c.description ?? "").trim() !== "@ishtar-sink/vega · " + NOME + "\nsrc/" + PASTA + "/") { n.descricao_errada++; console.log("descricao_errada " + NOME); }
  n.sem_variavel += c.unbound ?? 1;
  const linha = mapa.find((l) => l.startsWith("| " + NOME + " |"));
  const cel = linha ? linha.split("|").slice(1, -1).map((x) => x.trim()) : [];
  if (cel[1] !== "6" || cel[2] !== c.id || cel[3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando " + NOME); }
  const i = lista.findIndex((x) => x.nome === NOME);
  const r = lista[i];
  const vizinhosOk = i >= 0 && (i === 0 || lista[i - 1].nome.localeCompare(NOME) < 0) && (i === lista.length - 1 || lista[i + 1].nome.localeCompare(NOME) > 0);
  if (!r || r.no !== c.id || r.variantes !== c.variants.length || r.assinatura !== c.assinatura || !vizinhosOk) { n.retrato_faltando++; console.log("retrato_faltando " + NOME); }
}
# evidência: figma-icones-arquivo-quadro.txt
verificar_figma
```

Resultado esperado (parte do Figma): a checagem do Figma imprime `FileIcon variantes=3`, `KanbanIcon variantes=3`, `faltando=0`, `variantes_diferentes=0`, `props_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

Na Verificação da tarefa, `docs/figma-retrato.json` também saía do comando `pnpm exec prettier --check src/icons docs/figma-retrato.json`; o lote da TASK-14 o confere.

## Evidências

- `figma-icones-arquivo-quadro.txt` (automática, da verificação)
  - Título: FileIcon e KanbanIcon no Figma, no mapa e no retrato
  - Mostra: os dois ícones estão no arquivo "Vega" do Figma nos tamanhos 16, 20 e 24, com o traço ligado à variável de texto e a descrição com o pacote e a pasta, e estão no mapa e no retrato.
  - Cobre: RF-14, RF-21
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `FileIcon variantes=3`, `KanbanIcon variantes=3`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, um conjunto não foi lido de volta; se aparecer `sem_variavel=1`, um traço ficou com cor fixa; se aparecer `retrato_faltando=1`, o retrato não foi atualizado ou ficou fora da ordem.
  - Como: compara a leitura de volta do Figma com os tamanhos de `src/icons/icon.types.ts`, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `icones-figma.png` (manual): print da última linha da seção "Ícones" do arquivo "Vega", tirado com `get_screenshot` e anexado pelo agente.
  - Título: FileIcon e KanbanIcon na biblioteca do Figma
  - Mostra: os dois ícones novos no Figma, nos tamanhos 16, 20 e 24, na grade dos outros ícones.
  - Cobre: RF-14, RF-21
  - Onde olhar: os dois conjuntos novos, comparados com o print `icones-arquivo-quadro-360.png`.
  - Trecho: as variantes `size=16`, `size=20` e `size=24` de `FileIcon` e de `KanbanIcon`.
  - Falha: um ícone com preenchimento sólido, um conjunto com menos de três tamanhos ou um ícone fora da seção "Ícones".

## Concluída quando

- [ ] Os dois ícones estão no arquivo "Vega" do Figma nos tamanhos 16, 20 e 24, ligados a variáveis, e no mapa e no retrato (RF-21).

  > Como comprovar: em `figma-icones-arquivo-quadro.txt`, ver `FileIcon variantes=3`, `KanbanIcon variantes=3`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `icones-figma.png` e conferir os dois ícones.
