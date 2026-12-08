# TASK-11: BoardCard (cartão de quadro) — parte do Figma

## Ler

- `docs/figma.md` (tabela `## Componentes`) e `docs/figma-retrato.json`
- `vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md` (passos 11 a 15: leitura do Figma com `assinatura`, mapa e retrato, que esta tarefa reaproveita com o campo `props` a mais)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução CSS → variáveis do Figma e regra dos estados `hover` e `focus`)

## Mudar

- `docs/figma.md` (alterar): linha `| BoardCard | 6 | <nó> | em dia |` no fim da tabela `## Componentes` (RF-21).
- `docs/figma-retrato.json` (alterar): entrada do `BoardCard` em `componentes` e `gerado_em` do dia (RF-21).
- `vostok/work/tasks/SPEC-009/figma/board-card.json` (criar): leitura de volta do componente no Figma, com `unbound`, `props` e a assinatura, lida pela Verificação (RF-21).

## Passos

6. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1` ("Fundamentos e componentes"), aberta com `figma.setCurrentPageAsync` (o `loadAllPagesAsync` não funciona no conector, KNW-002). Confira com `get_metadata` da página se a seção `Lote 6` existe; se não existir, crie-a com `figma.createSection()`, nome `Lote 6`, em `x = 14449`, `y = 0` (200 à direita da seção `Gráficos`, nó `45:334`). Os componentes novos da SPEC-009 (TASK-08 a TASK-13) entram todos nessa seção.

7. Figma, seção `Lote 6` (criar o conjunto `BoardCard`): à direita do último nó da seção, com 80 de folga (ou em `x = 40`, `y = 40` com a seção vazia), sem sobrepor nada, monte a variante base `state=default` como `COMPONENT` em auto-layout vertical, largura fixa 300 e altura pelo conteúdo, traduzindo o CSS do passo 4 pela tabela do passo 5 da TASK-12 da SPEC-005 (`vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md`): preenchimento `color/surface`, traço `color/border` de largura 1, raio `radius/md`, efeito `shadow-sm`, padding `space/3` nos quatro lados e gap `space/2`. Filhos, na ordem do JSX:
   - `top`: auto-layout horizontal, gap `space/2`, com os textos `eyebrow` (`TASK-02`, estilo `body-strong/xs`, cor `color/primary`) e `meta` (`onda 1`, estilo `body/xs`, cor `color/text-muted`);
   - `title`: texto `Recibo`, estilo `body-strong/sm`, cor `color/text`;
   - `facts`: texto `padrao · desenvolvedor`, estilo `body/xs`, cor `color/text-muted`.
   Crie no componente as propriedades: TEXT `identificador` (ligada a `eyebrow`), TEXT `linha auxiliar` (`meta`), TEXT `título` (`title`), TEXT `fatos` (`facts`), BOOLEAN `mostrar identificador` (visibilidade de `eyebrow`), BOOLEAN `mostrar linha auxiliar` (`meta`) e BOOLEAN `mostrar fatos` (`facts`), todas ligadas por `componentPropertyReferences`. Duplique para `state=hover` (traço ligado a `color/primary`) e `state=focus` (anel de foco como nas variantes `state=focus` do `CardLink`, nó `34:342`, com `color/primary`). Junte com `figma.combineAsVariants`, dê o nome `BoardCard`, zere o raio do conjunto (`cornerRadius = 0`, KNW-002), confira que as 7 propriedades continuam no conjunto (recrie-as no conjunto se o `combineAsVariants` as tiver separado) e grave a descrição com as duas linhas `@ishtar-sink/vega · BoardCard` e `src/board-card/`. Ajuste a seção para conter o conjunto com 40 de folga. Tire `get_screenshot` do conjunto e compare com o print `board-card-360.png`; corrija a diferença. Confira: `get_metadata` da seção lista `BoardCard` com 3 filhos.

8. `vostok/work/tasks/SPEC-009/figma/board-card.json` (criar, e a pasta `figma/` se não existir): rode com `use_figma` o script do passo 13 da TASK-07 da SPEC-007 (`vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md`) com duas trocas: a primeira linha vira `const NOME = "BoardCard";` e o objeto devolvido ganha, depois de `variants`, o campo `props: Object.entries(c.componentPropertyDefinitions).filter(([, d]) => d.type !== "VARIANT").map(([k, d]) => k.split("#")[0] + ":" + d.type).sort()`. Grave o objeto devolvido, sem edição, nesse caminho. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/board-card.json"); console.log(c.name, c.variants.length, c.unbound, c.props.length, c.assinatura)'` imprime `BoardCard 3 0 7` e a assinatura.

