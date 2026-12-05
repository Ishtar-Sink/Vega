### Concluída quando

- [x] O tema claro tem as oito cores de gráfico na ordem violeta, laranja, ciano, amarelo, rosa, verde, azul e vermelho, com os valores da spec (RF-01, CT-01).

  > Como comprovar: em `testes-tema.txt`, ver aprovado `light chart palette has the eight colors in order`; no print `paleta-graficos-360.png`, ver a faixa do painel claro nessa ordem.

- [x] O tema escuro tem as oito cores provisórias na mesma ordem de matizes, com o comentário de provisória logo acima delas no código (RF-02, CT-02).

  > Como comprovar: em `testes-tema.txt`, ver aprovados `dark chart palette has the eight provisional colors in order` e `marks the dark chart palette as provisional in tokens.ts`; abrir `src/theme/tokens.ts` e ver o comentário `// Paleta de gráficos provisória` na linha acima de `chart1` do objeto `dark`.

- [x] O CSS declara `--chart-1` a `--chart-8` sob o seletor de cada tema, com os mesmos valores do código, e o teste de espelho continua passando (RF-03, CT-03).

  > Como comprovar: em `testes-tema.txt`, ver aprovados `tokens.css declares --chart-1 to --chart-8 under each theme`, `tokens.css mirrors tokens.ts in the light theme on :root and [data-theme='light']` e `tokens.css mirrors tokens.ts in the dark theme`.

- [x] Um tema próprio sem as cores de gráfico compila e é aceito, e o tipo recusa tanto a paleta pela metade quanto a falta de outro token, como `primary` (RF-04, CT-04, CB-07).

  > Como comprovar: em `testes-tema.txt`, ver aprovados `accepts a theme without the chart palette`, `rejects, at type level, a partial chart palette` e `rejects, at type level, a theme without primary`; rodar `pnpm exec tsc --noEmit --pretty false` e ver a saída vazia, sem `Unused '@ts-expect-error' directive`.

- [x] As cores de gráfico podem ser trocadas por variável CSS em tempo de execução nos dois temas, e as regras do tema registram a exceção da paleta e a sobrescrita das `--chart-*` (RF-06).

  > Como comprovar: em `testes-tema.txt`, ver aprovados `chart palette is overridable by CSS variables at runtime in light` e `... in dark`; na diff `regra-tema.diff`, ver `Exceção: a paleta de gráficos` em `[project/theme-02]` e `--chart-1` a `--chart-8` em `[project/theme-04]`.

- [x] As checagens de contraste e os testes existentes do tema continuam passando, sem as cores de gráfico nas checagens (RF-04).

  > Como comprovar: em `testes-tema.txt`, ver aprovados `the Ishtar Sink theme has no contrast violation` e os casos `light: text on bg >= 4.5` e `dark: textFaint on surface >= 3`; abrir `src/theme/contrast.ts` e ver `ContrastToken = Exclude<keyof ThemeTokens, ChartToken>`.

- [x] A pasta `src/theme` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção alterado passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação da tarefa e ver todos os comandos terminarem com código 0, com a linha `OK: arquivos de produção com até 200 linhas`.
