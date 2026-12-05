<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria em `src/chart-core` o núcleo interno dos gráficos (cor por série, "Outros", escalas, intervalos de tempo, caminhos SVG, largura do contêiner, teclado, aviso fora do `ChartFrame` e eixo), com testes de unidade, e o helper de teste `src/test/chart.ts`.

**Como funciona**

Cada gráfico das tarefas 05 a 12 resolve as cores com `resolveSeries`: as oito primeiras séries recebem uma posição de cor (primeiro as que fixam `colorSlot`, depois as demais na ordem da lista), e as excedentes viram uma única série "Outros" na cor `var(--border-strong)`. A cor vai na marca como a string `var(--chart-N)`, nunca como valor literal, e esconder uma série só a tira de `visible`, sem renumerar as outras.

O desenho usa funções puras: `niceDomain` e `linearScale` para o eixo de valores (sempre com o zero, um só eixo), `bandScale` para as categorias, `stackValues` para empilhar positivos e negativos separados, `timeBuckets` para o eixo de tempo em hora local sem pular intervalo vazio, e `linePath`, `areaPath` e `arcPath` para os caminhos, que levantam a caneta no ponto ausente. `useChartWidth` mede o contêiner com `ResizeObserver`, e com largura zero o gráfico não desenha.

A acessibilidade fica em `useChartKeyboard` (tabindex itinerante: só a marca ativa tem `tabIndex=0`, e as setas, Home e End movem o foco dentro do SVG, sem dar a volta), em `markLabel` (nome da marca com série, categoria e valor) e no `ChartAxis`, que desenha grade e rótulos com tokens de texto e fica fora do leitor de tela. `useChartFrameWarning` avisa em desenvolvimento quando um gráfico com duas ou mais séries é usado fora do `ChartFrame`. Nada disso é exportado pelo índice; só os tipos `ChartSeries` e `ChartLabels` serão públicos, pela TASK-13.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/chart-core/chart-core.types.ts` | `ChartSeries`, `ColorSlot`, `ChartLabels`, `ResolvedSeries`, `ResolvedPalette`, `TimeBucket` e os tipos internos | Contrato da spec e base comum dos gráficos (RF-07, RF-21) |
| `src/chart-core/chart-core.constants.ts` | Textos padrão em pt-br, teto de oito cores, chave e cor de "Outros", altura e margens do SVG | RF-08, RF-21, RN-02 |
| `src/chart-core/series.utils.ts`, `resolveSeries` e `othersValue` | Cor pela posição, posição fixa, repetida com aviso, "Outros" e soma das excedentes | RF-07, RF-08, RN-01, RN-02, CT-08, CB-08 |
| `src/chart-core/scale.utils.ts` | Domínio redondo com zero, escala linear com marcas, faixas e empilhamento | RN-05, CB-02 |
| `src/chart-core/time.utils.ts` | Intervalos regulares por hora e por dia, em hora local | CB-09 |
| `src/chart-core/path.utils.ts` | Linha e área que quebram no ponto ausente; arco da rosca | CB-09, RF-11 |
| `src/chart-core/format.utils.ts` | Formatação padrão no `locale` e nome acessível da marca | RF-19, RF-21 |
| `src/chart-core/keyboard.utils.ts`, `use-chart-keyboard.ts` | Movimento em grade e tabindex itinerante | RF-19 |
| `src/chart-core/use-chart-width.ts` | Largura do contêiner com `ResizeObserver` | RF-20, CT-19, CB-04 |
| `src/chart-core/chart-frame-context.ts` | Contexto do `ChartFrame` e aviso fora dele | RF-18, RN-03 |
| `src/chart-core/chart-axis.tsx`, `chart-core.module.css` | Eixo com grade e rótulos; classes de marca, foco, esmaecimento e movimento reduzido | RNF-06, RNF-08 |
| `src/test/chart.ts` | `ResizeObserver` falso com largura controlada para os testes | CT-19 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Escalas, empilhamento, tempo e caminhos escritos à mão, em funções puras pequenas | `d3-scale`, `d3-shape` ou `d3-time` | Seriam dependências de runtime novas, proibidas pelo RNF-03 e pela decisão 6 da spec; o que os gráficos precisam (linear, faixas, pilha, arco) cabe em poucas linhas testáveis e pesa pouco no limite de 40 KB (RNF-07). |
| Intervalos de tempo em hora local, com `setHours(h + 1)` e `setDate(d + 1)` | Intervalos em UTC | O usuário lê "08:00" no fuso dele e o dia vira à meia-noite local; em UTC, um dado das 23h30 em São Paulo cairia no dia seguinte. O teste fixa `TZ=America/Sao_Paulo` para ser determinístico ([project/testing-06]). |
| Passo do eixo em 1, 2, 2,5 ou 5 × 10ⁿ, com o zero sempre no domínio | Domínio do mínimo ao máximo dos dados | Marcas redondas são legíveis, e a base no zero evita barras que exageram diferenças; mantém um só eixo vertical (RN-05). |
| Negativos empilhados para baixo do zero, separados dos positivos | Pilha corrida somando com sinal | Na pilha corrida, um negativo esconde parte de um positivo; o CB-02 pede as partes separadas. |
| Tabindex itinerante, com o foco movido para o elemento `[data-row][data-column]` dentro do SVG | `aria-activedescendant` no SVG | O foco real na marca faz o leitor de tela ler o nome dela e abre a dica pelo `onFocus`, sem depender do suporte a `aria-activedescendant` em SVG (RF-19). |
| Setas param nas bordas, sem dar a volta | Dar a volta da última à primeira | A spec fixa limite nas bordas; dar a volta confunde quem navega sem ver o gráfico (CT-18). |
| Posição ativa limitada ao tamanho atual da grade | Voltar à primeira marca quando a grade muda | Esconder uma série encolhe a grade; limitar mantém a parada de Tab numa marca que existe sem perder o lugar. |
| Série com `colorSlot` repetido recebe a menor posição livre e avisa | Lançar erro ou aceitar duas séries com a mesma cor | O CB-08 pede o aviso em desenvolvimento e a próxima livre; erro quebraria a tela em produção. |
| `useChartWidth` lê a largura com `getBoundingClientRect` assim que o contêiner é ligado e segue com o `ResizeObserver` | Só o `ResizeObserver`, como o plano previa | Corrigido na conferência do print: no print headless o primeiro aviso do observador chegava depois da pintura e o gráfico saía vazio. Com a leitura na ligação o gráfico desenha já no primeiro quadro. O teste `draws at once with the width read when the container is attached` cobre o caso. |
| Eixo com `aria-hidden` e rótulos em `var(--text-muted)` | Eixo acessível com texto colorido pela série | Os valores já estão no nome de cada marca e na tabela; o texto nunca usa a cor da série (RNF-08). |
| Comparação de tamanho no `dist/index.js` como publicado | Minificar de novo para medir | O build de biblioteca ES do Vite não tira os espaços; medir o arquivo publicado é estável e mais conservador para o limite de 40 KB, que a TASK-13 confere com o número do baseline. |
| Arquivo extra `keyboard.utils.ts` com `nextPosition` e `clampPosition` | Lógica de teclas dentro do hook | [project/code-style-09]: funções puras ficam em `*.utils.ts` e são testadas sem React. |

**Correções da conferência do print**

O usuário conferiu o print `chart-core-360.png` e apontou dois defeitos. Cada um ganhou um teste de regressão.

- `CHART_MARGIN.right` passou de 8 para 24, porque o último rótulo do eixo de horas ("12:00") saía cortado. O teste `leaves room on the right for half of the last bottom label`, em `chart-core.constants.test.ts`, fixa o valor 24.
- `useChartWidth` passou a ler a largura com `getBoundingClientRect` na ligação do contêiner. Antes, o print headless saía sem gráficos. O teste `draws at once with the width read when the container is attached` cobre a correção.

**Desvios do executor**

- `KeyboardEvent` sem argumento de tipo no teclado, por causa do ESLint.
- `Fragment` por marca no `ChartAxis`, com `key` em cada par de grade e rótulo.
- O anel completo do `arcPath` desenhado em dois subcaminhos, o círculo externo e o interno, em vez de um arco só.

**Como foi verificado**

Os 12 arquivos de teste e os 70 testes de `src/chart-core` passam. TypeScript, ESLint e Prettier passam, não há cor literal, nenhum arquivo de produção passa de 200 linhas e nada do núcleo é exportado pelo índice. O print `chart-core-360.png` mostra, nos dois temas, as oito barras coloridas mais "Outros", os rótulos dos eixos em cinza e a linha interrompida às 10:00. O aviso "Falha apareceu: `src/chart-core`" na EV-01 é um falso positivo: o texto da Falha cita a pasta, que aparece legitimamente na saída.

**Riscos**

- `resolveSeries` emite o aviso do CB-08 durante o desenho, então ele pode sair mais de uma vez em desenvolvimento; é só aviso de console, coberto por `does not warn in production`.
- Os gráficos precisam juntar o `ref` do usuário com o `ref` de `useChartWidth`; isso fica em cada componente (tarefas 05 a 12), porque o núcleo não muda a assinatura do hook.
- Erro de ponto flutuante nas marcas do eixo (0,1 × 3) é coberto pelo arredondamento a 12 dígitos e pelo teste `makes nice ticks`.
- A troca de `TZ` em tempo de execução depende de o Vitest rodar cada arquivo em processo próprio; conferido no planejamento com Vitest 5 e coberto por `buckets by local day, not UTC`.
- O número do `dist/index.js` pode mudar entre o baseline e a finalização se a TASK-02 for executada no meio; o baseline marca esse comando como `(muda)`.

**Referências**

RF-07, RF-08, RF-18, RF-19, RF-20, RF-21; CT-08, CT-19; CB-02, CB-04, CB-08, CB-09; RN-01, RN-02, RN-05; RNF-03, RNF-06, RNF-07, RNF-08; decisão 6 da spec. Arquivos em comum com a onda 2: nenhum; a TASK-02 muda `src/theme/` e a TASK-04 muda `docs/figma.md`, e esta tarefa só lê `src/theme/tokens.css`.
