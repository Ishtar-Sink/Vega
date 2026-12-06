---
id: SPEC-007
title: "Paleta categórica de gráficos nos temas claro e escuro"
status: implemented
author: "Victor Batalha"
created_at: 2026-12-05T17:22:08Z
updated_at: 2026-12-06T18:35:51Z
tags: []
type: feature
source: "draft/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md"
refined_at: 2026-12-05T17:29:47Z
adjustments: 6
adjusted_at: 2026-12-06T18:04:40Z
content_hash: 92ec12b7301977daa15e934d6397ec8f76115b4e62f7427c8f40bd63814f7a8e
autonomy:
  desde: refined
  ate: implemented
  motivo: "/conduct-spec 007 até implemented"
  data: 2026-12-05T17:38:32Z
  regra: f45b6ba68ef83d3ac5a3f82689673d67a657f344b3a5c1929dac3f70dc7f907b
  revogado: null
approved_disk: [src/theme/tokens.ts=existe, src/theme/tokens.css=existe, src/theme/tokens.test.ts=existe, src/theme/theme.ts=existe, src/theme/theme.test.ts=existe, src/theme/contrast.ts=existe, src/theme/chart-palette.ts=ausente, src/theme/chart-palette.test.ts=ausente, src/theme/index.ts=existe, src/chart-core=ausente, src/bar-chart=ausente, src/line-chart=ausente, src/donut-chart=ausente, src/scatter-chart=ausente, src/heatmap=ausente, src/stat-card=ausente, src/sparkline=ausente, src/chart-legend=ausente, src/chart-tooltip=ausente, src/chart-frame=ausente, src/index.ts=existe, src/index.test.ts=existe, vostok/rules/project/theme.md=existe, docs/figma.md=existe, docs/figma-retrato.json=existe, README.md=existe, CHANGELOG.md=existe, package.json=existe]
approved_at: 2026-12-06T18:04:48Z
approved_hash: 92ec12b7301977daa15e934d6397ec8f76115b4e62f7427c8f40bd63814f7a8e
status_history: 2026-12-05T17:54:29Z approved; 2026-12-05T18:34:00Z planned; 2026-12-06T18:04:03Z refined; 2026-12-06T18:04:48Z planned; 2026-12-06T18:35:51Z implemented
changed_ids: []
---

# Paleta categórica de gráficos nos temas claro e escuro - Especificação Refinada

A Vega ganha uma paleta categórica de oito cores para gráficos, nos temas claro e escuro, e um conjunto de componentes de gráfico em SVG próprio. São barras, linha e área, rosca, dispersão, mapa de calor, cartão de número, mini gráfico de tendência, legenda, dica e alternância para tabela. Os produtos do ecossistema passam a desenhar gráficos sem declarar cor nem recriar componente. O primeiro consumidor é o monitor de uso dos agentes.

## Objetivo

Hoje nenhum produto do Ishtar Sink consegue desenhar um gráfico sem declarar cores próprias, o que quebra a regra de que cor mora na Vega. Cada produto também teria de recriar eixos, legendas e dicas. O monitor de uso precisa de oito cores para as categorias de retrabalho e de barras empilhadas por hora e por dia. A Vega passa a entregar a paleta e os componentes, acessíveis e só com tokens.

## Escopo

### Dentro do escopo

- Tokens `chart1` a `chart8` em `tokens.ts`, espelhados como `--chart-1` a `--chart-8` em `tokens.css`, nos temas claro e escuro.
- Paleta do tema claro definida agora. A do escuro é provisória, a ser revista quando o tema escuro for refeito.
- Paleta de gráficos opcional num tema próprio: sem ela, vale a do Ishtar Sink. A regra [project/theme-02] ganha a exceção.
- Função exportada que confere a separação entre cores vizinhas de uma paleta, para temas próprios.
- Componentes de gráfico em SVG próprio, sem dependência nova:
  - `BarChart`: vertical e horizontal; simples, empilhada e agrupada; eixo de categoria ou de tempo.
  - `LineChart`: linha, área e área empilhada, com linha-guia vertical.
  - `DonutChart`
  - `ScatterChart`
  - `Heatmap`
  - `StatCard`, com variação e mini gráfico opcional.
  - `Sparkline`
  - `ChartLegend`, que liga e desliga séries.
  - `ChartTooltip`
  - `ChartFrame`: título, legenda e alternância entre gráfico e tabela.
- Navegação por teclado nas marcas, axe sem violações e respeito a `prefers-reduced-motion`.
- Variáveis `chart/1` a `chart/8` no modo claro da biblioteca da Vega no Figma, com a paleta escura registrada em `docs/figma.md`, porque o plano Free aceita um único modo.
- Os dez componentes de gráfico no arquivo "Vega" do Figma, com a linha de cada um no mapa de `docs/figma.md` e a entrada em `docs/figma-retrato.json` ([project/prototype-01]).
- Versão 0.4.0, com CHANGELOG e README atualizados.
- A paleta levada para `docs/identidade-ecossistema.md` em `Ishtar-Sink/.github`.

### Fora do escopo

- O tema escuro definitivo: ele será refeito numa spec própria, e a paleta escura daqui é provisória.
- O modo escuro das variáveis no Figma: o plano Free aceita um único modo de variáveis.
- Gráfico de pizza cheia, radar, medidor, mapa geográfico, candlestick, funil e eixo duplo.
- Paleta sequencial e divergente como tokens: o mapa de calor deriva a escala de `chart1`.
- Zoom, seleção por arraste e exportação de imagem.
- Busca de dados: os componentes recebem dados prontos do produto.

