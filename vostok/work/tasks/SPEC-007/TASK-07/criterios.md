### Concluída quando

- [x] A barra da primeira série é pintada pela variável `--chart-1`, sem cor fixa, e o arquivo de tokens declara essa variável no tema claro e no escuro (CT-06).

  > Como comprovar: em `testes-bar-chart.txt`, ver aprovado `paints series 1 with the chart-1 variable`.

- [x] Com dez séries, oito aparecem coloridas e as duas últimas viram uma série "Outros", na cor neutra de borda, com os valores somados em cada categoria (RF-08, CT-08).

  > Como comprovar: em `testes-bar-chart.txt`, ver aprovados `groups the ninth series on into Outros summed per category` e `sums the overflow series per category`.

- [x] O gráfico desenha barras verticais e horizontais nos modos simples, empilhado e agrupado, com o número e a posição certos em cada caso, e com eixo de dia e de hora em intervalo regular (RF-09, CT-09).

  > Como comprovar: em `testes-bar-chart.txt`, ver aprovadas as seis linhas `draws single bars`, `draws stacked bars` e `draws grouped bars` (vertical e horizontal) e `keeps a regular day axis`; no print `bar-chart-360.png`, ver as barras empilhadas e as agrupadas na horizontal.

- [x] No empilhado, os valores negativos ficam abaixo do zero, separados dos positivos (CB-02).

  > Como comprovar: em `testes-bar-chart.txt`, ver aprovados `stacks negative values below zero` e `stacks negatives below zero`; no print `bar-chart-360.png`, ver a barra de Escrita em Qui abaixo da linha do zero.

- [x] Uma hora sem dado fica vazia, e o eixo de tempo mantém o intervalo regular (CB-09).

  > Como comprovar: em `testes-bar-chart.txt`, ver aprovados `leaves a missing hour empty on a regular axis` e `fills missing days and hours with empty buckets`; no print `bar-chart-360.png`, ver `10:00` sem barra entre `09:00` e `11:00`.

- [x] A dica abre com o mouse e com o foco do teclado e mostra a categoria, as séries e os valores formatados (CT-16).

  > Como comprovar: em `testes-bar-chart.txt`, ver aprovados `shows the tooltip on hover with formatted values` e `moves between marks with the keyboard and opens the tooltip on focus`; no print `bar-chart-360.png`, ver a dica aberta nos dois temas.

- [x] No empilhado de 3 séries × 4 categorias, o Tab entra na primeira barra, → vai à categoria 2, ↓ à série 2, End à categoria 4 e o Tab seguinte sai do gráfico, e cada barra tem nome com série, categoria e valor (CT-18).

  > Como comprovar: em `testes-bar-chart.txt`, ver aprovado `moves between marks with the keyboard and opens the tooltip on focus`.

- [x] Fora de um `ChartFrame`, o gráfico não desenha legenda e, com duas séries ou mais, avisa no console em desenvolvimento; esconder uma série não muda a cor das outras (RF-07, RF-18).

  > Como comprovar: em `testes-bar-chart.txt`, ver aprovados `warns outside a ChartFrame with two or more series` e `hides series in hiddenKeys without changing the other colors`.

- [x] O gráfico passa no axe, acompanha a largura do contêiner, repassa as props nativas e o `ref`, anima só com os tokens de movimento e nunca pinta texto com a cor de uma série (RNF-04, RNF-05, RNF-06, RNF-08).

  > Como comprovar: em `testes-bar-chart.txt`, ver aprovados `has no axe violations`, `follows the container width`, `passes className, style, data attributes and ref to the root`, `animates only with motion tokens and stops with reduced motion` e `never paints text with a series color`; rodar a Verificação e ver o código 0 na busca por cor literal.

- [x] A pasta `src/bar-chart` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`.

- [x] O `BarChart` está no arquivo "Vega" do Figma como conjunto com as seis variantes de orientação e modo, cores ligadas às variáveis, descrição com o pacote e a pasta, uma linha `em dia` no mapa e a entrada no retrato (RF-25).

  > Como comprovar: em `figma-bar-chart.txt`, ver `variantes=6`, `faltando=0`, `variantes_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir `bar-chart-figma.png` e conferir as seis variantes.
