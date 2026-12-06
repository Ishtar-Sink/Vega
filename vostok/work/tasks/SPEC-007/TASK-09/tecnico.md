<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `DonutChart` em `src/donut-chart/` sobre o núcleo `src/chart-core` e a `ChartTooltip`, e o monta como componente simples na seção `Gráficos` do Figma, com mapa e retrato.

**Como funciona**

O componente soma os valores por categoria, pega as seis primeiras categorias da lista `categories` (a cor vem da posição de cada uma, por `resolveSeries`) e junta as demais numa fatia "Outros" na cor `var(--border-strong)`. As fatias de `hiddenKeys` saem antes do cálculo, então o total do centro soma só as visíveis e as cores das que ficam não mudam (RN-01).

Os ângulos são proporcionais aos valores, começando no topo e no sentido horário; uma fatia abaixo de 0,02 rad sobe para esse mínimo e a diferença sai das maiores, na proporção de cada uma (CB-06). Cada fatia é um `path` com `role="img"`, nome `markLabel(aria-label, categoria, valor)`, tabindex itinerante do `useChartKeyboard` com `rows: 1`, e abre a `ChartTooltip` no foco ou no mouse. A largura vem do `useChartWidth`; com largura 0 nada é desenhado (CB-04).

A largura é medida num `div.plot` interno, que envolve só o SVG, e não na raiz. O `arcPath` do núcleo mede o ângulo a partir das 12 horas, e o componente soma `π/2` aos ângulos de início e de fim antes de chamá-lo, para que a primeira fatia comece no topo e siga no sentido horário.

Depois do código, a tarefa monta o componente (nó 50:342) no Figma com dados fixos (quatro fatias, total 100), com as fatias como elipses com `arcData` ligadas a `chart/1` a `chart/4`, lê de volta o nó com o `unbound` e a assinatura FNV-1a, e grava a linha do mapa e a entrada do retrato.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/donut-chart/donut-chart.types.ts` | `DonutChartProps` do contrato, com `aria-label` obrigatório e props nativas do `div` | RF-11, RF-19, [project/code-style-03] |
| `src/donut-chart/donut-chart.constants.ts` | Seis fatias, ângulo mínimo, furo de 60% e separação de 2 px | RF-11, CB-06, decisão 23 da spec |
| `src/donut-chart/donut-chart.utils.ts` | Soma por categoria, fatias com "Outros", ângulos e total | RF-11, CB-06, RN-01 |
| `src/donut-chart/donut-chart.tsx` | SVG com as fatias focáveis, a dica e o total no centro | RF-11, RF-17, RF-19, RF-20 |
| `src/donut-chart/donut-chart.module.css` | Separação na cor da superfície, total com token de texto, movimento com tokens | RNF-04, RNF-06, RNF-08 |
| `src/donut-chart/*.test.*` | Testes das funções e do componente | CT-11, CT-18, CB-06 |
| Figma, seção `Gráficos` | Componente simples `DonutChart` | RF-25 |
| `docs/figma.md`, `docs/figma-retrato.json` | Linha do mapa e entrada do retrato | RF-25, [project/prototype-01] |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Cor das seis fatias por `resolveSeries` sobre as seis primeiras categorias | Calcular `var(--chart-N)` pelo índice no próprio componente | Respeita o `colorSlot` e o aviso de posição repetida do núcleo (RF-07, CB-08) sem repetir a regra. |
| "Outros" soma só as categorias excedentes visíveis e some quando todas estão escondidas | Esconder "Outros" só pela chave `__others__` | A legenda do `ChartFrame` liga e desliga pelas `keys` de cada item, como em `resolveSeries`. |
| Ângulo mínimo descontado das maiores, na proporção | Somar o mínimo e deixar passar de uma volta | A rosca continua fechando em 360° e a fatia minúscula fica visível (CB-06). |
| Fatias com valor 0 ou negativo não são desenhadas nem focáveis | Desenhar fatia de ângulo zero | Uma marca invisível no teclado confundiria quem navega. |
| Dica com uma linha: a categoria e o valor | Listar as categorias somadas em "Outros" | Segue o formato comum da dica; a tabela do `ChartFrame` mostra o detalhe. |
| Separação de 2 px por traço na cor `var(--surface)` | Espaço angular entre as fatias | Igual nos dois temas e sem mexer no ângulo mínimo. |
| Largura medida num `div.plot` interno. | Medir a raiz. | O `div.plot` mede só a área do gráfico. |
| Total do centro como `text` do SVG em fonte de título | Elemento HTML sobreposto | Fica no mesmo desenho e escala com o SVG. |
| Componente simples no Figma | Conjunto de variantes | A rosca não tem prop de variação (RF-25). |

**Riscos**

- O ângulo mínimo pode deformar roscas com muitas fatias pequenas; com no máximo sete fatias, o desconto máximo é de 0,14 rad.
- O conector do Figma pode recusar `arcData` com `innerRadius`; nesse caso, a tarefa para e avisa, sem trocar por outro desenho.

- O print `donut-chart-360.png` foi gerado com `--force-prefers-reduced-motion`. Sem isso, o Chrome headless capturava a transição pela metade e a dica e o apagado saíam translúcidos. Foi o ajuste 2 da tarefa.
- O `jsx-a11y` não recusou `tabIndex` em `role="img"` nas fatias, e nenhum `eslint-disable` foi preciso.

**Referências**

RF-11, RF-17, RF-19, RF-20, RF-21, RF-25; CT-11, CT-18 (parte da rosca), base do CT-15; CB-04, CB-06; RN-01, RN-02; RNF-04 a RNF-06, RNF-08; decisão 23 da spec. Arquivos em comum com a onda 4: `docs/figma.md`, `docs/figma-retrato.json` e o arquivo "Vega" do Figma (seção `Gráficos`) são divididos com a TASK-07, a TASK-08, a TASK-10 e a TASK-11; essas cinco tarefas rodam em sequência, uma de cada vez.
