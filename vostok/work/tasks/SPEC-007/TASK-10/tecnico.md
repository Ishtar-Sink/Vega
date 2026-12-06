<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `ScatterChart` em `src/scatter-chart/` sobre o núcleo `src/chart-core` e a `ChartTooltip`, e o monta como componente simples na seção `Gráficos` do Figma, com mapa e retrato.

**Como funciona**

As séries passam por `resolveSeries`: as oito primeiras recebem as cores pela posição e as demais viram uma série "Outros" em `var(--border-strong)`. Cada item de `data` é um ponto; a função `scatterPoints` liga o ponto à sua série resolvida (ou a "Outros"), descarta os pontos das séries escondidas e ordena por x, depois y e depois a posição em `data`.

Os dois eixos são lineares, com `niceDomain` sobre todos os pontos de `data` e `linearScale` nas margens comuns (`CHART_MARGIN`); há um só eixo vertical (RN-05). Cada ponto é um `circle` de raio 4 com `role="img"`, nome `markLabel(série, x, y)` e tabindex itinerante do `useChartKeyboard` com `rows: 1`, na ordem de x, e abre a `ChartTooltip` no foco ou no mouse. A largura vem do `useChartWidth`; com largura 0 nada é desenhado (CB-04).

Depois do código, a tarefa monta o componente (nó 51:336) no Figma com 3 séries × 4 pontos fixos, grade e rótulos ligados a variáveis e estilos, lê de volta o nó com o `unbound` e a assinatura FNV-1a, e grava a linha do mapa e a entrada do retrato.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/scatter-chart/scatter-chart.types.ts` | `ScatterChartProps` do contrato, com `aria-label` obrigatório e props nativas do `div` | RF-12, RF-19, [project/code-style-03] |
| `src/scatter-chart/scatter-chart.constants.ts` | Raio do ponto | RF-12 |
| `src/scatter-chart/scatter-chart.utils.ts` | Pontos visíveis com a série resolvida, em ordem de x, e o intervalo dos valores | RF-08, RF-12, RF-19, RN-01 |
| `src/scatter-chart/scatter-chart.tsx` | SVG com eixos, pontos focáveis e dica | RF-12, RF-17, RF-19, RF-20 |
| `src/scatter-chart/scatter-chart.module.css` | Raiz posicionada e movimento com tokens | RNF-04, RNF-06 |
| `src/scatter-chart/*.test.*` | Testes das funções e do componente | CT-08, CT-12 |
| Figma, seção `Gráficos` | Componente simples `ScatterChart` | RF-25 |
| `docs/figma.md`, `docs/figma-retrato.json` | Linha do mapa e entrada do retrato | RF-25, [project/prototype-01] |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Domínios dos eixos calculados sobre todos os pontos, inclusive os escondidos | Recalcular os eixos só com os visíveis | Os pontos que ficam não mudam de lugar ao esconder uma série, como a cor (RN-01). |
| Ordem do teclado por x, depois y, depois a posição em `data` | Ordem de `data` | RF-19 pede a ordem de x; o desempate deixa a ordem estável. |
| Dica com x como título e a série com y como item | Título com a série | Segue o formato comum da dica (categoria no título, séries nos itens), com x no papel da categoria. |
| Ponto de série escondida some mesmo dentro de "Outros" | Esconder "Outros" só quando todas as excedentes estão escondidas | A legenda liga e desliga pelas chaves; cada ponto pertence a uma chave. |
| Ponto com série fora de `series` é ignorado | Desenhar em "Outros" | A série não declarada não tem nome para a legenda nem para o leitor de tela. |
| Componente simples no Figma | Conjunto de variantes | A dispersão não tem prop de variação (RF-25). |

**Riscos**

- O desenho do Figma usa margem direita 8, como o passo da tarefa pedia, e o código usa `CHART_MARGIN.right` = 24, valor que mudou na TASK-03. Por isso a área de desenho do Figma é um pouco mais larga que a do código. Quem for alinhar o Figma ao código deve usar 24.
- Muitos pontos tornam o teclado lento de percorrer; Home e End do `useChartKeyboard` vão aos extremos, e a tabela do `ChartFrame` dá a leitura completa.
- Pontos sobrepostos escondem uns aos outros; a ordem de desenho segue x e o foco do teclado alcança todos.
- O `jsx-a11y` não recusou `tabIndex` em `role="img"` nos pontos SVG, e nenhum `eslint-disable` foi preciso.

**Referências**

RF-07, RF-08, RF-12, RF-17, RF-19, RF-20, RF-21, RF-25; CT-08, CT-12; CB-04; RN-01, RN-02, RN-05; RNF-04 a RNF-06, RNF-08. Arquivos em comum com a onda 4: `docs/figma.md`, `docs/figma-retrato.json` e o arquivo "Vega" do Figma (seção `Gráficos`) são divididos com a TASK-07, a TASK-08, a TASK-09 e a TASK-11; essas cinco tarefas rodam em sequência, uma de cada vez.
