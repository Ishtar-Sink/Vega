# TASK-11: Heatmap

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-007
- **Status:** pending
- **Onda:** 4
- **Dependências:** TASK-05

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Heatmap
- **Tipo:** historia
- **Descrição:** Grade de células com escala derivada de `chart1`, no código e no Figma.
- **Critérios de aceite:**
  - [ ] Numa grade de sete dias por 24 horas, o mapa de calor desenha 168 células, e a intensidade de cada uma cresce com o valor, numa escala derivada da primeira cor da paleta (RF-13, CT-13).
  - [ ] Com todos os valores zero, todas as células ficam na cor de base da escala e a dica mostra zero (CB-05).
  - [ ] As setas andam pela grade, Home e End vão à primeira e à última coluna, há uma só parada de Tab, cada célula tem nome com a linha, a coluna e o valor, e o foco ou o mouse abre a dica (RF-17, RF-19).
  - [ ] O mapa de calor acompanha a largura do contêiner, não desenha nada com largura zero, aceita `formatValue`, repassa as props nativas e o `ref`, e passa no axe (RF-20, RF-21, CB-04, RNF-05).
  - [ ] Os rótulos usam os tokens de texto, nunca a cor da escala, e o movimento usa só os tokens de duração e para com movimento reduzido (RNF-06, RNF-08).
  - [ ] A pasta `src/heatmap` passa no TypeScript, no ESLint e no Prettier, não tem cor literal e nenhum arquivo de produção passa de 200 linhas (RNF-04, [project/code-style-01], [project/code-style-08]).
  - [ ] O Heatmap está no arquivo "Vega" do Figma como componente simples, com as células na cor da primeira variável de gráfico sobre a base suave, a descrição com o pacote e a pasta, a linha `em dia` no mapa e a entrada no retrato (RF-25).
- **Rótulos:** SPEC-007, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-05
