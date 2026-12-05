### Concluída quando

- [x] Cada série recebe a cor pela posição dela na lista, uma série pode fixar a própria posição e, com a posição repetida, a segunda recebe a próxima livre com aviso só em desenvolvimento (RF-07, CB-08).

  > Como comprovar: rodar `pnpm vitest run src/chart-core --reporter=verbose` e ver aprovados `colors series by their position in the list`, `honors a fixed color slot`, `warns and gives a repeated slot the next free one` e `does not warn in production`; apoio em `testes-chart-core.txt`.

- [x] Com dez séries, oito ficam coloridas e as duas últimas viram uma série "Outros" na cor da borda, com os valores somados, e nunca aparece uma nona cor (RF-08, CT-08, RN-02).

  > Como comprovar: em `testes-chart-core.txt`, ver aprovados `groups series from the ninth on into Others`, `sums the overflow values per datum` e `caps the palette at eight colors with a neutral Others`; no print `chart-core-360.png`, ver oito barras coloridas e a barra `Outros` cinza nos dois temas.

- [x] Esconder uma série não muda a cor das que ficam, e "Outros" só some quando todas as séries dele estão escondidas (RN-01).

  > Como comprovar: em `testes-chart-core.txt`, ver aprovados `keeps the colors when a series is hidden` e `hides Others only when all its series are hidden`.

- [x] As escalas arredondam o eixo para números redondos com o zero incluído, dividem as categorias em faixas e empilham os valores negativos abaixo do zero, separados dos positivos (CB-02, RN-05).

  > Como comprovar: em `testes-chart-core.txt`, ver aprovados `rounds the domain to nice numbers and includes zero`, `extends the domain below zero for negative values`, `makes nice ticks`, `splits a range into bands` e `stacks positives up and negatives down`.

- [x] Uma hora sem dado continua no eixo de tempo, e a linha quebra nela em vez de ligar os vizinhos por cima (CB-09).

  > Como comprovar: em `testes-chart-core.txt`, ver aprovados `keeps a regular hourly grid when an hour is missing`, `walks days across the year`, `buckets by local day, not UTC`, `breaks the line at a missing point` e `splits the area at a missing point`; no print `chart-core-360.png`, ver a linha interrompida em `10:00`.

- [x] O gráfico acompanha a largura do contêiner, redesenha quando ela muda e não desenha nada com largura zero (RF-20, CT-19, CB-04).

  > Como comprovar: em `testes-chart-core.txt`, ver aprovados `measures the container width`, `redraws when the width changes`, `rounds the width down` e `draws nothing while the width is zero`.

- [x] As marcas têm uma só parada de Tab, as setas mudam de categoria e de série, Home e End vão à primeira e à última categoria, sem dar a volta nas bordas, e cada marca tem nome com série, categoria e valor (RF-19).

  > Como comprovar: em `testes-chart-core.txt`, ver aprovados `has a single tab stop`, `moves between categories with left and right`, `moves between series with up and down`, `jumps with Home and End`, `stops at the edges without wrapping`, `returns to the last active mark on the next Tab` e `names a mark with series, category and value`.

- [x] Um gráfico com duas ou mais séries fora do quadro de gráfico avisa no console em desenvolvimento, e fica em silêncio dentro do quadro, com uma série só ou em produção (RF-18).

  > Como comprovar: em `testes-chart-core.txt`, ver aprovados `warns outside a ChartFrame with two or more series`, `does not warn with a single series`, `does not warn inside a ChartFrame` e `does not warn in production`.

- [x] Os textos padrão estão em português e os números são formatados no idioma pedido (RF-21).

  > Como comprovar: em `testes-chart-core.txt`, ver aprovados `has the default labels in Portuguese`, `formats numbers in pt-BR by default`, `formats with the locale` e `names Others with the given label`.

- [x] Os rótulos dos eixos usam a cor de texto suave, nunca a cor de uma série, ficam fora do leitor de tela, e as marcas só animam com os tokens de movimento, sem animação com movimento reduzido (RNF-06, RNF-08).

  > Como comprovar: em `testes-chart-core.txt`, ver aprovados `uses text tokens for labels, never series colors`, `hides the axis from assistive technology`, `fades marks only with motion tokens` e `turns transitions off with reduced motion`; no print `chart-core-360.png`, ver os rótulos dos eixos em cinza nos dois temas.

- [x] O núcleo passa no TypeScript, no ESLint e no Prettier, não declara cor literal, nenhum arquivo de produção passa de 200 linhas e nada dele é exportado pelo índice do pacote ([project/code-style-01], [project/code-style-02], [project/code-style-08]).

  > Como comprovar: rodar a Verificação da tarefa e ver todos os comandos terminarem com código 0, com a linha `OK: arquivos de produção com até 200 linhas`.
