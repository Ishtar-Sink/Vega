# TASK-12: Faixa de contagem

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-009
- **Status:** done
- **Onda:** 1
- **Dependências:** -

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Faixa de contagem
- **Tipo:** historia
- **Descrição:** O componente `CountStrip`, com itens clicáveis e contagem zero visível, no código e no Figma.
- **Critérios de aceite:**
  - [x] A faixa de contagem é um grupo com nome e mostra cada rótulo com a sua contagem, formatada em pt-br (RF-11, CT-11).
  - [x] Um item com contagem zero continua na faixa, com o `0` visível (CB-03).
  - [x] O item com ação é um botão que a chama no clique, no Enter e no Espaço, com hover e anel de foco visível; o item sem ação fica como texto (RF-11, CT-11, [project/testing-03]).
  - [x] A faixa passa no axe, repassa as props nativas e o `ref`, e o CSS não tem cor, pixel nem duração literal (RNF-01, RNF-02).
  - [x] A pasta `src/count-strip` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