9. `docs/figma.md` (alterar): acrescente, logo depois da última linha da tabela de `## Componentes` (a última linha que começa com `| ` antes de `## Do Figma para o código`), a linha `| BoardCard | 6 | <id> | em dia |`, com o `id` de `board-card.json`, sem crases. Não mude as outras linhas. Confira: `grep -c '^| BoardCard | 6 | ' docs/figma.md` imprime `1`.

10. `docs/figma-retrato.json` (alterar): rode o comando `node` do passo 15 da TASK-07 da SPEC-007 trocando `vostok/work/tasks/SPEC-007/figma/bar-chart.json` por `vostok/work/tasks/SPEC-009/figma/board-card.json` (inserção na posição pela `localeCompare`, sem reordenar a lista). Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "BoardCard").variantes)'` imprime `3`.

11. Verificação (rodar): rode o bloco inteiro; com `faltando`, `variantes_diferentes`, `props_diferentes`, `descricao_errada`, `sem_variavel` maior que 0, `mapa_faltando` ou `retrato_faltando`, corrija no Figma ou nos documentos e repita os passos 8 a 10. Confira: código 0.

12. Evidência manual (gerar): tire `get_screenshot` do conjunto `BoardCard` e anexe a imagem como `board-card-figma.png`. Confira: a imagem mostra as 3 variantes.

## Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "BoardCard";
const PASTA = "board-card";
const LEITURA = "vostok/work/tasks/SPEC-009/figma/board-card.json";
const EIXOS = { state: ["default", "hover", "focus"] };
const PROPS = ["identificador:TEXT", "linha auxiliar:TEXT", "título:TEXT", "fatos:TEXT", "mostrar identificador:BOOLEAN", "mostrar linha auxiliar:BOOLEAN", "mostrar fatos:BOOLEAN"];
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
# evidência: figma-board-card.txt
verificar_figma
```

Observação: a linha `pnpm exec prettier --check src/board-card docs/figma-retrato.json` da Verificação original também conferia `docs/figma-retrato.json`; no lote, rode `pnpm exec prettier --check docs/figma-retrato.json`.

Resultado esperado (parte do Figma): a checagem do Figma imprime `variantes=3`, `props=7`, `faltando=0`, `variantes_diferentes=0`, `props_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

## Evidências

- `figma-board-card.txt` (automática, da verificação)
  - Título: BoardCard no Figma com estados e propriedades
  - Mostra: o conjunto BoardCard está no arquivo "Vega" com os estados normal, hover e foco, as propriedades de texto e de visibilidade, a descrição com o pacote e a pasta, tudo ligado a variáveis, e está no mapa e no retrato.
  - Cobre: RF-21
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `variantes=3`, `props=7`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o conjunto não foi lido de volta; se aparecer `props_diferentes=1`, faltam propriedades no Figma; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com os estados e as propriedades esperados, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `board-card-figma.png` (manual): print do conjunto `BoardCard` na seção `Lote 6` do arquivo "Vega", tirado com `get_screenshot` (node-id do conjunto) e anexado pelo agente.
  - Título: BoardCard no Figma igual ao código
  - Mostra: os três estados do cartão do quadro no Figma, normal, hover e foco, com o identificador, a linha auxiliar, o título e os fatos.
  - Cobre: RF-21
  - Onde olhar: as três variantes lado a lado, comparadas com o print `board-card-360.png`.
  - Trecho: as variantes `state=default`, `state=hover` e `state=focus`.
  - Falha: um conjunto com menos de três variantes, a borda do hover sem a cor primária ou o foco sem anel.

## Concluída quando

- [ ] O `BoardCard` está no arquivo "Vega" do Figma como conjunto com os estados normal, hover e foco, as sete propriedades, cores ligadas às variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-21).

  > Como comprovar: em `figma-board-card.txt`, ver `variantes=3`, `props=7`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `board-card-figma.png` e conferir as três variantes.
