### Concluída quando

- [ ] A separação entre cores vizinhas bate com a referência, com diferença de até 0,1: no claro, o par 4–5 dá 20,5 na visão normal, 19,8 em protan e 17,0 em deutan; no escuro, o par 5–6 dá 38,2, 22,5 e 10,1 (RF-05, CT-05).

  > Como comprovar: em `testes-paleta.txt`, ver aprovadas as seis linhas `matches the reference ΔE`.

- [ ] As paletas padrão clara e escura passam em todas as checagens, e um tema sem paleta de gráficos é conferido com a paleta do Ishtar Sink, também sem nada a apontar (RF-05, RNF-01, RNF-02, CT-05).

  > Como comprovar: em `testes-paleta.txt`, ver aprovados `finds nothing wrong in the default palettes` e `checks the Ishtar Sink palette when a theme has none`.

- [ ] Duas vizinhas quase iguais são apontadas nas três visões, com o mínimo 15 na normal e 8 em protan e deutan, e a 8ª cor nunca é comparada com a 1ª (RF-05, CT-05).

  > Como comprovar: em `testes-paleta.txt`, ver aprovados `points two nearly equal neighbors`, `points violations in the dark palette too` e `does not compare the last color with the first`.

- [ ] Uma cor com luminosidade 0,95 é apontada como fora da faixa do claro (0,43 a 0,78), e uma cor cinza é apontada como abaixo do croma 0,10 (RF-05, CT-05).

  > Como comprovar: em `testes-paleta.txt`, ver aprovados `points a color out of the lightness range` e `points a gray color below the minimum chroma`.

- [ ] `checkChartPalette`, `CHART_TOKENS` e os tipos da violação são exportados pelo módulo de tema, e as funções auxiliares de cor não são (RF-05).

  > Como comprovar: abrir `src/theme/index.ts` e ver `checkChartPalette` de `./chart-palette`, `CHART_TOKENS` na lista de `./tokens` e os tipos `ChartPaletteViolation`, `ChartVision` e `ChartToken`, sem `deltaE` nem `toOklch`; rodar a Verificação e ver o `tsc` sem linhas de `src/theme/`.

- [ ] A pasta `src/theme` passa no TypeScript, no ESLint e no Prettier, os testes do tema e do índice público continuam passando e o arquivo novo tem até 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos terminarem com código 0, com a linha `OK: chart-palette.ts com até 200 linhas`.
