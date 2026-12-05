### Concluída quando

- [ ] A legenda lista cada série com a cor e o nome, e as séries a partir da nona aparecem juntas como "Outros", na cor neutra (RF-16, RF-08).

  > Como comprovar: em `testes-legenda-dica.txt`, ver aprovados `lists every series with its color and name` e `groups the overflow in Outros and toggles all of its keys`.

- [ ] Cada item da legenda liga e desliga a série com clique, Enter ou espaço, e o estado é anunciado como pressionado ou não (RF-16, CT-15).

  > Como comprovar: em `testes-legenda-dica.txt`, ver aprovados `toggles a series on click and announces it with aria-pressed`, `toggles a series with the keyboard` e `calls onToggle with the keys of the item`.

- [ ] Desligar uma série não muda a cor das outras; a série desligada fica com a amostra vazada e o nome mais apagado (RF-16, RN-01).

  > Como comprovar: em `testes-legenda-dica.txt`, ver aprovados `keeps the other colors when a series is hidden` e `shows a hidden series with a hollow swatch and muted text`; no print `legenda-dica-360.png`, ver a bolinha de "Revisão" vazada nos dois temas.

- [ ] A dica mostra a categoria e, para cada série, a cor, o nome e o valor formatado por `formatValue`, com os textos de `labels` (RF-17, RF-21, CT-16).

  > Como comprovar: em `testes-legenda-dica.txt`, ver aprovados `shows the category, the series and the values`, `shows values formatted by formatValue` e `names the overflow series with labels`; no print `legenda-dica-360.png`, ver a dica "Ter" com três valores.

- [ ] A dica descreve o grupo do gráfico pelo `aria-describedby` e não tem elemento focável (RF-17).

  > Como comprovar: em `testes-legenda-dica.txt`, ver aprovados `describes the chart group through aria-describedby` e `has no focusable element`.

- [ ] Legenda e dica passam no axe, repassam as props nativas e o `ref`, animam só com os tokens de movimento e param com o movimento reduzido, e o texto usa só os tokens de texto (RNF-05, RNF-06, RNF-08).

  > Como comprovar: em `testes-legenda-dica.txt`, ver aprovados os testes `has no axe violations`, `animates only with motion tokens and stops with reduced motion`, `colors text only with text tokens` e `passes className, style, data attributes and ref` das duas pastas.

- [ ] As pastas da legenda e da dica passam no TypeScript, no ESLint e no Prettier, sem cor nem medida literal e sem arquivo de produção acima de 200 linhas (RNF-04, [project/code-style-02], [project/code-style-08]).

  > Como comprovar: rodar a Verificação da tarefa e ver todos os comandos terminarem com código 0, com a linha `OK: arquivos de produção com até 200 linhas`.

- [ ] ChartTooltip e ChartLegend estão na seção "Gráficos" do arquivo "Vega" no Figma, como componentes simples com a descrição do pacote e da pasta, sem valor solto, com linha `em dia` no mapa e entrada no retrato (RF-25).

  > Como comprovar: rodar o bloco da Verificação e ver `componentes=2`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0` (apoio: `figma-legenda-dica.txt`); abrir `legenda-dica-figma.png` e ver os dois componentes como no print do código.
