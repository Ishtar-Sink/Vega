<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `ChartFrame`, o quadro que dá título, legenda, alternância entre gráfico e tabela, estado vazio e o contexto que silencia o aviso dos gráficos, e o leva ao Figma como componente simples.

**Como funciona**

O quadro é um `<figure>` com `<figcaption>` (título e descrição), uma barra com o `ChartLegend` e o `Button` de alternância, e uma área que mostra uma de três coisas: o gráfico filho, a tabela ou o `EmptyState`. O gráfico filho é uma função `children({ hiddenKeys })`, chamada dentro do `ChartFrameContext.Provider`, de modo que qualquer gráfico de `src/` sabe que está no quadro e não emite o aviso de RF-18. As séries desligadas ficam num hook próprio que funciona controlado (`hiddenKeys` e `onHiddenKeysChange`) ou não controlado (estado interno), e a legenda só chama `toggle(keys)`.

A legenda só aparece com duas ou mais séries (CB-03). Com todas as séries desligadas, ou com `data` vazio, a área mostra o `EmptyState` com `labels.empty`, mas a legenda continua na tela para religar (CB-01, FA-04). A tabela é um subcomponente com `<caption>` só para leitor de tela (o título já está visível no `figcaption`), uma coluna por `columns` e uma linha por item de `data`, com os números formatados pelo `format` da coluna ou pelo `defaultFormatValue` do núcleo.

