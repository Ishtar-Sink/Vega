### Concluída quando

- [x] Com duas séries, cada ponto fica na posição dada pelas escalas dos dois eixos e na cor da sua série (RF-12, CT-12).

  > Como comprovar: rodar `pnpm vitest run src/scatter-chart --reporter=verbose` e ver aprovados `places the points by the scales with the series colors` e `orders the points by x` (apoio: `testes-scatter-chart.txt`).

- [x] Com dez séries, os pontos das oito primeiras têm as oito cores e os das excedentes ficam em "Outros", na cor neutra (RF-08, CT-08).

  > Como comprovar: em `testes-scatter-chart.txt`, ver aprovados `puts the points beyond eight series into Others` e `moves the points of the 9th series on into Others`; no print `scatter-chart-360.png`, pontos cinza no gráfico de baixo.

- [x] As setas percorrem os pontos em ordem de x com uma só parada de Tab, cada ponto tem nome com a série e os valores, e o foco ou o mouse abre a dica (RF-17, RF-19).

  > Como comprovar: em `testes-scatter-chart.txt`, ver aprovados `walks the points in x order with the arrow keys` e `opens the tooltip on focus and on hover`.

- [x] Esconder uma série tira os pontos dela sem mudar a cor das demais (RN-01).

  > Como comprovar: em `testes-scatter-chart.txt`, ver aprovados `hides the points of hidden series` e `drops the points of hidden series and keeps the colors`.

- [x] A dispersão acompanha a largura do contêiner, não desenha nada com largura zero, aceita `labels` e `formatValue`, repassa as props nativas e o `ref`, e passa no axe (RF-20, RF-21, CB-04, RNF-05).

  > Como comprovar: em `testes-scatter-chart.txt`, ver aprovados `follows the container width`, `accepts labels and formatValue`, `passes className, style, data attributes and ref to the root` e `has no axe violations`.

- [x] Os rótulos dos eixos usam os tokens de texto, nunca a cor de uma série, e o movimento usa só os tokens de duração e para com movimento reduzido (RNF-06, RNF-08).

  > Como comprovar: em `testes-scatter-chart.txt`, ver aprovados `never paints text with a series color` e `animates only with motion tokens and stops with reduced motion`; no print `scatter-chart-360.png`, os rótulos em cor suave nos dois temas.

- [x] A pasta `src/scatter-chart` passa no TypeScript, no ESLint e no Prettier, não tem cor literal e nenhum arquivo de produção passa de 200 linhas (RNF-04, [project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação da tarefa e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`.

- [x] O ScatterChart está no arquivo "Vega" do Figma como componente simples, com as cores ligadas às variáveis, a descrição com o pacote e a pasta, a linha `em dia` no mapa e a entrada no retrato (RF-25).

  > Como comprovar: na saída da Verificação (`figma-scatter-chart.txt`), ver `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir o print `scatter-chart-figma.png` e ver os doze pontos em três cores.
