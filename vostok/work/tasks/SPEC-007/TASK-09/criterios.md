### Concluída quando

- [x] Com nove categorias, a rosca desenha seis fatias nas cores da posição de cada uma na lista, mais uma fatia "Outros" em cor neutra com a soma das demais, e mostra o total no centro (RF-11, CT-11).

  > Como comprovar: rodar `pnpm vitest run src/donut-chart --reporter=verbose` e ver aprovados `draws six slices and Others with the sum of the rest`, `shows the total in the center` e `keeps six slices and sums the rest into Others` (apoio: `testes-donut-chart.txt`).

- [x] As setas ← e → percorrem as fatias com uma só parada de Tab, cada fatia tem nome com a categoria e o valor, e o foco ou o mouse abre a dica com eles (RF-17, RF-19, CT-18).

  > Como comprovar: em `testes-donut-chart.txt`, ver aprovados `moves between slices with the arrow keys` e `opens the tooltip on focus and on hover`.

- [x] Uma fatia abaixo de 1% do total aparece com largura mínima visível e entra na dica (CB-06).

  > Como comprovar: em `testes-donut-chart.txt`, ver aprovados `gives a slice under 1% the minimum angle` e `draws a tiny slice with the minimum angle and shows it in the tooltip`; no print `donut-chart-360.png`, ver a fatia fina de `Recusadas` com a dica aberta.

- [x] Uma fatia escondida sai da rosca e do total do centro, e as demais mantêm a cor (RF-11, RN-01).

  > Como comprovar: em `testes-donut-chart.txt`, ver aprovados `removes hidden slices from the ring and the total` e `drops hidden slices and keeps the other colors`.

- [x] A rosca acompanha a largura do contêiner, não desenha nada com largura zero, aceita `labels` e `formatValue`, repassa as props nativas e o `ref`, e passa no axe (RF-20, RF-21, CB-04, RNF-05).

  > Como comprovar: em `testes-donut-chart.txt`, ver aprovados `follows the container width`, `accepts labels and formatValue`, `passes className, style, data attributes and ref to the root` e `has no axe violations`.

- [x] O texto do centro usa o token de texto, nunca a cor de uma fatia, e o movimento usa só os tokens de duração e para com movimento reduzido (RNF-06, RNF-08).

  > Como comprovar: em `testes-donut-chart.txt`, ver aprovados `never paints text with a series color` e `animates only with motion tokens and stops with reduced motion`; no print `donut-chart-360.png`, o total na cor do texto nos dois temas.

- [x] A pasta `src/donut-chart` passa no TypeScript, no ESLint e no Prettier, não tem cor literal e nenhum arquivo de produção passa de 200 linhas (RNF-04, [project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação da tarefa e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`.

- [x] O DonutChart está no arquivo "Vega" do Figma como componente simples, com as cores ligadas às variáveis, a descrição com o pacote e a pasta, a linha `em dia` no mapa e a entrada no retrato (RF-25).

  > Como comprovar: na saída da Verificação (`figma-donut-chart.txt`), ver `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`; abrir o print `donut-chart-figma.png` e ver a rosca com o total no centro.