Depois do código, a tarefa monta o componente no arquivo "Vega" do Figma, na seção `Gráficos`, usando instâncias do `ChartLegend`, do `Button` e do `BarChart` já desenhados nas tarefas anteriores, lê o resultado de volta com a contagem de valores soltos e a assinatura, e grava a linha do mapa e a entrada do retrato.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/chart-frame/chart-frame.types.ts` | `ChartFrameProps` (contrato da spec mais as props nativas de `figure`), `ChartFrameColumn` e `ChartFrameTableProps` | RF-18, RF-21, [project/code-style-03] |
| `src/chart-frame/chart-frame.constants.ts` | Valor fixo `{ inFrame: true }` do contexto | Evita render extra dos filhos a cada render do quadro |
| `src/chart-frame/chart-frame.utils.ts` | `toggleKeys`, `allSeriesHidden`, `formatCell`, `isNumericColumn` | RF-16, CB-01, CT-17 |
| `src/chart-frame/use-chart-frame.ts` | `useHiddenKeys`, controlado ou não | RF-16 |
| `src/chart-frame/chart-frame-table.tsx` | Tabela com `caption`, cabeçalhos `scope="col"` e números à direita | RF-18, CT-17, RN-03 |
| `src/chart-frame/chart-frame.tsx` | O quadro, a troca de vista e o contexto | RF-18, CB-01, CB-03 |
| `src/chart-frame/chart-frame.module.css` | Superfície com borda, cabeçalho, barra que quebra linha, tabela rolável, transição de linha com `--motion-*` | RNF-04, RNF-06, RNF-08 |
| `src/chart-frame/*.test.*` | Testes de CT-07, CT-15, CT-17, CB-01, CB-03, axe, movimento e cor de texto | RNF-05 |
| Figma, seção `Gráficos` | Componente simples `ChartFrame` com instâncias | RF-25 |
| `vostok/work/tasks/SPEC-007/figma/chart-frame.json`, `docs/figma.md`, `docs/figma-retrato.json` | Leitura de volta, linha do mapa (lote 5) e entrada do retrato | RF-25, [project/prototype-01] |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| D-01: `<figure>` com `<figcaption>` contendo título e descrição. | `<section>` com `<h3>`. | Um nível de título fixo quebraria a hierarquia da página do produto; `figure` dá ao quadro o nome do título sem impor nível. |
| D-02: Gráfico filho por função `children({ hiddenKeys })`. | Clonar o filho e injetar `hiddenKeys` por `cloneElement`. | É o contrato da spec, é tipado, e o produto vê de onde vem o estado. |
| D-03: Botão de alternância com o texto que muda (`Ver tabela` / `Ver gráfico`), `aria-controls` na área, sem `aria-pressed`. | `aria-pressed` com texto fixo; abas (`Tabs`). | O texto já diz a ação, como CT-17 pede; `aria-pressed` com texto que muda anuncia o estado em dobro; abas para duas vistas do mesmo dado pesariam mais na barra a 360 px. |
| D-04: `hiddenKeys` controlado ou não pelo mesmo hook; no controlado, o quadro só avisa (`onHiddenKeysChange`) e não muda sozinho. | Só controlado; ou guardar uma cópia interna mesmo com a prop. | RF-16 pede os dois modos; a cópia interna dessincronizaria do produto. |
| D-05: A tabela mostra todas as colunas declaradas, mesmo com séries desligadas. | Esconder as colunas cuja `key` é de série desligada. | `columns` é genérico (`key: string`), não ligado às séries; a tabela é a alternativa acessível e deve ter todos os dados (RN-03). |
| D-06: Vazio quando `data` está vazio ou, na vista de gráfico, quando todas as séries estão desligadas; sem dados, o botão de alternância some. | Mostrar a tabela vazia ou desabilitar o botão. | CB-01 e FA-04 pedem o `EmptyState` no lugar do gráfico; uma tabela sem linhas não ajuda ninguém. |
| D-07: `EmptyState` com `description=""`. | Novo rótulo em `ChartLabels` para a descrição. | `ChartLabels` é contrato da spec e não tem esse texto; o título do vazio basta. |
| D-08: Tabela dentro de uma região rolável e focável (`role="region"`, `tabIndex=0`, nome do título). | Deixar a tabela vazar ou encolher as colunas. | A 360 px uma tabela de muitas colunas precisa rolar, e a rolagem precisa ser alcançável pelo teclado ([project/accessibility-02]). |
| D-09: Transição só no fundo da linha da tabela ao passar o mouse, com `--motion-fast` e o bloco de movimento reduzido. | Animar a troca entre gráfico e tabela. | Animar a troca atrasa a leitura e exige medir alturas; a transição curta de linha atende RNF-06 sem custo. |
| D-10: No Figma, `ChartFrame` usa instâncias de `ChartLegend`, `Button` (`variant=ghost, size=md, state=default`) e `BarChart` (`orientation=vertical, layout=grouped`). | Desenhar a legenda e as barras dentro do quadro. | Instâncias acompanham as mudanças dos componentes e a checagem confere isso. |

**Riscos**

- Os testes de CT-07 e CT-15 dependem de como o `BarChart` e o `DonutChart` marcam as séries (`data-series`, `style.fill`, o texto do total); o passo de leitura manda conferir nos testes das TASK-07 e TASK-09 antes de escrever os seletores.
- O aviso de RF-18 vem do `BarChart` (TASK-07); se ele não usar o contexto, o teste `warns when a chart with two series is used outside a frame` falha aqui e a correção é na TASK-07, com a tarefa bloqueada até lá.
- O print clica no botão por `setTimeout` dentro do tempo virtual do Chrome; se o clique não acontecer, o quadro do meio aparece com o gráfico e a Falha da evidência aponta isso.
- No Figma, a instância de `ChartLegend` depende do componente da TASK-05; se ele faltar, o passo 11 para a tarefa.

**Desvios da execução**

- A `figure` ganhou `aria-labelledby` apontando para o título. O jsdom não tira o nome acessível do `figcaption`, e os testes procuram a figura pelo nome.
- Os testes usam `userEvent.setup({ pointerEventsCheck: PointerEventsCheckLevel.Never })`. No Vitest as classes do CSS não têm escopo, então o `pointer-events: none` da `ChartTooltip` vaza para a raiz do quadro e bloquearia os cliques.
- A região rolável da tabela tem `eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex`. O `tabIndex={0}` é intencional: sem ele, quem usa só o teclado não rola a tabela a 360 px.
- Em `docs/figma-retrato.json`, `Checkbox` e `CheckIcon` foram trocados de lugar. Estavam fora da ordem por nome desde tarefas anteriores, e a checagem `retrato_fora_de_ordem` pedia a ordem certa. O usuário autorizou a troca.

**Conhecido e aceito**

- No print `chart-frame-360.png`, o quadro vazio sai cortado embaixo. O usuário conferiu e aceitou a imagem assim.
- No desenho do Figma (nó 53:336), a série "Revisão" aparece desligada na legenda e as barras dela continuam no gráfico. O usuário aceitou.

**Como foi verificado**

- `pnpm vitest run src/chart-frame`: 22 testes passam em 2 arquivos, com código de saída 0.
- TypeScript, ESLint e Prettier em `src/chart-frame`, a busca por cor literal e unidade solta no CSS e o limite de 200 linhas por arquivo de produção terminam com código 0.
- A leitura do Figma termina com `componente=ChartFrame`, `instancias_faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
- A regressão contra o baseline passou: 5 comandos iguais e 2 mudanças esperadas.

**Referências**

RF-16, RF-18, RF-21, RF-25; RN-01, RN-03; CT-07, CT-15, CT-17; CB-01, CB-03; FA-04; RNF-04, RNF-05, RNF-06, RNF-08. Na onda 5, a TASK-12 está sozinha: nenhum arquivo em comum na mesma onda. `docs/figma.md` e `docs/figma-retrato.json` também são alterados pelas TASK-05 a TASK-11, em ondas anteriores, e conferidos pela TASK-13.
