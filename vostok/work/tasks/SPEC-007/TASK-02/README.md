# TASK-02: Checagem da paleta

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-007
- **Status:** pending
- **Onda:** 2
- **Dependências:** TASK-01

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Checagem da paleta
- **Tipo:** historia
- **Descrição:** Função `checkChartPalette` com faixa de luminosidade, croma e separação em OKLab com simulação de daltonismo.
- **Critérios de aceite:**
  - [ ] A separação entre cores vizinhas bate com a referência, com diferença de até 0,1: no claro, o par 4–5 dá 20,5 na visão normal, 19,8 em protan e 17,0 em deutan; no escuro, o par 5–6 dá 38,2, 22,5 e 10,1 (RF-05, CT-05).
  - [ ] As paletas padrão clara e escura passam em todas as checagens, e um tema sem paleta de gráficos é conferido com a paleta do Ishtar Sink, também sem nada a apontar (RF-05, RNF-01, RNF-02, CT-05).
  - [ ] Duas vizinhas quase iguais são apontadas nas três visões, com o mínimo 15 na normal e 8 em protan e deutan, e a 8ª cor nunca é comparada com a 1ª (RF-05, CT-05).
  - [ ] Uma cor com luminosidade 0,95 é apontada como fora da faixa do claro (0,43 a 0,78), e uma cor cinza é apontada como abaixo do croma 0,10 (RF-05, CT-05).
  - [ ] `checkChartPalette`, `CHART_TOKENS` e os tipos da violação são exportados pelo módulo de tema, e as funções auxiliares de cor não são (RF-05).
  - [ ] A pasta `src/theme` passa no TypeScript, no ESLint e no Prettier, os testes do tema e do índice público continuam passando e o arquivo novo tem até 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-007, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-01