## Requisitos funcionais

| ID | Requisito |
|---|---|
| RF-01 | O tema claro deve ter os tokens `chart1` a `chart8` com `#6D4CE2`, `#F47230`, `#0891B2`, `#F2A600`, `#EE7FAC`, `#008A17`, `#257DE0` e `#EC4647`, nessa ordem. |
| RF-02 | O tema escuro deve ter os tokens `chart1` a `chart8` com `#9887EF`, `#E76624`, `#06A3C4`, `#D28E05`, `#E24D8B`, `#0AAC23`, `#338CED` e `#EB6263`, marcados como provisórios no comentário do código. |
| RF-03 | O `tokens.css` deve espelhar os oito tokens como `--chart-1` a `--chart-8`, nos dois temas. |
| RF-04 | A API de tema deve aceitar um tema próprio sem os tokens de gráfico, usando neles a paleta do Ishtar Sink, e continuar recusando a falta de qualquer outro token. |
| RF-05 | A Vega deve exportar `checkChartPalette(theme)`, que devolve, em cada modo, as cores fora da faixa de luminosidade OKLCH (claro 0,43 a 0,78; escuro 0,48 a 0,70), as cores abaixo do croma 0,10 e os pares de vizinhas abaixo do mínimo de separação. Vizinhas são os pares 1–2 a 7–8, sem 8–1. A separação é a distância euclidiana em OKLab × 100: mínimo 8 em protan e em deutan, simulados por Machado, Oliveira e Fernandes (2009) com severidade 1,0, e mínimo 15 na visão normal. Num tema sem paleta de gráficos, confere a paleta do Ishtar Sink. |
| RF-06 | A regra [project/theme-02] deve registrar a exceção da paleta de gráficos, e a [project/theme-04] deve permitir sobrescrever `--chart-1` a `--chart-8` por variáveis CSS em tempo de execução, sem rebuild, com o padrão vindo do `tokens.css`. |
| RF-07 | Os componentes devem dar a cada série a cor pela posição dela na lista `series` declarada, nunca pela ordem dos valores. Uma série pode fixar a própria posição de cor. |
| RF-08 | Os componentes devem juntar as séries a partir da 9ª numa série "Outros", na cor neutra `borderStrong`: somando os valores por categoria no `BarChart` e no `LineChart` e unindo os pontos no `ScatterChart`. |
| RF-09 | O `BarChart` deve desenhar barras verticais ou horizontais, nos modos simples, empilhado e agrupado, com eixo de categoria ou de tempo por hora ou por dia. |
| RF-10 | O `LineChart` deve desenhar linha, área e área empilhada, com linha-guia vertical e dica do ponto mais próximo ao passar o mouse. |
| RF-11 | O `DonutChart` deve desenhar até 6 fatias, uma por item de `categories`, com a cor pela posição do item na lista, somar o restante em "Outros" e mostrar o total no centro. |
| RF-12 | O `ScatterChart` deve desenhar pontos de uma ou mais séries em dois eixos numéricos. |
| RF-13 | O `Heatmap` deve desenhar uma grade de células, como dia × hora, com a intensidade numa escala de uma cor derivada de `chart1`. |
| RF-14 | O `StatCard` deve mostrar o rótulo, o valor e, opcionalmente, a variação com ícone e texto de direção, e um `Sparkline`. |
| RF-15 | O `Sparkline` deve desenhar a tendência de uma série sem eixos, com o último valor marcado. |
| RF-16 | O `ChartLegend` deve listar as séries com a cor e o nome, e ligar ou desligar cada série sem mudar a cor das demais. O estado das séries desligadas (`hiddenKeys`) fica no `ChartFrame`, controlado ou não. |
| RF-17 | O `ChartTooltip` deve mostrar a categoria, as séries e os valores da marca sob o mouse ou com o foco do teclado. |
| RF-18 | O `ChartFrame` deve receber `series`, `data` e as colunas da tabela, mostrar o título, o `ChartLegend` (com duas ou mais séries) e um botão que alterna entre o gráfico e a tabela, e passar `hiddenKeys` ao gráfico filho. Um gráfico usado fora do `ChartFrame` não desenha legenda e, com duas ou mais séries, emite um aviso em desenvolvimento. |
| RF-19 | Cada gráfico deve ter uma só parada de Tab (tabindex itinerante) e um SVG com `role="group"` e nome acessível. Nas barras, na linha e no mapa de calor, ← e → mudam de categoria ou coluna, ↑ e ↓ mudam de série ou linha, e Home e End vão à primeira e à última categoria. Na rosca, ← e → percorrem as fatias. Na dispersão, ← e → percorrem os pontos em ordem de x. Cada marca tem `role="img"` e nome acessível com a série, a categoria e o valor, e a marca com foco abre a dica. Vale para `BarChart`, `LineChart`, `Heatmap`, `DonutChart` e `ScatterChart`; o `Sparkline` e o `StatCard` não têm parada de Tab, e o SVG do `Sparkline` tem `role="img"` e um nome que resume a tendência e o último valor. |
| RF-20 | Os gráficos devem ocupar a largura do contêiner e redesenhar quando ela mudar. |
| RF-21 | Os componentes devem aceitar `labels`, com padrão em pt-br, e `formatValue` para formatar os números. |
| RF-22 | A biblioteca da Vega no Figma deve ter as variáveis `chart/1` a `chart/8` com os valores do tema claro, e a seção "Tema escuro" de `docs/figma.md` deve registrar os oito valores escuros provisórios. |
| RF-23 | O README deve documentar a paleta, a regra de uso e os componentes, e o CHANGELOG deve registrar a versão 0.4.0, explicando a paleta opcional num tema próprio e como substituí-la pelas variáveis `--chart-*`, com exemplo de CSS. |
| RF-24 | Os componentes, os tipos das props e `checkChartPalette` devem ser exportados pelo `src/index.ts`. |
| RF-25 | Cada componente de gráfico deve existir no arquivo "Vega" do Figma, na mesma tarefa que o cria, como conjunto com uma variante por valor das props de variação (`orientation`, `layout`, `variant`) ou como componente simples sem elas, com as cores ligadas às variáveis do arquivo, a descrição com o pacote, o nome exportado e a pasta, uma linha `em dia` no mapa de `docs/figma.md` e uma entrada em `docs/figma-retrato.json` ([project/prototype-01]). |

