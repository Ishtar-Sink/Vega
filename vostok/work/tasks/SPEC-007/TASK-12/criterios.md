### Concluída quando

- [ ] Num gráfico de barras de três séries dentro do quadro, desligar a primeira série na legenda e reordenar os valores mantém as outras duas na segunda e na terceira cor da paleta (CT-07, RF-16, RN-01).

  > Como comprovar: em `testes-chart-frame.txt`, ver aprovado `keeps the series colors when a series is hidden and values are reordered`, que confere `var(--chart-2)` e `var(--chart-3)` nas marcas das séries que ficam.

- [ ] Cada série da legenda liga e desliga com o clique e com Enter ou Espaço, o estado é anunciado como botão pressionado e, com a rosca no quadro, a fatia desligada sai e o total do centro soma só as fatias visíveis (CT-15, RF-16).

  > Como comprovar: em `testes-chart-frame.txt`, ver aprovados `toggles a series with the mouse and the keyboard` e `removes a hidden slice and its value from the donut total` (total de `2.000` para `1.700`).

- [ ] O botão do quadro troca o gráfico pela tabela com as colunas declaradas e os mesmos dados, e o texto dele alterna entre "Ver tabela" e "Ver gráfico"; um gráfico de duas séries fora do quadro não tem legenda e avisa no console em desenvolvimento (CT-17, RF-18, RN-03).

  > Como comprovar: em `testes-chart-frame.txt`, ver aprovados `switches between the chart and the table`, `formats table numbers with the column format` e `warns when a chart with two series is used outside a frame`; no print `chart-frame-360.png`, ver o quadro do meio com a tabela e o botão "Ver gráfico".

- [ ] Com todas as séries desligadas ou sem dados, o quadro mostra o aviso "Sem dados para mostrar" no lugar do gráfico, e a legenda continua visível para religar as séries (CB-01, FA-04).

  > Como comprovar: em `testes-chart-frame.txt`, ver aprovados `shows the empty state with the legend when every series is hidden` e `shows the empty state when there is no data`; no print `chart-frame-360.png`, ver o terceiro quadro de cada tema com o aviso e a legenda.

- [ ] Com uma só série, o quadro não mostra caixa de legenda e o título nomeia o gráfico (CB-03).

  > Como comprovar: em `testes-chart-frame.txt`, ver aprovado `has no legend with a single series`.

- [ ] O estado das séries desligadas funciona controlado pelo produto ou guardado no próprio quadro, e os textos podem ser trocados (RF-16, RF-21).

  > Como comprovar: em `testes-chart-frame.txt`, ver aprovados `works uncontrolled and reports changes`, `follows the hidden keys of a controlled frame` e `accepts other labels`.

- [ ] O quadro passa no axe nas duas vistas, repassa as props nativas, usa só tokens de movimento com o bloco de movimento reduzido e pinta texto só com os tokens de texto, sem cor literal (RNF-04, RNF-05, RNF-06, RNF-08).

  > Como comprovar: em `testes-chart-frame.txt`, ver aprovados `has no axe violations in the chart and the table views`, `passes className, style, data attributes and ref to the figure`, `uses motion tokens and stops motion when reduced` e `colors text only with text tokens`; rodar a Verificação e ver os comandos de cor literal e de unidades terminarem com código 0.

- [ ] Nos temas claro e escuro, a 360 px, o quadro mostra gráfico, tabela e vazio sem texto cortado nem rolagem horizontal da página (RF-18, CB-01).

  > Como comprovar: abrir `chart-frame-360.png` e ver as duas colunas, cada uma com os três quadros dentro da largura, a legenda e o botão quebrando de linha quando preciso.

- [ ] O ChartFrame existe no Figma como componente simples na seção de gráficos, com a legenda, o botão e o gráfico de barras como instâncias, sem valor solto, com a linha "em dia" no mapa e a entrada no retrato (RF-25).

  > Como comprovar: em `figma-chart-frame.txt`, ver `componente=ChartFrame`, `instancias_faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `chart-frame-figma.png` e ver o quadro montado.

- [ ] A pasta `src/chart-frame` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`.
