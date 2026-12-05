# TASK-08: Montar o lote 1: estrutura e avisos

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-005
- **Status:** pending
- **Onda:** 5
- **Dependências:** TASK-07

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Montar o lote 1: estrutura e avisos
- **Tipo:** tarefa
- **Descrição:** Monta Card, PageHeader, Toolbar, Tabs, Badge, Callout, Toast, Dialog e ConfirmDialog, confere o lote 1 sem valor solto e grava as linhas no mapa.
- **Critérios de aceite:**
  - [ ] Os 9 componentes de estrutura e avisos existem no Figma com o nome exportado pelo código, e o lote 1 inteiro tem os 19 componentes (RF-06, CT-05).
  - [ ] Cada componente com tom ou tamanho tem uma variante para cada valor do código, e PageHeader e Toolbar, sem prop de variação, são componentes simples (RF-10).
  - [ ] As abas têm os estados padrão, passar o mouse, foco e desabilitado (RF-11, CT-07).
  - [ ] Nenhum componente do lote 1 tem cor, raio, espaço ou texto sem variável ou estilo ligado (RF-12, CT-08).
  - [ ] A descrição de cada componente cita o pacote, o nome exportado e a pasta em `src/`, e o mapa tem a linha de cada um no lote 1 (RF-13, CT-09).
  - [ ] O código não mudou.
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-07