## Requisitos não funcionais

| ID | Requisito | Como verificar |
|---|---|---|
| RNF-01 | A paleta clara passa no validador de cores: faixa de luminosidade, croma mínimo, separação entre vizinhas de pelo menos 8 para daltonismo e 15 na visão normal. | Teste de `checkChartPalette` sobre o tema padrão devolve lista vazia no modo claro. |
| RNF-02 | A paleta escura provisória passa nas mesmas checagens. | O mesmo teste devolve lista vazia no modo escuro. |
| RNF-03 | Nenhuma dependência de runtime nova. | `dependencies` do `package.json` igual ao da 0.3.0. |
| RNF-04 | Nenhum componente de gráfico declara cor literal. | Busca por `#[0-9a-fA-F]{3,8}`, `rgb(` e `hsl(` em `src/*chart*`, `src/heatmap`, `src/stat-card` e `src/sparkline` fora dos testes: zero ocorrências. |
| RNF-05 | Todo componente de gráfico passa no axe sem violações ([project/testing-02]). | Teste com `vitest-axe` em cada componente. |
| RNF-06 | Animações só com tokens `--motion-*`, até 320 ms, e nenhuma com `prefers-reduced-motion` ativo ([project/theme-07]). | Teste que lê o `*.module.css` de cada gráfico e confere que `transition` e `animation` usam só `--motion-*` e que há o bloco `@media (prefers-reduced-motion: reduce)` com `animation: none` ou `transition: none`, como em `src/progress-bar/progress-bar.test.tsx`. |
| RNF-07 | Os gráficos acrescentam no máximo 40 KB ao JavaScript minificado e comprimido com gzip do pacote. | Montar com `vite build --minify` a tag `v0.3.0` e a versão atual, comprimir cada `index.js` com `gzip -9` e conferir que a diferença em bytes é de no máximo 40960. |
| RNF-08 | Texto dos gráficos (eixos, rótulos, legenda, dica) usa os tokens de texto, nunca a cor da série. | Teste que confere que nenhum `<text>` nem rótulo dos gráficos tem `fill` ou `color` com `--chart-*`, e que todos usam `var(--text)`, `var(--text-muted)` ou outro token de texto. |

## Regras de negócio

| ID | Regra |
|---|---|
| RN-01 | A cor segue a série, nunca a posição do valor: filtrar ou esconder séries não muda a cor das que ficam. |
| RN-02 | No máximo oito cores. Nunca se gera uma 9ª cor: o excedente vira "Outros". |
| RN-03 | Todo gráfico com duas ou mais séries fica dentro de um `ChartFrame`, que garante a legenda e a tabela. No tema claro, três cores ficam abaixo de 3:1 contra o fundo, e a identidade nunca depende só da cor. |
| RN-04 | As cores de estado (`success`, `warning`, `danger`, `info`) continuam reservadas a estado e nunca viram série. A variação do `StatCard` usa ícone e texto, nunca só a cor. |
| RN-05 | Nenhum gráfico usa dois eixos verticais com escalas diferentes. |
| RN-06 | A paleta escura é provisória até a spec do novo tema escuro. |
| RN-07 | Uma mudança na paleta é levada para `docs/identidade-ecossistema.md` da organização (DEC-001). |

## Fluxos

### Fluxo principal

1. O produto importa um componente de gráfico, `@ishtar-sink/vega/tokens.css` e `@ishtar-sink/vega/styles.css`.
2. O produto passa os dados, a lista `series` com nome e chave e os `labels`.
3. O componente atribui a cada série a cor `--chart-N` pela posição dela na lista.
4. O componente mede a largura do contêiner, calcula as escalas e desenha o SVG.
5. O usuário passa o mouse ou navega com as setas, e a dica mostra os valores da marca.
6. O usuário desliga uma série na legenda, e o gráfico redesenha sem ela, com as demais nas mesmas cores.
7. O usuário alterna para a tabela e lê os mesmos dados em linhas.

### Fluxos alternativos

- FA-01 (passo 2): o produto usa um tema próprio sem os tokens de gráfico. As variáveis `--chart-*` do `tokens.css` continuam valendo, e o componente usa a paleta do Ishtar Sink.
- FA-05 (passo 2): o produto quer paleta própria. Ele sobrescreve `--chart-1` a `--chart-8` no CSS dele, nos dois temas, e declara os mesmos valores no objeto do tema para o `checkChartPalette`.
- FA-02 (passo 3): há mais de oito séries. As excedentes viram "Outros", na cor neutra.
- FA-03 (passo 2): o produto usa tema próprio com paleta própria e roda `checkChartPalette` nos testes dele, recebendo os pares fracos.
- FA-04 (passo 4): não há dados. O `ChartFrame` mostra o `EmptyState` da Vega.

