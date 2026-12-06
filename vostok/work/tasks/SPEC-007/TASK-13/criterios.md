### Concluída quando

- [x] O pacote exporta os dez componentes de gráfico, os tipos das props, `ChartSeries`, `ChartLabels`, `checkChartPalette`, `ChartPaletteViolation`, `CHART_TOKENS` e `ChartToken`, e nenhuma função, constante ou hook interno do núcleo dos gráficos (RF-24, CT-22).

  > Como comprovar: em `exportacoes.txt`, ver aprovados `exporta BarChart` a `exporta ChartFrame`, `exporta checkChartPalette`, `exporta CHART_TOKENS`, `exporta só a superfície pública` e `não exporta os internos dos gráficos`; em `build-0-4.txt`, ver `internos de chart-core no índice: 0` e `checkChartPalette(ishtarSinkTheme): []`.

- [x] O índice continua com até 200 linhas e passa no TypeScript, no ESLint e no Prettier, e a suíte inteira e o lint do projeto passam ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: em `exportacoes.txt`, ver `OK: índice com até 200 linhas`; em `suite-completa.txt`, ver o resumo sem `failed` e o Prettier sem arquivo listado.

- [x] A versão é a 0.4.0, sem nenhuma dependência de execução nova em relação à 0.3.0, e os gráficos acrescentam no máximo 40 KB ao JavaScript minificado e comprimido com gzip (RF-23, RNF-03, RNF-07).

  > Como comprovar: em `dependencias.txt`, ver `versão: 0.3.0 -> 0.4.0` e `dependencies iguais: sim`; em `tamanho-dist.txt`, ver `acrescimo_bytes=` com um número até 40960 e `OK: os gráficos acrescentam no máximo 40 KB ao JS minificado com gzip`.

- [x] O CHANGELOG tem a entrada da 0.4.0 com os quatro grupos, os componentes e tipos novos, a paleta opcional num tema próprio, a escura marcada como provisória e um exemplo de CSS que troca as oito cores nos dois temas (RF-23, CT-21, RN-06).

  > Como comprovar: em `changelog.txt`, ver `itens conferidos: 19 de 19`, `variáveis --chart-N nos dois temas: 8 de 8`, `paleta provisória citada: sim` e a linha `OK: ...`.

- [x] O README traz a paleta nos dois temas, a regra de uso, a linha Gráficos na tabela de componentes, o exemplo de `ChartFrame` com `BarChart` e a troca das `--chart-*` com a checagem, e só importa nomes que o pacote tem (RF-23, CT-21, RN-01 a RN-05).

  > Como comprovar: em `readme-pacote.txt`, ver `importados ausentes no dist: 0`, `cores da paleta na seção: 16 de 16`, `regra de uso (Outros, ChartFrame, cores de estado): 3 de 3` e a linha `OK: ...`.

- [x] Os dez componentes de gráfico estão no Figma, na seção de gráficos, com as variações do código, sem valor solto, cada um com a linha "em dia" no mapa e a entrada no retrato (RF-25, CT-23).

  > Como comprovar: em `figma-conferencia.txt`, ver `componentes=10`, `variantes_total=17` e zero em `faltando`, `variantes_faltando`, `variantes_extras`, `sem_variavel`, `mapa_faltando` e `retrato_faltando`.

- [x] O documento de identidade da organização ganha a paleta de gráficos com as cores do pacote, a escura como provisória e as regras de uso e de paleta própria, e o commit e o push em `../org` só acontecem com o aval do usuário (RN-06, RN-07).

  > Como comprovar: em `org-paleta.txt`, ver `cores claras e escuras: 16 de 16` e a linha `OK: ...`; depois dela, ver o arquivo sem commit (sem aval) ou sem mudança pendente (com aval), conforme a resposta do usuário registrada no `tecnico.md`.
