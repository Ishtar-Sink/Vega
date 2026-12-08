# TASK-09: DescriptionList (lista de rótulo e valor)

Parte do Figma movida para o lote da TASK-14 (copiada sem resumo do texto original da tarefa). O print `description-list-360.png`, gerado no terminal, fica na tarefa.

## Ler

- `docs/figma.md` (seção `## Componentes`) e `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-009/TASK-08/execucao.md` (passos 7 a 12: seção `Lote 6`, leitura de volta, mapa e retrato, que esta tarefa repete com outro nome) e `vostok/work/tasks/SPEC-009/TASK-11/execucao.md` (passos 6, 8 e 10: seção, script de leitura com `props` e retrato)
- `vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md` (passo 13: script de leitura de volta do Figma)

## Mudar

- `docs/figma.md` (alterar): linha `| DescriptionList | 6 | <nó> | em dia |` no fim da tabela `## Componentes` (RF-21).
- `docs/figma-retrato.json` (alterar): entrada do `DescriptionList` em `componentes` e `gerado_em` do dia (RF-21).
- `vostok/work/tasks/SPEC-009/figma/description-list.json` (criar): leitura de volta do componente no Figma, lida pela Verificação (RF-21, RNF-05).

## Passos

6. Figma (ler e seção): siga os passos 7 e 8 de `vostok/work/tasks/SPEC-009/TASK-08/execucao.md` (skills `figma-use` e `figma-generate-library`, página `0:1`, seção `Lote 6` conferida ou criada). Confira: a seção `Lote 6` existe e as variáveis `color/border`, `color/text`, `color/text-muted`, `space/3`, `space/4` e `space/28` e o estilo `body/sm` existem.

7. Figma, seção `Lote 6` (criar o `DescriptionList`): à direita do último nó da seção, com 80 de distância, um `COMPONENT` simples de nome `DescriptionList`, com a tradução `var(--<cor>)` → `color/<cor>`, `var(--s<N>)` → `space/<N>`, `calc(var(--space) * 28)` → `space/28` e texto `sm` → `body/sm`; cor pelo `setBoundVariableForPaint`, padding, gap e largura pelo `setBoundVariable`, texto pelo `textStyleId`; largura de traço fica como número.
   - Raiz: auto-layout vertical, largura fixa 320, altura ajustada ao conteúdo, gap 0, sem preenchimento.
   - Oito linhas `item 1` a `item 8`: auto-layout horizontal, largura preenchendo a raiz, padding `space/3` em cima e embaixo, gap `space/4`, traço só embaixo, de 1, em `color/border`. Em cada linha, o texto `Rótulo N` (`body/sm`, `color/text-muted`) com largura fixa ligada a `space/28`, e o texto `Valor N` (`body/sm`, `color/text`) com `layoutGrow = 1`.
   - Propriedades booleanas com `addComponentProperty`: `item 3` e `item 4` (padrão verdadeiro), `item 5` a `item 8` (padrão falso), cada uma ligada por `componentPropertyReferences = { visible: <id> }` à linha de mesmo número. As linhas 1 e 2 ficam sempre visíveis.
   - Descrição com exatamente duas linhas: `@ishtar-sink/vega · DescriptionList` e `src/description-list/`.
   - Tire `get_screenshot` do componente e compare com o print `description-list-360.png`; corrija a diferença.
   Confira: `get_metadata` da seção `Lote 6` lista `DescriptionList`.

8. `vostok/work/tasks/SPEC-009/figma/description-list.json` (criar): rode o passo 10 de `vostok/work/tasks/SPEC-009/TASK-08/execucao.md` com `const NOME = "DescriptionList";` e grave o objeto devolvido, sem edição, nesse caminho. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-009/figma/description-list.json"); console.log(c.name, c.type, c.unbound, c.props.length, c.assinatura)'` imprime `DescriptionList COMPONENT 0 6` e a assinatura de 8 caracteres hexadecimais.

9. `docs/figma.md` (alterar): acrescente, logo depois da última linha da tabela de `## Componentes` (a última linha que começa com `| ` antes de `## Do Figma para o código`), a linha `| DescriptionList | 6 | <id> | em dia |`, com o `id` de `description-list.json`, sem crases. Não mude as outras linhas. Confira: `grep -c '^| DescriptionList | 6 | ' docs/figma.md` imprime `1`.

10. `docs/figma-retrato.json` (alterar): rode o comando do passo 12 de `vostok/work/tasks/SPEC-009/TASK-08/execucao.md` trocando `data-table.json` por `description-list.json`. Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'console.log(require("./docs/figma-retrato.json").componentes.find((c) => c.nome === "DescriptionList").variantes)'` imprime `1`.

11. Verificação (rodar): rode o bloco inteiro. Se aparecer `faltando`, `variantes_diferentes`, `props_diferentes`, `descricao_errada`, `mapa_faltando` ou `retrato_faltando`, corrija no Figma ou nos documentos e repita os passos 8 a 10; com `sem_variavel` maior que 0, ligue o valor solto e repita o passo 8. Confira: código 0.

12. Evidência manual (gerar): tire `get_screenshot` do componente `DescriptionList` e anexe a imagem como `description-list-figma.png`. Confira: a imagem mostra as quatro linhas visíveis por padrão.

## Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "DescriptionList";
const PASTA = "description-list";
const LEITURA = "vostok/work/tasks/SPEC-009/figma/description-list.json";
const EIXOS = {};
const PROPS = ["item 3:BOOLEAN", "item 4:BOOLEAN", "item 5:BOOLEAN", "item 6:BOOLEAN", "item 7:BOOLEAN", "item 8:BOOLEAN"];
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
# evidência: figma-description-list.txt
verificar_figma
```

Resultado esperado da parte do Figma: a checagem imprime `variantes=0`, `props=6`, `faltando=0`, `variantes_diferentes=0`, `props_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`. Os comandos de prettier da tarefa incluíam `docs/figma-retrato.json` (`pnpm exec prettier --check src/description-list docs/figma-retrato.json`).

## Evidências

- `figma-description-list.txt` (automática, da verificação)
  - Título: DescriptionList no Figma, no mapa e no retrato
  - Mostra: o componente DescriptionList está no arquivo "Vega", na seção do lote 6, com a descrição do pacote e da pasta, tudo ligado a variáveis, e está no mapa e no retrato.
  - Cobre: RF-21, RNF-05
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `variantes=0`, `props=6`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o componente não foi lido de volta; se aparecer `sem_variavel=1` ou maior, há cor, espaço ou texto solto no Figma; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com as propriedades esperadas, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `description-list-figma.png` (manual): print do componente `DescriptionList` na seção `Lote 6` do arquivo "Vega", tirado com `get_screenshot` (node-id do componente) e anexado pelo agente.
  - Título: DescriptionList no Figma igual ao código
  - Mostra: a lista no Figma com quatro linhas visíveis, o rótulo numa coluna fixa e o valor ao lado, com a borda entre as linhas.
  - Cobre: RF-21
  - Onde olhar: o componente inteiro, comparado com o print `description-list-360.png`.
  - Trecho: os textos `Rótulo 1` e `Valor 1`.
  - Falha: um componente com as oito linhas visíveis por padrão, sem a borda entre as linhas ou com cores diferentes das do print do código.

## Concluída quando

- [ ] O `DescriptionList` está no arquivo "Vega" do Figma, na seção `Lote 6`, com as linhas ligadas a propriedades, cores e espaços ligados a variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-21, RNF-05).

  > Como comprovar: em `figma-description-list.txt`, ver `props=6`, `faltando=0`, `props_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `description-list-figma.png` e conferir as quatro linhas.