## Casos de borda

| ID | Situação | Comportamento esperado | Requisitos |
|---|---|---|---|
| CB-01 | Todas as séries desligadas na legenda. | O `ChartFrame` mostra o `EmptyState` no lugar do gráfico e mantém a legenda visível para religar. | RF-16, RF-18 |
| CB-02 | Valores negativos num `BarChart` empilhado. | As partes negativas empilham abaixo do zero, separadas das positivas. | RF-09 |
| CB-03 | Uma só série. | Sem caixa de legenda: o título nomeia a série. | RF-16, RF-18 |
| CB-04 | Contêiner com largura zero (aba oculta). | Nada é desenhado até a largura existir, sem erro. | RF-20 |
| CB-05 | Todos os valores zero no `Heatmap`. | Todas as células na cor de base da escala, com a dica mostrando zero. | RF-13 |
| CB-06 | Fatia da rosca abaixo de 1% do total. | A fatia aparece com largura mínima visível e entra na dica e na tabela. | RF-11 |
| CB-07 | Tema próprio que define só parte dos tokens de gráfico. | O tipo recusa: a paleta é inteira ou ausente. | RF-04 |
| CB-08 | Série com posição de cor fixa repetida em outra série. | Aviso em desenvolvimento, e a segunda recebe a próxima posição livre. | RF-07 |
| CB-09 | Dados de tempo com hora faltando. | O eixo mantém o intervalo regular e a hora sem dado fica vazia, sem ligar a linha por cima. | RF-09, RF-10 |

## Contratos e interfaces

Tokens:

```ts
export const light = { /* ... */ chart1: '#6D4CE2', chart2: '#F47230', /* ... */ chart8: '#EC4647' } as const;
export const CHART_TOKENS = ['chart1', 'chart2', 'chart3', 'chart4', 'chart5', 'chart6', 'chart7', 'chart8'] as const;
export type ChartToken = (typeof CHART_TOKENS)[number];
export type ThemeTokens = { [K in Exclude<keyof typeof light, ChartToken>]: string } & ChartPaletteTokens;
type ChartPaletteTokens = { [K in ChartToken]: string } | { [K in ChartToken]?: never };

// contrast.ts: as checagens de contraste não incluem a paleta de gráficos.
type ContrastToken = Exclude<keyof ThemeTokens, ChartToken>;
export interface ContrastRequirement { foreground: ContrastToken; background: ContrastToken; minimum: number }
```

```css
[data-theme='light'] { --chart-1: #6d4ce2; /* ... */ --chart-8: #ec4647; }
[data-theme='dark']  { --chart-1: #9887ef; /* ... */ --chart-8: #eb6263; }
```

Checagem:

```ts
export type ChartPaletteViolation =
  | { theme: 'light' | 'dark'; check: 'separation'; a: ChartToken; b: ChartToken; vision: 'normal' | 'protan' | 'deutan'; deltaE: number; minimum: number }
  | { theme: 'light' | 'dark'; check: 'lightness' | 'chroma'; token: ChartToken; value: number; range: readonly [number, number] };
export function checkChartPalette(theme: Theme): ChartPaletteViolation[];
```

Séries e componentes:

```ts
export interface ChartSeries<K extends string = string> {
  key: K;
  name: string;
  colorSlot?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
}
export interface BarChartProps<D, K extends string> {
  data: readonly D[];
  series: readonly ChartSeries<K>[];
  x: (d: D) => string | Date;
  orientation?: 'vertical' | 'horizontal';
  layout?: 'single' | 'stacked' | 'grouped';
  timeBucket?: 'hour' | 'day';
  value: (d: D, key: K) => number;
  hiddenKeys?: readonly K[];
  formatValue?: (v: number) => string;
  labels?: Partial<ChartLabels>;
}
export interface LineChartProps<D, K extends string> {
  data: readonly D[];
  series: readonly ChartSeries<K>[];
  x: (d: D) => number | Date;
  value: (d: D, key: K) => number;
  variant?: 'line' | 'area' | 'stacked-area';
  timeBucket?: 'hour' | 'day';
  hiddenKeys?: readonly K[];
  formatValue?: (v: number) => string;
  labels?: Partial<ChartLabels>;
}
export interface ScatterChartProps<D, K extends string> {
  data: readonly D[]; // um item por ponto
  series: readonly ChartSeries<K>[];
  x: (d: D) => number;
  y: (d: D) => number;
  seriesOf: (d: D) => K;
  hiddenKeys?: readonly K[];
  formatValue?: (v: number) => string;
  labels?: Partial<ChartLabels>;
}
export interface HeatmapProps<D> {
  data: readonly D[];
  rows: readonly string[];
  columns: readonly string[];
  row: (d: D) => string;
  column: (d: D) => string;
  value: (d: D) => number;
  formatValue?: (v: number) => string;
  labels?: Partial<ChartLabels>;
}
```

```ts
export interface DonutChartProps<D, K extends string> {
  data: readonly D[];
  categories: readonly ChartSeries<K>[]; // a cor de cada fatia vem da posição do item na lista
  category: (d: D) => K;
  value: (d: D) => number;
  hiddenKeys?: readonly K[]; // fatias escondidas saem da rosca e do total do centro
  formatValue?: (v: number) => string;
  labels?: Partial<ChartLabels>;
}
export interface ChartFrameProps<D, K extends string> {
  title: string;
  description?: string;
  series: readonly ChartSeries<K>[];
  data: readonly D[];
  columns: readonly { key: string; header: string; value: (d: D) => string | number; format?: (v: number) => string }[];
  hiddenKeys?: readonly K[];
  onHiddenKeysChange?: (keys: readonly K[]) => void;
  children: (state: { hiddenKeys: readonly K[] }) => React.ReactNode;
  labels?: Partial<ChartLabels>;
}
```

