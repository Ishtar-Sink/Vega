<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `LineChart` em `src/line-chart/`, com linha, área e área empilhada, linha-guia e dica do ponto mais próximo, sobre o núcleo `src/chart-core` e a `ChartTooltip`, e o monta no Figma como conjunto de três variantes.

**Como funciona**

O componente lê as colunas de x: números distintos em ordem crescente ou, com datas, os baldes de hora ou de dia do núcleo, com o balde sem dado mantido no eixo. Uma matriz soma os valores por série e por coluna, com as séries a partir da 9ª somadas em "Outros". A geometria põe as colunas de tempo num passo regular e as numéricas numa escala linear; os pontos vão no topo de cada par de valores (empilhados na área empilhada), e os caminhos do núcleo quebram a linha e a área no balde vazio.

O SVG tem `role="group"` com o `aria-label` de quem usa. O movimento do mouse acha a coluna com dado mais próxima, desenha a linha-guia (movida por `transform`, com transição pelos tokens de movimento) e abre a `ChartTooltip` com todas as séries daquele x. Cada ponto é um `circle` `role="img"` com nome de série, x e valor e tabindex itinerante; o ponto aparece na coluna ativa e com o foco, que também abre a dica. Fora do `ChartFrame`, com duas séries ou mais, o hook do núcleo avisa no console.

No Figma, o conjunto `LineChart` (nó 49:436, com três variantes) entra na seção `Gráficos`, à direita do último nó da seção, com os caminhos desenhados como vetores ligados às variáveis `chart/N`; a leitura de volta vira `line-chart.json`, a linha do mapa e a entrada do retrato. Os caminhos de vetor do Figma usam coordenadas separadas por espaço, e não por vírgula; quem gerar o desenho a partir do `d` do SVG precisa converter o formato.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/line-chart/line-chart.types.ts` | `LineChartProps` do contrato, com `aria-label` obrigatório e props nativas; `LineColumn`, `LinePoint`, `LineGeometry` | RF-10, RF-19, RF-21 |
| `src/line-chart/line-chart.constants.ts` | Variante padrão, raio do ponto, máximo de rótulos de tempo | RF-10 |
| `src/line-chart/line-chart.utils.ts`, `lineColumns`, `lineMatrix`, `lineGeometry`, `nearestColumn` | Colunas, matriz com "Outros", caminhos das três variantes e coluna mais próxima | RF-08, RF-10, CB-09 |
| `src/line-chart/use-line-chart.ts`, `useLineChart` | Largura, cores, teclado, coluna ativa, dica e aviso fora do quadro | RF-07, RF-17, RF-18, RF-19, RF-20 |
| `src/line-chart/line-chart.tsx`, `LineChart` | SVG, eixos, linhas, áreas, linha-guia, pontos e dica | RF-10, RF-17, RF-19 |
| `src/line-chart/line-chart.module.css` | Traço, área a 0,24, ponto, linha-guia, transições e movimento reduzido | RNF-04, RNF-06 |
| `src/line-chart/*.test.ts(x)` | Testes do componente e das funções puras | CT-08, CT-10, CB-09 |
| `docs/figma.md`, `docs/figma-retrato.json` | Linha `LineChart` do lote 5 e entrada no retrato | RF-25 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Eixo de tempo em passo regular pelo índice do balde. | Escala linear sobre o horário. | O índice mantém o intervalo regular mesmo na troca de horário de verão e casa com o eixo do `BarChart` (CB-09). |
| x numérico numa escala linear do menor ao maior, sem incluir o zero. | `niceDomain`, que inclui o zero. | Com x como anos ou índices altos, incluir o zero espremeria os pontos num canto. |
| A dica do mouse mostra todas as séries da coluna mais próxima com dado. | Só a série sob o cursor. | RF-10 pede a dica do ponto mais próximo na linha-guia; ler o x inteiro é o uso comum e evita mirar em linhas finas. |
| Pontos visíveis só na coluna ativa e com o foco. | Pontos sempre visíveis. | Com dados por hora, pontos em todas as colunas poluem o desenho; o foco e a coluna ativa mostram onde o leitor está. |
| Área com `opacity: 0.24` na classe, sobre a cor da série. | `color-mix` ou um token novo de opacidade. | A opacidade é um número, não uma cor (RNF-04); um token novo fica fora do escopo da spec. |
| Linha-guia movida por `transform` com transição. | Trocar `x1` e `x2` a cada movimento. | Atributos de geometria não animam por CSS; a transição cumpre RNF-06 e para com movimento reduzido. |
| Mesma estrutura de raiz, medição e dica do `BarChart`. | Estrutura própria. | Os gráficos se comportam igual para quem usa e para os testes. |

**Riscos**

- A forma de entrada de `stackValues` e de `areaPath` vem da TASK-03; o passo 6 junta as áreas por trecho contínuo e o teste `breaks the line and the area at an empty column` acusa um formato diferente.
- O `jsx-a11y` não recusou `tabIndex` em `role="img"` nos pontos SVG, e nenhum `eslint-disable` foi preciso.
- O cálculo do mouse depende de `getBoundingClientRect`, ausente no jsdom; o teste o simula, e o print `line-chart-360.png` confere no navegador.
- Nenhum arquivo passou de 200 linhas (o maior, `line-chart.utils.ts`, tem 166), então a geometria ficou no mesmo arquivo.

**Referências**

RF-07, RF-08, RF-10, RF-17, RF-18, RF-19, RF-20, RF-21, RF-25; CT-08, CT-10; CB-04, CB-09; RN-01, RN-02, RN-05; RNF-04, RNF-05, RNF-06, RNF-08. Arquivos em comum com a onda 4: `docs/figma.md`, `docs/figma-retrato.json` e o arquivo "Vega" do Figma (seção `Gráficos`) são alterados também pela TASK-07, TASK-09, TASK-10 e TASK-11; as cinco rodam em sequência, cada uma acrescentando a própria linha e a própria entrada. A TASK-07 vem antes na ordem natural, e o `BarChart` serve de modelo quando já existir; sem ele, o passo a passo desta tarefa basta.
