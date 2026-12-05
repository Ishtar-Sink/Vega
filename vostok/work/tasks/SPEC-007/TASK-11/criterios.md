### Concluída quando

- [ ] Numa grade de sete dias por 24 horas, o mapa de calor desenha 168 células, e a intensidade de cada uma cresce com o valor, numa escala derivada da primeira cor da paleta (RF-13, CT-13).

  > Como comprovar: rodar `pnpm vitest run src/heatmap --reporter=verbose` e ver aprovados `draws one cell per row and column with growing intensity`, `paints the cells with a scale of chart-1 over surface-muted` e `scales the intensity from 0 to 100` (apoio: `testes-heatmap.txt`).

- [ ] Com todos os valores zero, todas as células ficam na cor de base da escala e a dica mostra zero (CB-05).

  > Como comprovar: em `testes-heatmap.txt`, ver aprovados `shows zero when every value is zero` e `gives zero intensity when everything is zero`; no print `heatmap-360.png`, a grade de baixo inteira na cor de base.

- [ ] As setas andam pela grade, Home e End vão à primeira e à última coluna, há uma só parada de Tab, cada célula tem nome com a linha, a coluna e o valor, e o foco ou o mouse abre a dica (RF-17, RF-19).

  > Como comprovar: em `testes-heatmap.txt`, ver aprovados `moves on the grid with the arrow keys` e `opens the tooltip on focus and on hover`.

- [ ] O mapa de calor acompanha a largura do contêiner, não desenha nada com largura zero, aceita `formatValue`, repassa as props nativas e o `ref`, e passa no axe (RF-20, RF-21, CB-04, RNF-05).

  > Como comprovar: em `testes-heatmap.txt`, ver aprovados `follows the container width`, `accepts formatValue`, `passes className, style, data attributes and ref to the root` e `has no axe violations`.

- [ ] Os rótulos usam os tokens de texto, nunca a cor da escala, e o movimento usa só os tokens de duração e para com movimento reduzido (RNF-06, RNF-08).

  > Como comprovar: em `testes-heatmap.txt`, ver aprovados `never paints text with a series color` e `animates only with motion tokens and stops with reduced motion`; no print `heatmap-360.png`, os rótulos de dia e hora em cor suave nos dois temas.

- [ ] A pasta `src/heatmap` passa no TypeScript, no ESLint e no Prettier, não tem cor literal e nenhum arquivo de produção passa de 200 linhas (RNF-04, [project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação da tarefa e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`.

- [ ] O Heatmap está no arquivo "Vega" do Figma como componente simples, com as células na cor da primeira variável de gráfico sobre a base suave, a descrição com o pacote e a pasta, a linha `em dia` no mapa e a entrada no retrato (RF-25).

  > Como comprovar: na saída da Verificação (`figma-heatmap.txt`), ver `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir o print `heatmap-figma.png` e ver a grade com intensidades variadas.
