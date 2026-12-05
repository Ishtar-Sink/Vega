# TASK-03: Criar as variáveis de cor

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-005
- **Status:** done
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

- **Título:** Criar as variáveis de cor
- **Tipo:** tarefa
- **Descrição:** Cria a coleção "Vega" com as variáveis `color/*`, `gradient/*` e `item-palette/*` do tema claro e, se o plano aceitou, o modo "dark".
- **Critérios de aceite:**
  - [x] O arquivo tem a coleção "Vega" com uma variável de cor para cada cor do tema claro, com o mesmo valor do código e o nome em `kebab-case` (RF-02, CT-02).
  - [x] Cada parada dos gradientes e da paleta de itens tem a própria variável de cor, com o mesmo valor do código (RF-20, CT-19).
  - [x] As sombras não viraram variáveis: elas ficam para os estilos de efeito (CB-01).
  - [x] O modo escuro existe só se o plano aceitou o segundo modo, e então tem os valores do tema escuro do código, com gradientes e paleta repetindo o claro (RF-21, CT-20).
  - [x] Nenhum arquivo do código mudou (RF-02).
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-01
