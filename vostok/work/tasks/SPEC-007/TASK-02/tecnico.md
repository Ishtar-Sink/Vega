<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria `checkChartPalette(theme)`, que confere em cada modo a luminosidade e o croma OKLCH de cada cor de gráfico e a separação OKLab entre vizinhas, na visão normal e com protan e deutan simulados.

**Como funciona**

Cada cor `#RRGGBB` vai para o RGB linear (limiar 0,04045 do sRGB) e dali para OKLab pelas matrizes de Ottosson; a luminosidade é o `L` e o croma é a hipotenusa de `a` e `b`. Para o daltonismo, o RGB linear passa antes pela matriz de Machado, Oliveira e Fernandes (2009) com severidade 1,0, com cada canal preso entre 0 e 1. A separação é a distância euclidiana em OKLab vezes 100.

A função percorre o tema claro e depois o escuro. Num modo sem paleta de gráficos, usa a paleta padrão do mesmo modo em `tokens.ts`, que é a mesma das `--chart-*` do `tokens.css`. Para cada cor, aponta a luminosidade fora da faixa (claro 0,43 a 0,78; escuro 0,48 a 0,70) e o croma abaixo de 0,10; para cada par vizinho de 1–2 a 7–8, aponta a separação abaixo de 15 na visão normal e abaixo de 8 em protan e em deutan.

As fórmulas e as matrizes são as do script de referência que fixou os números do CT-05, então os ΔE dos testes batem com a spec dentro de 0,1. `deltaE` e `toOklch` ficam exportadas do arquivo só para os testes; o módulo de tema exporta a checagem, a lista das chaves e os tipos.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/theme/chart-palette.ts` | Conversões de cor, simulação, `checkChartPalette`, `ChartPaletteViolation` e `ChartVision` | RF-05, decisão 13 |
| `src/theme/chart-palette.test.ts` | ΔE de referência, OKLCH, paleta padrão, tema sem paleta e as três violações | CT-05, RNF-01, RNF-02 |
| `src/theme/index.ts` | Exporta `checkChartPalette`, `CHART_TOKENS`, `ChartPaletteViolation`, `ChartVision` e `ChartToken` | RF-05; a exportação pelo `src/index.ts` fica na TASK-13 (RF-24) |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Matrizes de Machado com severidade 1,0 no RGB linear, canais presos em 0–1 | Brettel/Viénot; aplicar no sRGB com gama | É o modelo do RF-05 e o do script de referência; sem isso os ΔE do CT-05 não batem |
| Limiar 0,04045 na linearização | Reusar o 0,03928 de `contrast.ts` | O 0,04045 é o do sRGB usado pelo OKLab e pela referência; a diferença não muda o contraste, mas mudaria a última casa do ΔE |
| `parseHex` próprio, com a mesma mensagem de `contrast.ts` | Exportar `toFullHex` de `contrast.ts` | `contrast.ts` não está nos arquivos desta tarefa; a função é curta |
| Lista fixa `NEIGHBORS` de 1–2 a 7–8 | Laço com índice e volta ao início | Deixa explícito que 8–1 não é vizinho e evita índices indefinidos com `noUncheckedIndexedAccess` |
| Croma com `range: [0.1, Infinity]` | Um campo `minimum` só para o croma | O contrato da spec põe `lightness` e `chroma` no mesmo formato, com `range` |
| Tema sem paleta conferido com a paleta padrão do modo | Pular o modo sem paleta | RF-05 e FA-01: sem paleta, a tela usa as `--chart-*` padrão, que precisam passar |
| `deltaE` e `toOklch` exportadas só do arquivo | Testar só por `checkChartPalette` | O CT-05 pede os ΔE de pares que passam, que a checagem não devolve |
| Casos de teste com `#6E4DE3`, `#FFF37A` (L 0,950) e `#808080` | Outros valores | Cada um produz só a violação pedida, conferido no script de referência |

**Como foi verificado**

Os 16 testes de `src/theme/chart-palette.test.ts` passam, entre eles os seis ΔE de referência (20,5, 19,8 e 17,0 no claro; 38,2, 22,5 e 10,1 no escuro). A pasta `src/theme` passa no TypeScript, no ESLint e no Prettier, e `chart-palette.ts` tem 198 linhas, dentro do limite de 200. A regressão contra o baseline passou com os quatro comandos iguais. Os seis critérios de conclusão foram comprovados nas evidências e no código.

**Riscos**

- Uma mudança nas paletas da TASK-01 desloca os ΔE de referência: os seis casos de ΔE falham e apontam a cor.
- O amarelo claro `#F2A600` fica com L 0,779, rente ao teto de 0,78: limites inclusivos e o teste da paleta padrão cobrem.

**Referências**

RF-05, RNF-01, RNF-02, CT-05, FA-01, FA-03, FA-05 e as decisões 13, 17 e 18 da spec. Na onda 2, a TASK-03 (`src/chart-core/`) e a TASK-04 (Figma e `docs/figma.md`) não mudam arquivos desta tarefa; `src/theme/index.ts` só é mudado aqui.
