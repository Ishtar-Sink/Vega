<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `Heatmap` em `src/heatmap/` sobre o núcleo `src/chart-core` e a `ChartTooltip`, com a escala de `--chart-1` por `color-mix`, e o monta como componente simples na seção `Gráficos` do Figma, com mapa e retrato.

**Como funciona**

Os dados viram uma matriz `rows × columns`: valores da mesma célula se somam e célula sem dado vale 0. A intensidade de cada célula é `round(100 × valor / máximo)`, de 0 a 100, e vale 0 quando o máximo é 0 (CB-05). O componente grava a intensidade em `data-intensity` e na variável CSS `--intensity` da célula; o CSS pinta a célula com `color-mix(in oklab, var(--chart-1) var(--intensity), var(--surface-muted))`, então a cor nunca aparece literal no código (decisão 22 da spec).

As células têm 20 px de altura e dividem a largura útil entre as colunas; os rótulos das linhas ficam à esquerda e os das colunas embaixo, espaçados para não se encostarem em 360 px. Cada célula é um `rect` com `role="img"`, nome `markLabel(linha, coluna, valor)` e tabindex itinerante do `useChartKeyboard` em grade, e abre a `ChartTooltip` no foco ou no mouse. A largura vem do `useChartWidth`; com largura 0 nada é desenhado (CB-04).

A prop `labels` é aceita pelo contrato, mas o mapa de calor ainda não a usa, porque os rótulos de linha e de coluna já vêm dos dados. Ela é desestruturada como `_labels`, com um `eslint-disable-next-line` justificado por comentário.

Depois do código, a tarefa monta o componente (nó 52:336) no Figma com uma grade 7 × 24 fixa: células ligadas a `chart/1` com a opacidade da camada pela intensidade, sobre uma base ligada a `color/surface-muted`; lê de volta o nó com o `unbound` e a assinatura FNV-1a, e grava a linha do mapa e a entrada do retrato. A grade tem 168 células, e a escala vem da opacidade da camada.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/heatmap/heatmap.types.ts` | `HeatmapProps` do contrato, com `aria-label` obrigatório e props nativas do `div` | RF-13, RF-19, [project/code-style-03] |
| `src/heatmap/heatmap.constants.ts` | Altura da célula, separação e espaço mínimo dos rótulos | RF-13 |
| `src/heatmap/heatmap.utils.ts` | Matriz de valores, máximo, intensidade e passo dos rótulos | RF-13, CB-05 |
| `src/heatmap/heatmap.tsx` | SVG com rótulos, células focáveis em grade e dica | RF-13, RF-17, RF-19, RF-20 |
| `src/heatmap/heatmap.module.css` | Cor da célula por `color-mix` e movimento com tokens | RF-13, RNF-04, RNF-06 |
| `src/heatmap/*.test.*` | Testes das funções e do componente | CT-13, CB-05 |
| Figma, seção `Gráficos` | Componente simples `Heatmap` | RF-25 |
| `docs/figma.md`, `docs/figma-retrato.json` | Linha do mapa e entrada do retrato | RF-25, [project/prototype-01] |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Intensidade numa variável CSS `--intensity` por célula e a fórmula `color-mix` no CSS | `style={{ fill: 'color-mix(...)' }}` montado no componente | O CSS fica com a cor (só tokens), e o jsdom dos testes guarda a variável, enquanto pode descartar um `fill` com `color-mix`. A cor final é a mesma. |
| Valores repetidos na mesma célula são somados | Usar o último valor | Contagens por hora chegam em vários registros; somar não perde dados. |
| Valor negativo vale intensidade 0 | Escala divergente | A spec deixa paletas divergentes fora do escopo. |
| Rótulos das colunas a cada N colunas, pelo espaço disponível | Todos os rótulos | Em 360 px, 24 rótulos de hora se sobrepõem. |
| Sem aviso de `ChartFrame` | Chamar `useChartFrameWarning` | O mapa de calor não tem séries, e a regra de duas ou mais séries não se aplica. |
| No Figma, opacidade da camada sobre a base | Uma variável por nível de intensidade | O Figma não tem `color-mix`; `chart/1` com opacidade sobre `color/surface-muted` dá a mesma mistura, com as cores ligadas a variáveis. |
| `labels` aceita e ignorada, com `eslint-disable` justificado. | Remover a prop do contrato; usá-la nos rótulos. | O contrato comum dos gráficos prevê `labels`; usá-la ficou fora do escopo da tarefa. |
| Componente simples no Figma | Conjunto de variantes | O mapa de calor não tem prop de variação (RF-25). |

**Riscos**

- `color-mix()` exige navegador recente; a spec já assume o suporte nas premissas.
- 168 marcas SVG por mapa pesam pouco, mas grades muito maiores ficam lentas de percorrer pelo teclado; a tabela do `ChartFrame` dá a leitura completa.
- No teste de movimento, as declarações `transition: none` do bloco de movimento reduzido ficam fora da checagem de `var(--motion-`; só as demais transições precisam do token.
- O `jsx-a11y` não recusou `tabIndex` em `role="img"` nas células SVG; o único `eslint-disable` do gráfico é o de `labels`.

**Referências**

RF-13, RF-17, RF-19, RF-20, RF-21, RF-25; CT-13; CB-04, CB-05; RNF-04 a RNF-06, RNF-08; decisão 22 da spec. Arquivos em comum com a onda 4: `docs/figma.md`, `docs/figma-retrato.json` e o arquivo "Vega" do Figma (seção `Gráficos`) são divididos com a TASK-07, a TASK-08, a TASK-09 e a TASK-10; essas cinco tarefas rodam em sequência, uma de cada vez.
