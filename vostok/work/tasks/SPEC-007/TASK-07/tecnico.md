<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `BarChart` em `src/bar-chart/`, sobre o núcleo `src/chart-core` e a `ChartTooltip`, e o monta no Figma como conjunto de seis variantes.

**Como funciona**

O componente lê as categorias dos dados: textos na ordem em que aparecem ou, com datas, os baldes de hora ou de dia do núcleo, com as horas sem dado no eixo e sem barra. Uma matriz soma os valores por série e por categoria, e as séries a partir da 9ª viram a série "Outros", somada. Uma função pura calcula os retângulos para as duas orientações e os três modos; no empilhado, positivos sobem e negativos descem a partir do zero.

O SVG tem `role="group"` com o `aria-label` de quem usa, e cada barra é uma marca `role="img"` com nome de série, categoria e valor, cor por `var(--chart-N)` e tabindex itinerante do `useChartKeyboard`. Mouse e foco abrem a `ChartTooltip` com todas as séries da categoria; as demais categorias ficam esmaecidas pela classe `dimmed` do núcleo. Fora do `ChartFrame`, com duas séries ou mais, o hook do núcleo avisa no console.

No Figma, o conjunto `BarChart` (nó 47:518) entra na seção `Gráficos` com as combinações de `orientation` e `layout`, desenhado com os dados fixos e ligado às variáveis `chart/N`, `color/border` e `color/text-muted`; a leitura de volta vira `bar-chart.json`, a linha do mapa e a entrada do retrato. A verificação deu `variantes=6` e `unbound=0`, ou seja, nenhuma cor fora das variáveis.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/bar-chart/bar-chart.types.ts` | `BarChartProps` do contrato, com `aria-label` obrigatório e props nativas; `BarCategory`, `BarRect`, `BarGeometry` | RF-09, RF-19, RF-21 |
| `src/bar-chart/bar-chart.constants.ts` | Folgas das faixas e padrões de orientação e modo | RF-09 |
| `src/bar-chart/bar-chart.utils.ts`, `barCategories`, `barMatrix`, `barGeometry` | Categorias, matriz com "Outros" e retângulos nos seis modos | RF-08, RF-09, CB-02, CB-09 |
| `src/bar-chart/use-bar-chart.ts`, `useBarChart` | Largura, cores, teclado, estado da dica e aviso fora do quadro | RF-07, RF-17, RF-18, RF-19, RF-20 |
| `src/bar-chart/bar-chart.tsx`, `BarChart` | SVG, eixos, marcas e dica | RF-09, RF-17, RF-19 |
| `src/bar-chart/bar-chart.module.css` | Raiz que ancora a dica, só com tokens | RNF-04, RNF-06 |
| `src/bar-chart/*.test.ts(x)` | Testes do componente e das funções puras | CT-06, CT-08, CT-09, CT-16, CT-18, CB-02, CB-09 |
| `docs/figma.md`, `docs/figma-retrato.json` | Linha `BarChart` do lote 5 e entrada no retrato | RF-25 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| `single` com duas séries visíveis ou mais desenha como `grouped`. | Desenhar só a primeira série; sobrepor as barras. | Esconder séries contradiz a legenda, e barras sobrepostas escondem valores; o critério é nunca perder dado na tela. |
| Itens repetidos da mesma categoria ou do mesmo balde de tempo se somam. | Usar o primeiro item; recusar. | O monitor de uso passa eventos por hora; somar é o que o eixo de tempo sugere e não exige pré-agregação. |
| Data sem `timeBucket` usa `day`. | Exigir `timeBucket` com datas; usar a hora. | O contrato deixa `timeBucket` opcional; o dia é o balde menos denso e o mais comum. |
| Balde sem dado fica no eixo, sem marca e fora do teclado (`data-column` só conta as categorias com dado). | Barra de altura zero com valor 0. | Valor zero diria "zero uso", não "sem dado" (CB-09); a marca vazia também criaria uma parada de teclado sem conteúdo. |
| A medição de largura fica num `div` interno; o `ref` de quem usa vai para a raiz. | Fundir os dois `ref` numa função. | Sem utilitário de fusão no projeto, e mutar o `ref` recebido esbarra nas regras do `react-hooks`; o `div` interno não muda o layout. |
| A dica mostra todas as séries visíveis da categoria, ancorada no topo da barra (ou no fim, na horizontal). | Só a série da barra. | RF-17 e CT-16 pedem categoria, séries e valores; ler a categoria inteira evita passar o mouse em cada pedaço da pilha. |
| Variante `single` do Figma com uma série só. | Três séries, como as outras variantes. | Com três séries o modo simples desenha igual ao agrupado; uma série mostra o que o modo é. |
| O `BarChart` desestrutura o retorno do `useBarChart` antes de usar os valores. | Usar o objeto retornado direto no JSX. | A regra `react-hooks/refs` recusa ler o objeto do hook, que carrega `ref`, durante a renderização. |
| Transição das marcas só pela classe `mark` do núcleo. | Transição própria no CSS do `BarChart`. | Um só lugar para o movimento e para o bloco de `prefers-reduced-motion`; o teste de RNF-06 lê os dois CSS. |

**Riscos**

- No teste de hover, o `userEvent` usa `pointerEventsCheck: 0`. Nos testes as classes do CSS não têm escopo, e o `.root` da `ChartTooltip` vaza e cobre a barra, o que faria a checagem de `pointer-events` recusar o clique. Quem escrever um teste de mouse novo neste gráfico precisa do mesmo ajuste.
- A semântica de `bandScale(...).map` (início ou centro da faixa) e a forma de entrada de `stackValues` vêm da TASK-03: o passo 1 manda conferir nos testes do núcleo antes de escrever a geometria.
- O `jsx-a11y` não recusou `tabIndex` em `role="img"` nas marcas SVG, e nenhum `eslint-disable` foi preciso no gráfico.
- Nenhum arquivo passou de 200 linhas (o maior, `bar-chart.utils.ts`, tem 140), então a geometria ficou no mesmo arquivo.
- Datas dependem do fuso: os testes fixam `America/Sao_Paulo`, como os do núcleo.
- No Figma, as coordenadas são recalculadas no script com as mesmas contas do código; o print `bar-chart-figma.png` mostra as seis variantes e confere a diferença.

**Referências**

RF-07, RF-08, RF-09, RF-17, RF-18, RF-19, RF-20, RF-21, RF-25; CT-06, CT-08, CT-09, CT-16, CT-18 (parte do `BarChart`), CT-17 (aviso fora do quadro); CB-02, CB-04, CB-09; RN-01, RN-02; RNF-04, RNF-05, RNF-06, RNF-08. Arquivos em comum com a onda 4: `docs/figma.md`, `docs/figma-retrato.json` e o arquivo "Vega" do Figma (seção `Gráficos`) são alterados também pela TASK-08, TASK-09, TASK-10 e TASK-11; as cinco rodam em sequência, nessa ordem, cada uma acrescentando a própria linha e a própria entrada.
