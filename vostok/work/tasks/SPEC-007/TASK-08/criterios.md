### Concluída quando

- [ ] O gráfico desenha linha, área e área empilhada, com uma linha e, nas áreas, um preenchimento por série na cor dela (RF-10, CT-10).

  > Como comprovar: em `testes-line-chart.txt`, ver aprovados `draws one line per series`, `fills the area under each line` e `stacks the areas`; no print `line-chart-360.png`, ver as três variantes.

- [ ] Ao passar o mouse, a linha-guia vertical vai ao x mais próximo e a dica mostra esse x com o valor de cada série; ao sair, as duas somem (RF-10, CT-10).

  > Como comprovar: em `testes-line-chart.txt`, ver aprovados `shows the guide line and the tooltip of the nearest x on mouse move` e `picks the nearest column with data`; no print `line-chart-360.png`, ver a linha-guia e a dica abertas.

- [ ] Com dez séries, oito aparecem coloridas e as duas últimas viram uma linha "Outros", na cor neutra de borda, com os valores somados em cada x (RF-08, CT-08).

  > Como comprovar: em `testes-line-chart.txt`, ver aprovados `groups the ninth series on into Outros summed per x` e `sums the overflow series per x`.

- [ ] Numa hora sem dado, o eixo mantém o intervalo regular e a linha e a área se interrompem, sem ligar as horas vizinhas (CB-09).

  > Como comprovar: em `testes-line-chart.txt`, ver aprovados `breaks the line at a missing hour on a regular axis`, `breaks the line and the area at an empty column` e `places time columns at a regular step`; no print `line-chart-360.png`, ver o vão em `10:00`.

- [ ] O gráfico tem uma só parada de Tab; as setas, Home e End percorrem os pontos por x e por série, cada ponto tem nome com série, x e valor, e o foco abre a dica (RF-19).

  > Como comprovar: em `testes-line-chart.txt`, ver aprovado `moves between points with the keyboard and opens the tooltip on focus`.

- [ ] Fora de um `ChartFrame`, o gráfico não desenha legenda e, com duas séries ou mais, avisa no console em desenvolvimento; esconder uma série não muda a cor das outras (RF-07, RF-18).

  > Como comprovar: em `testes-line-chart.txt`, ver aprovados `warns outside a ChartFrame with two or more series` e `hides series in hiddenKeys without changing the other colors`.

- [ ] O gráfico passa no axe, acompanha a largura do contêiner, repassa as props nativas e o `ref`, anima só com os tokens de movimento, para a animação com movimento reduzido e nunca pinta texto com a cor de uma série (RNF-04, RNF-05, RNF-06, RNF-08).

  > Como comprovar: em `testes-line-chart.txt`, ver aprovados `has no axe violations`, `follows the container width`, `passes className, style, data attributes and ref to the root`, `animates only with motion tokens and stops with reduced motion` e `never paints text with a series color`; rodar a Verificação e ver o código 0 na busca por cor literal.

- [ ] A pasta `src/line-chart` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`.

- [ ] O `LineChart` está no arquivo "Vega" do Figma como conjunto com as três variantes, cores ligadas às variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-25).

  > Como comprovar: em `figma-line-chart.txt`, ver `variantes=3`, `faltando=0`, `variantes_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `line-chart-figma.png` e conferir as três variantes.