Os demais seguem o mesmo formato: `StatCardProps` (`label`, `value`, `delta?`, `trend?`), `SparklineProps` (`data: readonly number[]`), `ChartLegendProps` e `ChartTooltipProps`. `BarChart`, `LineChart`, `ScatterChart` e `DonutChart` aceitam `hiddenKeys?`, vindo do `ChartFrame`. Com a rosca, o `ChartFrame` recebe as `categories` dela como `series`, e a legenda liga e desliga fatias.

`ChartLabels`: `showTable`, `showChart`, `others`, `empty`, `legend`, `increase`, `decrease`, `noChange`, com padrão em pt-br.

## Componentes afetados

| Caminho | Ação | Motivo |
|---|---|---|
| `src/theme/tokens.ts` | alterar | Tokens `chart1` a `chart8` nos dois temas e `CHART_TOKENS`. |
| `src/theme/tokens.css` | alterar | Variáveis `--chart-1` a `--chart-8` nos dois temas. |
| `src/theme/tokens.test.ts` | alterar | Espelho do CSS cobrindo as novas chaves. |
| `src/theme/theme.ts` | alterar | `ThemeTokens` com a paleta de gráficos inteira ou ausente. |
| `src/theme/theme.test.ts` | alterar | Tema sem paleta aceito; paleta parcial recusada. |
| `src/theme/contrast.ts` | alterar | `ContrastRequirement` tipado sem as chaves de gráfico, que podem faltar. |
| `src/theme/chart-palette.ts` | criar | `checkChartPalette` com a separação em OKLab e simulação de daltonismo. |
| `src/theme/chart-palette.test.ts` | criar | Testes da checagem e da paleta padrão. |
| `src/theme/index.ts` | alterar | Exporta `checkChartPalette`, `CHART_TOKENS` e os tipos. |
| `src/chart-core` | criar | Interno: escalas, eixos, medição do contêiner, atribuição de cor e navegação por teclado. |
| `src/bar-chart` | criar | Componente `BarChart`. |
| `src/line-chart` | criar | Componente `LineChart`. |
| `src/donut-chart` | criar | Componente `DonutChart`. |
| `src/scatter-chart` | criar | Componente `ScatterChart`. |
| `src/heatmap` | criar | Componente `Heatmap`. |
| `src/stat-card` | criar | Componente `StatCard`. |
| `src/sparkline` | criar | Componente `Sparkline`. |
| `src/chart-legend` | criar | Componente `ChartLegend`. |
| `src/chart-tooltip` | criar | Componente `ChartTooltip`. |
| `src/chart-frame` | criar | Componente `ChartFrame` com a alternância para tabela. |
| `src/index.ts` | alterar | Exportações públicas dos gráficos. |
| `src/index.test.ts` | alterar | Superfície exata com os nomes novos. |
| `vostok/rules/project/theme.md` | alterar | Exceção da paleta de gráficos na [project/theme-02] e sobrescrita das `--chart-*` por CSS na [project/theme-04]. |
| `docs/figma.md` | alterar | Variáveis `chart/*`, paleta escura na seção "Tema escuro" e uma linha por componente de gráfico no mapa. |
| `docs/figma-retrato.json` | alterar | Entrada de cada componente de gráfico, com o nó, as variantes e a assinatura. |
| `README.md` | alterar | Paleta, regra de uso e grupo Gráficos na tabela de componentes. |
| `CHANGELOG.md` | alterar | Versão 0.4.0 com a explicação da paleta opcional. |
| `package.json` | alterar | Versão 0.4.0. |

## Premissas e dependências

- O monitor de uso (`usage`, SPEC-001 daquele projeto) é o primeiro consumidor e espera a versão 0.4.0.
- O tema escuro será refeito numa spec futura, que revisa a paleta escura provisória.
- A biblioteca no Figma é acessível pelo conector MCP, no fluxo descrito em `docs/figma.md`.
- O repositório `Ishtar-Sink/.github` recebe a atualização de `docs/identidade-ecossistema.md` fora deste repositório, por commit próprio.
- O navegador dos produtos oferece `ResizeObserver` e `color-mix()` em CSS.

## Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| O escopo de dez componentes atrasa o monitor de uso. | alto | Dividir em tarefas com `BarChart`, `ChartLegend`, `ChartTooltip`, `ChartFrame` e `StatCard` na primeira onda. |
| Três cores claras abaixo de 3:1 dificultam a leitura de marcas finas. | médio | Legenda e tabela obrigatórias, marcas com área mínima e separação de 2 px entre fatias. |
| Escalas e eixos próprios ficam com casos de borda de tempo e números. | médio | Testes de escala com fuso fixo, horas faltando e valores negativos. |
| A paleta escura muda quando o tema escuro for refeito. | baixo | Valores marcados como provisórios e a mesma ordem de matizes, para a cor de cada série não mudar de sentido. |
| O tipo da paleta inteira ou ausente confunde quem escreve um tema. | baixo | Exemplo no README e mensagem do tipo explicada no CHANGELOG. |

## Casos de teste

