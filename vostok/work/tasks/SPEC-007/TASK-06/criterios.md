### Concluída quando

- [x] O cartão de número mostra o rótulo e o valor formatado e, com variação, um ícone e a palavra da direção: alta e queda com o valor, estável sem número (RF-14, CT-14, RN-04).

  > Como comprovar: em `testes-cartao-tendencia.txt`, ver aprovados `shows the label and the formatted value`, `shows an increase with an icon and the direction text`, `shows a decrease with an icon and the direction text` e `shows no change with an icon and the direction text`; no print `cartao-tendencia-360.png`, ver `Alta 12`, `Queda 4%` e `Estável` com os ícones.

- [x] A variação nunca depende só da cor: usa a cor de texto suave, sem as cores de estado (RN-04).

  > Como comprovar: em `testes-cartao-tendencia.txt`, ver aprovado `never relies on status colors`; no print `cartao-tendencia-360.png`, ver a variação em cinza nos dois temas.

- [x] Com a tendência, o cartão mostra a linha de tendência, sem eixos, com o último valor marcado e um nome que resume a direção e o último valor (RF-14, RF-15, CT-14).

  > Como comprovar: em `testes-cartao-tendencia.txt`, ver aprovados `shows the sparkline of the trend`, `names the trend and the last value`, `names a decrease and no change`, `marks the last point` e `draws without axes or text`.

- [x] A linha de tendência usa a cor da posição escolhida, ocupa a largura do contêiner e não deforma o ponto final (RF-15, RF-07).

  > Como comprovar: em `testes-cartao-tendencia.txt`, ver aprovados `draws the line with the series color`, `stretches to the container width` e `spreads the points across the width`; no print `cartao-tendencia-360.png`, ver o ponto final redondo.

- [x] Cartão e linha aceitam `formatValue`, `formatDelta` e `labels`, e nenhum dos dois tem parada de Tab (RF-21, RF-19).

  > Como comprovar: em `testes-cartao-tendencia.txt`, ver aprovados `formats the delta with formatDelta or formatValue`, `formats the last value with formatValue`, `accepts other labels` e os dois `has no tab stop`.

- [x] Cartão e linha passam no axe, repassam as props nativas e o `ref`, não têm animação e o texto usa só os tokens de texto (RNF-05, RNF-06, RNF-08).

  > Como comprovar: em `testes-cartao-tendencia.txt`, ver aprovados `has no axe violations`, `has no motion`, `colors text only with text tokens` e `passes className, style, data attributes and ref` das duas pastas.

- [x] As pastas do cartão e da linha passam no TypeScript, no ESLint e no Prettier, sem cor nem medida literal e sem arquivo de produção acima de 200 linhas (RNF-04, [project/code-style-02], [project/code-style-08]).

  > Como comprovar: rodar a Verificação da tarefa e ver todos os comandos terminarem com código 0, com a linha `OK: arquivos de produção com até 200 linhas`.

- [x] Sparkline e StatCard estão na seção "Gráficos" do arquivo "Vega" no Figma, como componentes simples com a descrição do pacote e da pasta, sem valor solto, com linha `em dia` no mapa e entrada no retrato (RF-25).

  > Como comprovar: rodar o bloco da Verificação e ver `componentes=2`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0` (apoio: `figma-cartao-tendencia.txt`); abrir `cartao-tendencia-figma.png` e ver o cartão com a linha de tendência como no print do código.
