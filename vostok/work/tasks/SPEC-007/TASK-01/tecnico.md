<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Acrescentou os tokens `chart1` a `chart8` aos temas claro e escuro, com o espelho `--chart-1` a `--chart-8` no CSS, e mudou a API de tema para aceitar a paleta de gráficos inteira ou ausente.

**Como funciona**

Os oito valores de cada tema entram em `tokens.ts`, entre os tokens de estado e as sombras, e o `tokens.css` os espelha sob `:root, [data-theme='light']` e `[data-theme='dark']`. A lista `CHART_TOKENS` fixa a ordem das posições de cor que os gráficos usam, e o tipo `ChartToken` vem dela. O teste de espelho existente já converte `chart1` em `--chart-1`, então cobre as chaves novas sem mudança; a tarefa acrescentou testes explícitos dos valores, do comentário de provisória e da sobrescrita por CSS.

A sobrescrita por CSS é testada com cores de teste, aplicadas no `div` com `setProperty`. O `span` filho lê o valor sobrescrito, e o `span` irmão lê o valor do tema, nos dois modos.

**Execução**

Os testes e a regressão passaram. A regressão rodou os mesmos comandos do baseline, com um comando a mais. Os testes não rodaram de novo: como a Verificação, o Baseline e as mudanças eram iguais à rodada de 2026-12-05 18:44 UTC, o resultado dessa rodada foi reaproveitado.

As evidências ficaram em `TASK-01/evidencias/`. São o print `paleta-graficos-360.png`, que mostra as duas paletas a 360 px e foi conferido no chat, e o diff `regra-tema.diff`, da regra de tema.

O `ThemeTokens` passa a ser a soma de duas partes: todas as chaves que não são de gráfico, obrigatórias como antes, e a paleta de gráficos, que é inteira ou ausente. Um tema próprio sem a paleta continua compilando e, no navegador, herda as `--chart-*` do `tokens.css`. Uma paleta pela metade não cabe em nenhum dos dois lados da união e o `tsc` a recusa.

Como as chaves de gráfico podem faltar, as checagens de contraste passam a aceitar só as chaves que nunca faltam. As regras do tema ganham a exceção e a sobrescrita das `--chart-*` por CSS.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/theme/tokens.ts`, `light` e `dark` | `chart1` a `chart8`; no escuro, comentário de provisória | RF-01, RF-02, RN-06 |
| `src/theme/tokens.ts` | `CHART_TOKENS` e `ChartToken` exportados | Contrato "Tokens" da spec; usados pela checagem (TASK-02) e pelo núcleo dos gráficos (TASK-03) |
| `src/theme/tokens.css` | `--chart-1` a `--chart-8` nos dois blocos de tema | RF-03, FA-01 |
| `src/theme/theme.ts`, `ThemeTokens` | Chaves sem gráfico obrigatórias e `ChartPaletteTokens` inteira ou ausente | RF-04, CB-07, decisões 2, 18 e 21 |
| `src/theme/contrast.ts`, `ContrastRequirement` e `req` | Tipados com `ContrastToken`, sem as chaves de gráfico | RF-04; `tokens[foreground]` continua `string` |
| `src/theme/tokens.test.ts` | Ordem das paletas, comentário de provisória, `--chart-*` em cada tema e sobrescrita por CSS | CT-01, CT-02, CT-03, RF-06 |
| `src/theme/theme.test.ts` | Tema sem paleta aceito; paleta parcial e falta de `primary` recusadas com `@ts-expect-error` | CT-04, CB-07 |
| `vostok/rules/project/theme.md` | Exceção na [project/theme-02]; `--chart-*` na [project/theme-04] | RF-06, decisões 7 e 26 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| União `{ todas }` ou `{ todas?: never }` para a paleta | Chaves opcionais uma a uma | A opcional por chave aceitaria a paleta parcial, que o CB-07 recusa |
| Tema sem paleta herda as `--chart-*` do `tokens.css` | Preencher a paleta padrão no objeto do tema em `defineTheme` | `defineTheme` devolve o próprio objeto (teste existente `defineTheme returns the theme it receives`); a cor em tela vem do CSS (FA-01, decisão 26) |
| `CHART_TOKENS` e `ChartToken` em `tokens.ts` | Declarar em `theme.ts` | O contrato da spec os coloca em `tokens.ts`, junto dos valores |
| Checagens de contraste sem as chaves de gráfico | Exigir contraste das cores de gráfico | As cores de gráfico usam separação e legenda, não 3:1 (decisões 3 e 19); e podem faltar no tema |
| Teste do comentário lendo `tokens.ts` como texto | Só conferir o comentário na revisão | O CT-02 pede ler o comentário; o teste o mantém junto da paleta |
| Sobrescrita testada no jsdom, como a camada de marca | Teste só da regra escrita | Prova a [project/theme-04] ampliada com o mesmo mecanismo da marca |
| Print das oito cores só por `var(--chart-N)` | Sem print | A tarefa muda `tokens.css`; o print mostra as duas paletas em tela, a 360 px |

**Riscos**

- `tokens.ts` passou de 153 para 188 linhas, abaixo do limite de 200.
- `Omit<ThemeTokens, ...>` sobre a união pode mudar o tipo das chaves de gráfico nos testes existentes; o `tsc` sem saída na Verificação cobre.
- A lista de chaves do `light` cresce, e o Figma da SPEC-005 derivava variáveis `color/*` de todas as chaves; a TASK-04 cria as variáveis com o nome `chart/N`, sem tocar nas `color/*`.
- A paleta escura é provisória. Os valores de `chart1` a `chart8` no escuro devem ser revistos quando o tema escuro for refeito (RN-06).
- `ContrastToken` exclui as chaves de gráfico. As cores de gráfico não passam pelas checagens de contraste, porque podem faltar no tema e porque a separação entre séries vem da legenda.
- `CHART_TOKENS` define a ordem das cores. A posição 1 é `chart1`, e mudar a ordem troca a cor de cada série. Os testes de ordem também precisam ser ajustados.
- `chart1` (`#6D4CE2`) não é a mesma cor de `primary` (`#6D28D9`). A cor de marca não entra na paleta de gráficos.
- `defineTheme` não preenche a paleta. Um tema sem paleta fica sem `chart1` no objeto, e a cor em tela vem de `--chart-*` do `tokens.css`. Quem lê a paleta em JavaScript precisa tratar a ausência.
- O teste do comentário de provisória lê `tokens.ts` como texto, do trecho `export const dark` até `export const radii`. Se essas linhas mudarem de lugar, o teste precisa ser ajustado.
- `tokens.css` continua sendo espelho escrito à mão. O teste de espelho pega divergência de valor, mas não cria a linha nova sozinho.

**Referências**

RF-01, RF-02, RF-03, RF-04, RF-06, CT-01, CT-02, CT-03, CT-04, CB-07, RN-06, FA-01 e as decisões 2, 7, 9, 14, 17, 18, 21 e 26 da spec. A parte do CT-06 que renderiza o `BarChart` fica na TASK-07. Onda 1 só com esta tarefa: nenhum arquivo em comum.