| ID | Cenário | Passos | Resultado esperado | Requisitos |
|---|---|---|---|---|
| CT-01 | Paleta clara | Ler `light.chart1` a `light.chart8`. | Os oito valores na ordem definida. | RF-01 |
| CT-02 | Paleta escura | Ler `dark.chart1` a `dark.chart8` e o comentário. | Os oito valores e o comentário de provisório. | RF-02 |
| CT-03 | Espelho CSS | Rodar o teste de igualdade entre `tokens.css` e `tokens.ts`. | `--chart-1` a `--chart-8` iguais nos dois temas. | RF-03 |
| CT-04 | Tema sem paleta | `defineTheme` com tema sem `chart*`, outro com paleta parcial e outro sem `primary`. | O primeiro compila e usa a paleta padrão; os outros dois são recusados pelo `tsc`. | RF-04 |
| CT-05 | Checagem da paleta | `checkChartPalette` no tema padrão, num tema sem paleta de gráficos, num tema com duas vizinhas quase iguais, num com uma cor de luminosidade 0,95 e num com uma cor cinza. | Lista vazia nos dois primeiros; violação `separation` do par, `lightness` e `chroma` nos demais. Os ΔE batem com as referências, com tolerância de 0,1: no claro, par 4–5 com normal 20,5, protan 19,8 e deutan 17,0; no escuro, par 5–6 com normal 38,2, protan 22,5 e deutan 10,1. | RF-05 |
| CT-06 | Regra ajustada e sobrescrita | Ler `vostok/rules/project/theme.md`; renderizar um `BarChart` e ler o `tokens.css`. | [project/theme-02] cita a exceção e [project/theme-04] cita as variáveis `--chart-*`; a barra da série 1 usa `var(--chart-1)` no estilo, sem cor literal, e o `tokens.css` declara `--chart-1` sob o seletor de cada tema. | RF-04, RF-06 |
| CT-07 | Cor pela série | Renderizar um `BarChart` com 3 séries dentro de um `ChartFrame`, desligar a 1ª na legenda e reordenar os valores. | As duas restantes mantêm `--chart-2` e `--chart-3`. | RF-07, RF-16 |
| CT-08 | Mais de oito séries | Renderizar 10 séries. | Oito séries coloridas e uma "Outros" em `borderStrong`. | RF-08 |
| CT-09 | Barras | Renderizar o `BarChart` vertical e horizontal, nos três layouts, com eixo de dia e de hora. | Barras no número e na posição esperados em cada caso. | RF-09 |
| CT-10 | Linha e área | Renderizar o `LineChart` nas três variantes e passar o mouse. | Caminhos desenhados, linha-guia e dica do ponto mais próximo. | RF-10 |
| CT-11 | Rosca | Renderizar 9 fatias. | Seis fatias, "Outros" e o total no centro. | RF-11 |
| CT-12 | Dispersão | Renderizar 2 séries de pontos. | Pontos nas posições das escalas, com as cores das séries. | RF-12 |
| CT-13 | Mapa de calor | Renderizar uma grade 7 × 24. | 168 células com intensidade crescente com o valor. | RF-13 |
| CT-14 | Cartão de número | Renderizar com variação positiva, negativa e nula e com tendência. | Ícone e texto de direção em cada caso e o `Sparkline` presente. | RF-14, RF-15 |
| CT-15 | Legenda | Clicar e usar o teclado em cada item da legenda; repetir com um `DonutChart` dentro do `ChartFrame`. | A série liga e desliga; o estado é anunciado com `aria-pressed`; na rosca, a fatia desligada sai e o total do centro soma só as visíveis. | RF-16 |
| CT-16 | Dica | Passar o mouse e focar uma marca com o teclado. | A dica mostra categoria, séries e valores formatados. | RF-17, RF-21 |
| CT-17 | Tabela | Alternar no `ChartFrame`; renderizar um `BarChart` com 2 séries fora dele. | Tabela com as colunas declaradas e os mesmos dados; o botão alterna o texto entre os `labels`; o gráfico avulso não tem legenda e emite o aviso. | RF-18 |
| CT-18 | Teclado | Num `BarChart` empilhado de 3 séries × 4 categorias, dar Tab e usar →, ↓, End e Tab de novo; repetir com ← e → num `DonutChart`. | O Tab entra na 1ª marca; → vai à categoria 2 da mesma série; ↓ vai à série 2; End vai à categoria 4; o segundo Tab sai do gráfico. Na rosca, as setas percorrem as fatias. Cada marca com foco tem nome com série, categoria e valor e abre a dica. | RF-19 |
| CT-19 | Largura | Mudar a largura do contêiner simulada no `ResizeObserver`. | O SVG redesenha com a nova largura. | RF-20 |
| CT-20 | Figma | Ler as variáveis da coleção "Vega" pelo conector e a seção "Tema escuro" de `docs/figma.md`. | `chart/1` a `chart/8` no modo claro com os valores de `light`; os oito valores escuros registrados no documento. | RF-22 |
| CT-21 | Documentação | Ler o README e o CHANGELOG. | Paleta, regra de uso e componentes no README; 0.4.0 no CHANGELOG com a explicação da paleta opcional. | RF-23 |
| CT-22 | Superfície pública | Rodar `src/index.test.ts`. | Os nomes novos exportados e nenhum interno de `chart-core`. | RF-24 |
| CT-23 | Componentes no Figma | Ler, pelo conector, os componentes de gráfico do arquivo "Vega" e comparar com `src/index.ts`, o mapa de `docs/figma.md` e `docs/figma-retrato.json`. | Os dez componentes existem com o nome exportado e as variantes das props de variação, nenhuma propriedade sem variável ligada, a linha `em dia` no mapa e a entrada no retrato. | RF-25 |

