# TASK-13: Navegação anterior e próxima

Parte do Figma tirada da tarefa por decisão do usuário (conector no limite); executada em lote pela TASK-14.

## Ler

- `docs/figma.md` (tabela `## Componentes`) e `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-009/TASK-11/execucao.md` (passos 6 a 10: seção `Lote 6`, script de leitura com `props`, mapa e retrato, que esta tarefa reaproveita)
- `vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md` (passos 13 e 15: script de leitura e inserção no retrato, citados pela TASK-11)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução CSS → variáveis do Figma)

## Mudar

- `docs/figma.md` (alterar): linha `| PagerNav | 6 | <nó> | em dia |` no fim da tabela `## Componentes` (RF-21).
- `docs/figma-retrato.json` (alterar): entrada do `PagerNav` em `componentes` e `gerado_em` do dia (RF-21).
- `vostok/work/tasks/SPEC-009/figma/pager-nav.json` (criar): leitura de volta do componente no Figma, com `unbound`, `props` e a assinatura, lida pela Verificação (RF-21).

## Passos

7. Figma (ler): siga o passo 6 da TASK-11 (`vostok/work/tasks/SPEC-009/TASK-11/execucao.md`): skills `figma-use` e `figma-generate-library`, página `0:1` e seção `Lote 6`, criada em `x = 14449`, `y = 0` se ainda não existir.

8. Figma, seção `Lote 6` (criar o componente `PagerNav`): à direita do último nó da seção, com 80 de folga (ou em `x = 40`, `y = 40` com a seção vazia), sem sobrepor nada, monte um `COMPONENT` simples (sem eixo de variante) em auto-layout horizontal, largura fixa 560, altura pelo conteúdo, distribuição `SPACE_BETWEEN` e gap `space/2`, sem preenchimento, traduzindo o CSS do passo 5 pela tabela do passo 5 da TASK-12 da SPEC-005. Dois filhos:
   - `previous`: auto-layout horizontal, altura mínima 44, padding vertical `space/2` e horizontal `space/3`, gap `space/2`, raio `radius/md`, sem preenchimento; dentro, uma instância de `ChevronLeftIcon` na variante `size=16` (nó `13:136`) com o traço ligado a `color/text-muted`, e um auto-layout vertical `text` com os textos `direction` (`Anterior`, estilo `body/xs`, cor `color/text-muted`) e `label` (`TASK-01`, estilo `body-strong/sm`, cor `color/text`);
   - `next`: o mesmo, espelhado, com o `text` alinhado ao fim (`direction` `Próximo`, `label` `TASK-03`) antes de uma instância de `ChevronRightIcon` `size=16` (nó `13:152`).
   Crie no componente as 4 propriedades, ligadas por `componentPropertyReferences`: BOOLEAN `mostrar anterior` (visibilidade de `previous`), BOOLEAN `mostrar próximo` (visibilidade de `next`), TEXT `rótulo anterior` (o `label` de `previous`) e TEXT `rótulo próximo` (o `label` de `next`). Com `mostrar anterior` falso, o `next` continua no fim (alinhe o `next` ao fim com a distribuição do pai). Grave a descrição com as duas linhas `@ishtar-sink/vega · PagerNav` e `src/pager-nav/`. Ajuste a seção para conter o componente com 40 de folga. Tire `get_screenshot` do componente e compare com o print `pager-nav-360.png`; corrija a diferença. Confira: `get_metadata` da seção lista `PagerNav`.

9. `vostok/work/tasks/SPEC-009/figma/pager-nav.json` (criar): rode com `use_figma` o script do passo 8 da TASK-11 (o do passo 13 da TASK-07 da SPEC-007 com o campo `props`), com a primeira linha `const NOME = "PagerNav";`, e grave o objeto devolvido, sem edição, nesse caminho. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/pager-nav.json"); console.log(c.name, c.type, c.unbound, c.props.length, c.assinatura)'` imprime `PagerNav COMPONENT 0 4` e a assinatura.

10. `docs/figma.md` (alterar): acrescente, logo depois da última linha da tabela de `## Componentes`, a linha `| PagerNav | 6 | <id> | em dia |`, com o `id` de `pager-nav.json`, sem crases. Não mude as outras linhas. Confira: `grep -c '^| PagerNav | 6 | ' docs/figma.md` imprime `1`.

11. `docs/figma-retrato.json` (alterar): rode o comando `node` do passo 15 da TASK-07 da SPEC-007 trocando `vostok/work/tasks/SPEC-007/figma/bar-chart.json` por `vostok/work/tasks/SPEC-009/figma/pager-nav.json`. Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "PagerNav").variantes)'` imprime `1`.

12. Verificação (rodar): rode o bloco inteiro; com `faltando`, `variantes_diferentes`, `props_diferentes`, `descricao_errada`, `sem_variavel` maior que 0, `mapa_faltando` ou `retrato_faltando`, corrija no Figma ou nos documentos e repita os passos 9 a 11. Confira: código 0.

13. Evidência manual (gerar): tire `get_screenshot` do componente `PagerNav` e anexe a imagem como `pager-nav-figma.png`. Confira: a imagem mostra os dois lados, com os chevrons.

## Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "PagerNav";
const PASTA = "pager-nav";
const LEITURA = "vostok/work/tasks/SPEC-009/figma/pager-nav.json";
const EIXOS = {};
const PROPS = ["mostrar anterior:BOOLEAN", "mostrar próximo:BOOLEAN", "rótulo anterior:TEXT", "rótulo próximo:TEXT"];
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
# evidência: figma-pager-nav.txt
verificar_figma
```

Também no Baseline e na Verificação: `docs/figma-retrato.json` nos comandos de prettier (`pnpm exec prettier --check src/pager-nav docs/figma-retrato.json`).

## Evidências

- `figma-pager-nav.txt` (automática, da verificação)
  - Título: PagerNav no Figma com os dois lados opcionais
  - Mostra: o componente PagerNav está no arquivo "Vega" com o anterior e o próximo ligados por propriedades de visibilidade e de rótulo, a descrição com o pacote e a pasta, tudo ligado a variáveis, e está no mapa e no retrato.
  - Cobre: RF-21
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `props=4`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o componente não foi lido de volta; se aparecer `props_diferentes=1`, faltam propriedades no Figma; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com as propriedades esperadas, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `pager-nav-figma.png` (manual): print do componente `PagerNav` na seção `Lote 6` do arquivo "Vega", tirado com `get_screenshot` (node-id do componente) e anexado pelo agente.
  - Título: PagerNav no Figma igual ao código
  - Mostra: a navegação no Figma com o anterior à esquerda e o próximo à direita, cada um com o chevron, a direção e o rótulo.
  - Cobre: RF-21
  - Onde olhar: o componente inteiro, comparado com o print `pager-nav-360.png`.
  - Trecho: `Anterior` com `TASK-01` e `Próximo` com `TASK-03`.
  - Falha: um dos lados sem chevron, os dois lados juntos à esquerda ou textos sem o estilo do código.

## Concluída quando

- [ ] O `PagerNav` está no arquivo "Vega" do Figma com o anterior e o próximo ligados por propriedades de visibilidade e de rótulo, cores ligadas às variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-21).

  > Como comprovar: em `figma-pager-nav.txt`, ver `props=4`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `pager-nav-figma.png` e conferir os dois lados.
