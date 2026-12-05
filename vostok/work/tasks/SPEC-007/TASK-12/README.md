# TASK-12: ChartFrame

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-007
- **Status:** pending
- **Onda:** 5
- **Dependências:** TASK-07, TASK-09

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** ChartFrame
- **Tipo:** historia
- **Descrição:** Título, legenda, alternância para tabela, estado vazio e o contexto que os gráficos leem, com a rosca dentro do quadro (parte do CT-15 com o total do centro), no código e no Figma.
- **Critérios de aceite:**
  - [ ] Num gráfico de barras de três séries dentro do quadro, desligar a primeira série na legenda e reordenar os valores mantém as outras duas na segunda e na terceira cor da paleta (CT-07, RF-16, RN-01).
  - [ ] Cada série da legenda liga e desliga com o clique e com Enter ou Espaço, o estado é anunciado como botão pressionado e, com a rosca no quadro, a fatia desligada sai e o total do centro soma só as fatias visíveis (CT-15, RF-16).
  - [ ] O botão do quadro troca o gráfico pela tabela com as colunas declaradas e os mesmos dados, e o texto dele alterna entre "Ver tabela" e "Ver gráfico"; um gráfico de duas séries fora do quadro não tem legenda e avisa no console em desenvolvimento (CT-17, RF-18, RN-03).
  - [ ] Com todas as séries desligadas ou sem dados, o quadro mostra o aviso "Sem dados para mostrar" no lugar do gráfico, e a legenda continua visível para religar as séries (CB-01, FA-04).
  - [ ] Com uma só série, o quadro não mostra caixa de legenda e o título nomeia o gráfico (CB-03).
  - [ ] O estado das séries desligadas funciona controlado pelo produto ou guardado no próprio quadro, e os textos podem ser trocados (RF-16, RF-21).
  - [ ] O quadro passa no axe nas duas vistas, repassa as props nativas, usa só tokens de movimento com o bloco de movimento reduzido e pinta texto só com os tokens de texto, sem cor literal (RNF-04, RNF-05, RNF-06, RNF-08).
  - [ ] Nos temas claro e escuro, a 360 px, o quadro mostra gráfico, tabela e vazio sem texto cortado nem rolagem horizontal da página (RF-18, CB-01).
  - [ ] O ChartFrame existe no Figma como componente simples na seção de gráficos, com a legenda, o botão e o gráfico de barras como instâncias, sem valor solto, com a linha "em dia" no mapa e a entrada no retrato (RF-25).
  - [ ] A pasta `src/chart-frame` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-007, julgamento
- **Estimativa:** julgamento
- **Bloqueada por:** TASK-07, TASK-09