## Critérios de aceite

- [ ] CA-01: Os tokens de gráfico existem nos dois temas, espelhados no CSS, e a paleta padrão passa no `checkChartPalette` (RF-01, RF-02, RF-03, RF-05).
- [ ] CA-02: Um tema próprio sem a paleta compila e usa a do Ishtar Sink, e a regra [project/theme-02] registra a exceção (RF-04, RF-06).
- [ ] CA-03: A cor de cada série não muda ao filtrar ou reordenar, e o excedente de oito vira "Outros" (RF-07, RF-08).
- [ ] CA-04: `BarChart`, `LineChart`, `DonutChart`, `ScatterChart` e `Heatmap` desenham os dados dos testes nos modos previstos (RF-09, RF-10, RF-11, RF-12, RF-13).
- [ ] CA-05: `StatCard` e `Sparkline` mostram valor, variação com ícone e texto e tendência (RF-14, RF-15).
- [ ] CA-06: Legenda, dica e tabela funcionam com mouse e teclado, e todos os gráficos passam no axe (RF-16, RF-17, RF-18, RF-19).
- [ ] CA-07: Os gráficos se ajustam à largura e aceitam `labels` e `formatValue` (RF-20, RF-21).
- [ ] CA-08: As variáveis `chart/1` a `chart/8` estão no Figma no modo claro, e a paleta escura está registrada em `docs/figma.md` (RF-22).
- [ ] CA-09: A versão 0.4.0 sai com README, CHANGELOG e exportações públicas, sem dependência de runtime nova (RF-23, RF-24).
- [ ] CA-10: Os dez componentes de gráfico estão no Figma, no mapa e no retrato, sem valor solto (RF-25).

## Referências

| Tipo | Referência | Uso |
|---|---|---|
| memória | DEC-001 | A Vega é a fonte da identidade; mudança vai para o documento da organização. |
| arquivo | `src/theme/tokens.ts` | Tokens atuais, nomes em `camelCase` e a `itemPalette` separada. |
| arquivo | `src/theme/theme.ts` | `ThemeTokens` exige todas as chaves; ponto da exceção. |
| arquivo | `src/theme/contrast.ts` | Padrão das checagens exportadas para temas próprios. |
| arquivo | `src/item-swatch/palette.ts` | Exemplo de paleta consumida por variável CSS, sem cor literal. |
| arquivo | `vostok/rules/project/theme.md` | Regras [project/theme-02], [project/theme-05], [project/theme-07] e [project/theme-08]. |
| arquivo | `vostok/rules/project/stack.md` | [project/stack-07]: dependência nova só com justificativa. |
| arquivo | `vostok/rules/project/architecture.md` | Estrutura por pasta, superfície pública e componentes genéricos. |
| arquivo | `docs/figma.md` | Variáveis do Figma vêm de `tokens.ts`. |
| arquivo | `README.md` | Tabela de componentes e seção Tema próprio. |
| ferramenta | Validador de paleta da skill dataviz | Faixa de luminosidade, croma, separação entre vizinhas e contraste das duas paletas. |
| spec | SPEC-001 do monitor de uso | Primeiro consumidor: oito categorias de retrabalho e barras empilhadas por hora e dia. |

## O que mudou

| # | Assunto | Estado no Original | Estado Refinado |
|---|---|---|---|
| 1 | Escopo | Só a paleta. | Paleta e dez componentes de gráfico em SVG próprio. |
| 2 | Valores | Não definidos. | Oito cores no claro e oito provisórias no escuro, validadas. |
| 3 | API de tema | Paleta na API de tema. | Paleta opcional num tema próprio, com exceção na [project/theme-02]. |
| 4 | Distinção das cores | "Distinguíveis entre si". | Separação mínima medida e checagem exportada; legenda e tabela obrigatórias. |
| 5 | Figma | Não tratado. | Variáveis `chart/1` a `chart/8` no modo claro e os dez componentes de gráfico no arquivo, no mapa e no retrato. |
| 6 | Critérios | Três critérios gerais. | Nove critérios ligados aos requisitos. |
| 7 | Tamanho dos gráficos | Não tratado. | Até 40 KB a mais no JavaScript minificado e comprimido com gzip. |

## Registro de decisões

