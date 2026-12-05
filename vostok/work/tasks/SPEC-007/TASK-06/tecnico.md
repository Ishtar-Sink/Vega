<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria os componentes `Sparkline` e `StatCard` em `src/`, com a variação por ícone e texto, e os monta na seção "Gráficos" do arquivo "Vega" no Figma, com a linha no mapa e a entrada no retrato. Feito: 34 testes passam nas duas pastas, e a checagem do Figma fecha com `componentes=2` e todas as contagens de falha em 0.

**Como funciona**

O `Sparkline` é um SVG pequeno, sem eixos nem parada de Tab, que ocupa a largura do contêiner: o `viewBox` fixo de 100 × 24 estica com `preserveAspectRatio="none"`, e o traço não engrossa porque usa `vector-effect: non-scaling-stroke`. Os pontos saem de uma função pura que espalha os valores na largura e na altura, com uma margem. O nome acessível junta o rótulo, a direção (último valor contra o primeiro, com os textos de `labels`) e o último valor formatado.

O `StatCard` mostra o rótulo, o valor formatado e, com `delta`, a direção em ícone e palavra, sempre na cor de texto suave: a direção nunca depende da cor, e as cores de estado continuam reservadas (RN-04). Com `trend`, ele desenha um `Sparkline` com o mesmo rótulo. A função de direção é uma só, no `Sparkline`, e o cartão a reutiliza.

Depois do código, os dois vão para a seção "Gráficos" do Figma, criada pela TASK-05: primeiro o `Sparkline`, depois o `StatCard`, que usa uma instância dele. A leitura de volta e a checagem seguem as da TASK-05.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/sparkline/` | Tipos, constantes, funções de pontos e direção, componente, CSS e testes | RF-15, RF-19, RF-21 |
| `src/stat-card/` | Tipos, ícones internos, texto da variação, componente, CSS e testes | RF-14, RN-04, CT-14 |
| Arquivo "Vega" no Figma, seção "Gráficos" | `Sparkline` e `StatCard` como componentes simples | RF-25 |
| `vostok/work/tasks/SPEC-007/figma/sparkline.json`, `stat-card.json` | Leitura de volta com `unbound` e `assinatura` | Base da checagem do Figma |
| `docs/figma.md`, tabela "Componentes" | Linhas `Sparkline` e `StatCard` do lote 5 | RF-25 |
| `docs/figma-retrato.json` | Entradas dos dois componentes e `gerado_em` | RF-25 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Último ponto como subcaminho de comprimento zero com ponta redonda e traço sem escala | `circle` no `viewBox` | Com `preserveAspectRatio="none"`, o `circle` vira elipse quando a largura muda; a ponta redonda com traço sem escala fica sempre redonda (RF-15) |
| Ícone de estável reaproveita o `MinusIcon` da Vega; alta e queda são ícones internos com `createIcon` e `TrendingUp`/`TrendingDown` do `lucide-react` | Três ícones novos, ou exportar os de tendência | O traço já existe; os de tendência só servem ao cartão e não entram na superfície pública ([project/architecture-03]) |
| Variação na cor `--text-muted` nas três direções | Verde para alta e vermelho para queda | RN-04: cores de estado ficam reservadas e a direção nunca depende só da cor |
| Estável mostra só a palavra, sem número | "Estável 0" | O zero não acrescenta informação e soa estranho no leitor de tela |
| Nome do `Sparkline` montado com o texto fixo "último valor" (em constante), substituível pelo `aria-label` do produto | Nova chave em `ChartLabels` | `ChartLabels` tem as chaves fixadas pela spec; o `aria-label` antes do `...rest` deixa o produto em outro idioma trocar o nome inteiro |
| Sem `transition` nem `animation` no CSS dos dois, e o teste de RNF-06 confere essa ausência | Animar a entrada da linha | Nada muda de estado nesses componentes; sem movimento, o RNF-06 se cumpre sem o bloco de movimento reduzido |
| Espessuras do traço com `var(--space)` | Números soltos, como nos ícones | Mantém [project/code-style-02] e permite a checagem de medida literal |
| Função de direção em `sparkline.utils.ts`, usada pelo cartão | Uma cópia em cada pasta | Uma regra só para alta, queda e estável |

**Figma**

O `Sparkline` é o componente 46:348 e o `StatCard` é o 46:354, com o ícone interno 46:351. A seção `Gráficos` foi ampliada para 1184 x 253 para caber os quatro componentes. O print `cartao-tendencia-figma.png` veio do `get_screenshot` da seção.

**Riscos**

- O núcleo `src/chart-core` vem da TASK-03 (`seriesColor`, `linePath`, `defaultFormatValue`, `DEFAULT_CHART_LABELS`); os testes desta tarefa não comparam o caminho da linha, só o do último ponto, que o próprio `Sparkline` monta.
- O ícone de alta no Figma é desenhado a partir do SVG do `lucide-react`, porque não existe no arquivo; ele fica dentro do `StatCard`, sem virar componente próprio.
- A instância do `Sparkline` dentro do `StatCard` estica pela restrição `SCALE` do vetor; se o conector não aplicar a restrição, a linha fica com a largura original.
- A seção "Gráficos" e as linhas do lote 5 vêm da TASK-05; sem elas, o passo 15 para a tarefa.

**Referências**

RF-07, RF-14, RF-15, RF-19, RF-21, RF-25; CT-14; RN-04; RNF-04, RNF-05, RNF-06, RNF-08. Arquivos em comum com a TASK-05, da mesma onda: `docs/figma.md`, `docs/figma-retrato.json` e a seção "Gráficos" do arquivo "Vega" no Figma; o Coordenador executa a TASK-05 primeiro e esta depois, em sequência, porque a TASK-05 cria a seção e as primeiras linhas do lote 5.
