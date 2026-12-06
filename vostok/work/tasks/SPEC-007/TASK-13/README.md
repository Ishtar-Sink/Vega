# TASK-13: Exportações, documentação e versão 0.4.0

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-007
- **Status:** done
- **Onda:** 6
- **Dependências:** TASK-02, TASK-06, TASK-08, TASK-10, TASK-11, TASK-12

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Exportações, documentação e versão 0.4.0
- **Tipo:** tarefa
- **Descrição:** Exportações públicas, README, CHANGELOG, versão 0.4.0, dependências e tamanho do `dist` contra a 0.3.0, conferência final dos gráficos no Figma e mudança preparada para o documento de identidade da organização, parando antes do commit e do push.
- **Critérios de aceite:**
  - [x] O pacote exporta os dez componentes de gráfico, os tipos das props, `ChartSeries`, `ChartLabels`, `checkChartPalette`, `ChartPaletteViolation`, `CHART_TOKENS` e `ChartToken`, e nenhuma função, constante ou hook interno do núcleo dos gráficos (RF-24, CT-22).
  - [x] O índice continua com até 200 linhas e passa no TypeScript, no ESLint e no Prettier, e a suíte inteira e o lint do projeto passam ([project/code-style-01], [project/code-style-08]).
  - [x] A versão é a 0.4.0, sem nenhuma dependência de execução nova em relação à 0.3.0, e os gráficos acrescentam no máximo 40 KB ao JavaScript minificado e comprimido com gzip (RF-23, RNF-03, RNF-07).
  - [x] O CHANGELOG tem a entrada da 0.4.0 com os quatro grupos, os componentes e tipos novos, a paleta opcional num tema próprio, a escura marcada como provisória e um exemplo de CSS que troca as oito cores nos dois temas (RF-23, CT-21, RN-06).
  - [x] O README traz a paleta nos dois temas, a regra de uso, a linha Gráficos na tabela de componentes, o exemplo de `ChartFrame` com `BarChart` e a troca das `--chart-*` com a checagem, e só importa nomes que o pacote tem (RF-23, CT-21, RN-01 a RN-05).
  - [x] Os dez componentes de gráfico estão no Figma, na seção de gráficos, com as variações do código, sem valor solto, cada um com a linha "em dia" no mapa e a entrada no retrato (RF-25, CT-23).
  - [x] O documento de identidade da organização ganha a paleta de gráficos com as cores do pacote, a escura como provisória e as regras de uso e de paleta própria, e o commit e o push em `../org` só acontecem com o aval do usuário (RN-06, RN-07).
- **Rótulos:** SPEC-007, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-02, TASK-06, TASK-08, TASK-10, TASK-11, TASK-12