| # | Decisão | Alternativa descartada | Motivo | Origem |
|---|---|---|---|---|
| 1 | Paleta e componentes de gráfico completos na mesma spec, com tipos comuns além do que o monitor usa. | Só os tokens; só o que o monitor usa. | O usuário quer os gráficos prontos na Vega e não só o básico. | resposta 1B e resposta 1A da 2ª rodada |
| 2 | Paleta opcional num tema próprio, com explicação no CHANGELOG. | Paleta obrigatória com quebra na 0.4.0. | Não quebrar temas próprios existentes. | resposta 2B |
| 3 | Cores claras mais vivas, com legenda e tabela obrigatórias; foco no tema claro. | 3:1 para todas as cores. | O tema escuro será refeito, e o claro prioriza cores distintas. | resposta 3B |
| 4 | Violeta da marca em 1º lugar na ordem. | Azul em 1º. | A cor da marca abre os gráficos. | resposta 4A |
| 5 | Variáveis no Figma dentro desta spec. | Figma depois. | O Figma acompanha `tokens.ts`. | resposta 5A |
| 6 | SVG próprio, sem dependência nova. | Recharts ou visx. | Cores só por tokens e sem estilo de terceiros para anular. | resposta 2A da 2ª rodada |
| 7 | Regra [project/theme-02] ganha a exceção da paleta de gráficos. | Manter a regra e a paleta obrigatória. | Resolve o conflito com a resposta 2B. | resposta 3A da 2ª rodada |
| 26 | Tema próprio troca a paleta sobrescrevendo `--chart-1` a `--chart-8` por CSS, com [project/theme-04] ampliada. | A Vega aplicar em execução as cores do objeto do tema. | Usa o mecanismo que já existe para a marca, sem criar um novo. | resposta à revisão A |
| 8 | Tipo `feature`. | `improvement`. | Tokens e componentes novos. | inferência A |
| 9 | Nomes `chart1` a `chart8` e `--chart-1` a `--chart-8`. | Nomes por matiz. | Segue [project/naming-convention-09] e [project/naming-convention-10]; a posição não depende do matiz. | inferência B |
| 10 | Ordem fixa; a 9ª série vira "Outros". | Gerar cor nova. | Cor por série estável e paleta validada. | inferência C |
| 11 | `itemPalette` continua separada. | Unificar. | Ela identifica itens por hash, não séries. | inferência D |
| 12 | Cores de estado reservadas; variação com ícone e texto. | Usar verde e vermelho de estado no gráfico. | Estado e série não se confundem. | inferência E |
| 13 | Checagem exportada de separação em OKLab. | Só o teste interno. | Tema próprio passa nas mesmas regras ([project/theme-05]). | inferência F |
| 14 | Espelho CSS coberto pelo teste existente. | Teste novo. | [project/testing-05] já cobre o espelho. | inferência G |
| 15 | Paleta levada ao documento da organização. | Só na Vega. | DEC-001. | inferência H |
| 16 | Valores claros da família mais viva, com o violeta em 1º. | Família de 3:1. | Junta as respostas 3B e 4A. | inferência I |
| 17 | Paleta escura provisória já validada. | Deixar o escuro sem paleta. | O escuro precisa funcionar até ser refeito. | inferência J |
| 18 | Sem paleta no tema próprio, vale a do Ishtar Sink. | Gráfico sem cor. | Comportamento da resposta 2B. | inferência K |
| 19 | Os gráficos usam separação e legenda em vez do 3:1 de texto. | 3:1 obrigatório. | Coerente com a resposta 3B. | inferência L |
| 20 | Escalas e eixos internos em `src/chart-core`. | Exportar a lógica. | Superfície pública só com componentes ([project/architecture-03]). | inferência M |
| 21 | Paleta inteira ou ausente; parcial é recusada pelo tipo. | Aceitar paleta parcial. | Uma paleta misturada não passa pela validação da ordem. | inferência |
| 22 | Mapa de calor deriva a escala de `chart1` com `color-mix()`. | Tokens sequenciais novos. | Evita paleta sequencial nesta spec. | inferência |
| 23 | Rosca com no máximo 6 fatias e sem pizza cheia. | Pizza e fatias ilimitadas. | Fatias demais não se distinguem. | inferência |
| 24 | Limite de 40 KB minificados para os gráficos. | Sem limite. | Mantém o pacote leve para os produtos. | inferência |
| 25 | Componentes de gráfico no Figma dentro desta spec, com mapa e retrato. | Deixar os componentes do Figma para outra spec. | A regra [project/prototype-01] pede o Figma na mesma tarefa que cria o componente. | ajuste 3, resposta 1A |
| 27 | Variáveis `chart/*` só no modo claro do Figma, com a paleta escura registrada em `docs/figma.md`. | Dois modos; variáveis escuras separadas. | O plano Free aceita um único modo, como mostrou a SPEC-005. | ajuste 3, resposta 2A |
| 28 | O limite de 40 KB dos gráficos é medido no JavaScript minificado e comprimido com gzip. | Subir o limite sem compressão para 48 KB; enxugar o código dos gráficos. | O tamanho comprimido é o que o navegador baixa, e os dez gráficos passaram 3,3 KB do limite sem compressão. | ajuste 5, resposta 1C |

## Pendências

| # | Pendência | Opções em aberto |
|---|---|---|
| - | Nenhuma | - |

## Histórico de ajustes

| # | Data | Origem | Resumo |
|---|---|---|---|
| 1 | 2026-12-05 | revisor | Revisão: contrast.ts nos componentes; checkChartPalette com fórmula, faixas e tema sem paleta; contrato de ChartFrame, legenda e DonutChart; agregação de Outros; mapa de teclado; caminhos de CSS do pacote |
| 2 | 2026-12-05 | agente | Paleta de gráficos de um tema próprio sobrescrita por variáveis --chart-* em CSS; [project/theme-04] ampliada |
| 3 | 2026-12-05 | agente | Componentes de gráfico no Figma, no mapa e no retrato (RF-25, CT-23, CA-10); RF-22, CT-20 e CA-08 só com o modo claro e a paleta escura registrada em docs/figma.md; docs/figma-retrato.json nos componentes afetados |
| 4 | 2026-12-05 | revisor | CT-05 com ΔE de referência fixos; acessores de valor e contratos de LineChart, ScatterChart e Heatmap; rosca no ChartFrame com hiddenKeys; CT-06 verificável em jsdom; Sparkline e StatCard sem parada de Tab; CB-01 com EmptyState no ChartFrame; RNF-06 e RNF-08 com verificação concreta |
| 5 | 2026-12-06 | agente | RNF-07 passa a medir o acréscimo no JavaScript minificado e comprimido com gzip |
| 6 | 2026-12-06 | revisor | RNF-07 diz como montar, comprimir e comparar com a v0.3.0, em bytes |
