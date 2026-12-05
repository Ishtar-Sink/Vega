<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria os componentes `ChartLegend` e `ChartTooltip` em `src/`, testados sozinhos, e os monta na seção "Gráficos" do arquivo "Vega" no Figma, com a linha no mapa e a entrada no retrato. Feito: 26 testes passam nas duas pastas, e a checagem do Figma fecha com `componentes=2` e todas as contagens de falha em 0.

**Como funciona**

A legenda recebe a lista de séries, as chaves desligadas e um `onToggle`. Ela calcula as cores com o `resolveSeries` do núcleo sobre a lista inteira, sem passar as chaves desligadas, para que esconder uma série nunca mude a cor das outras (RN-01). Cada item é um botão nativo com `aria-pressed`, então o Tab, o Enter e o espaço funcionam sem código de teclado próprio. O item "Outros" representa todas as séries excedentes e devolve todas as chaves delas no `onToggle`. A legenda não guarda estado: quem guarda é o `ChartFrame` (TASK-12) ou o produto.

A dica é só apresentação: recebe a categoria, os itens já formatados e a posição em px dentro do contêiner do gráfico, que tem `position: relative`. Cada gráfico das tarefas seguintes monta os itens com `resolveSeries`, `formatValue` e `labels`, e liga o SVG à dica pelo `aria-describedby`; por isso a dica tem `id` próprio ou gerado por `useId`.

Depois do código, os dois componentes vão para o Figma, na seção "Gráficos", que esta tarefa cria e as seguintes reutilizam. A leitura de volta grava o retrato de cada um com a contagem de valores soltos e a assinatura, e um script confere esse retrato contra os tipos, o mapa e o retrato do repositório.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/chart-tooltip/` | Tipos, componente, CSS e testes da dica | RF-17, RF-21, CT-16 |
| `src/chart-legend/` | Tipos, componente, CSS e testes da legenda | RF-16, RF-08, RN-01, CT-15 |
| Arquivo "Vega" no Figma, página "Fundamentos e componentes" | Seção "Gráficos" com `ChartTooltip` e `ChartLegend` como componentes simples | RF-25 |
| `vostok/work/tasks/SPEC-007/figma/chart-tooltip.json`, `chart-legend.json` | Leitura de volta com `unbound` e `assinatura` | Base da checagem do Figma |
| `docs/figma.md`, tabela "Componentes" | Linhas `ChartTooltip` e `ChartLegend` do lote 5 | RF-25 |
| `docs/figma-retrato.json` | Entradas dos dois componentes e `gerado_em` | RF-25 |
| `ChartLegendProps` | Omite também o `onToggle` nativo do `ul`, além das props já omitidas | O `onToggle` nativo tem outro tipo e dava erro TS2430 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Itens da legenda como `button` nativo com `aria-pressed` | `checkbox` ou tabindex itinerante na lista | O botão alternável é o padrão da Vega para ligar e desligar e já traz Enter e espaço; com poucos itens, uma parada de Tab por item é aceitável (CT-15) |
| Cor da amostra da legenda numa variável CSS local (`--swatch`) e estado desligado por `[aria-pressed='false']` no CSS | Trocar `background` e `border` no `style` pelo estado | A cor fica num só lugar, sem literal, e a amostra vazada sai do CSS (RNF-04) |
| Série desligada com amostra vazada e nome em `--text-muted` | Nome riscado | Riscado lê como "excluído"; o desenho comum pede só a amostra vazada e o texto apagado |
| Dica sem estado nem evento, com os valores já formatados | Dica que recebe os dados brutos e formata | Cada gráfico já tem `formatValue` e `labels`; a dica fica igual para todos (RF-21) |
| `id` da dica por prop ou `useId` | `id` obrigatório | Os gráficos precisam do `id` para o `aria-describedby`, e o uso avulso continua simples |
| Retrato inserido na posição pela `localeCompare`, sem reordenar o resto | Reordenar a lista inteira | A lista atual veio do Figma, cuja ordem difere da do Node em `CheckIcon` e `Checkbox`; reordenar mudaria linhas que não são desta tarefa |
| Checagem de movimento da dica pela `animation` de entrada | Dica sem animação | A entrada suave ajuda a ler a mudança de posição e testa RNF-06 com o bloco de movimento reduzido |

**Figma**

A seção `Gráficos` é o nó 45:334. O `ChartTooltip` é o componente simples 45:335 e o `ChartLegend` é o 45:350, ambos com `unbound=0`. Os preenchimentos brancos soltos foram limpos. O print `legenda-dica-figma.png` veio do `get_screenshot` da seção.

**Desvio**

`ChartLegendProps` omite também o `onToggle` nativo do `ul`. Ele tem outro tipo que o `onToggle` da legenda e dava erro TS2430.

**Riscos**

- O núcleo `src/chart-core` vem da TASK-03; se a assinatura de `resolveSeries` mudar, os passos 4 e 7 mudam junto.
- As variáveis `chart/1` a `chart/8` vêm da TASK-04; sem elas, o passo 10 para a tarefa.
- O `setBoundVariable('minWidth', ...)` pode não existir no conector; nesse caso a largura mínima fica como número, que a contagem de `unbound` não cobre.
- A parte do CT-15 com a rosca dentro do `ChartFrame` só se comprova na TASK-12, que junta a legenda com o `DonutChart`.

**Referências**

RF-08, RF-16, RF-17, RF-21, RF-25; CT-15, CT-16; RN-01, RN-02; RNF-04, RNF-05, RNF-06, RNF-08. Arquivos em comum com a TASK-06, da mesma onda: `docs/figma.md`, `docs/figma-retrato.json` e a seção "Gráficos" do arquivo "Vega" no Figma; o Coordenador executa a TASK-05 e depois a TASK-06, em sequência, porque a TASK-05 cria a seção.
