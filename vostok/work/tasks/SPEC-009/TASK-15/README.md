# TASK-15: Cartão e seleção múltipla no Figma

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-009
- **Status:** cancelled
- **Onda:** 3
- **Dependências:** TASK-05, TASK-14

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Cartão e seleção múltipla no Figma
- **Tipo:** tarefa
- **Descrição:** O Card do Figma ganha o slot de conteúdo e o Autocomplete ganha a variante de seleção múltipla, reutilizando o espaço reservado da TASK-05 no slot do Card.
- **Critérios de aceite:**
  - [ ] O Card do Figma tem um slot de conteúdo livre, com o espaço reservado único como padrão, e um conteúdo com ID, título, selo e barra de progresso fica dentro do cartão, no lugar do texto (RF-19, CT-19).
  - [ ] Com o slot desligado, os cartões que já existem nas telas continuam iguais, com o texto e os tons de antes (RF-19).
  - [ ] O Autocomplete do Figma tem a variante de seleção múltipla em todos os estados, com os valores escolhidos em pílulas abaixo do campo (RF-20, CT-20).
  - [ ] Os dois componentes ficam sem valor solto, e o retrato registra as assinaturas novas e o mapa cita o Card na lista dos componentes com slot (RF-21, RNF-05).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** TASK-05, TASK-14
