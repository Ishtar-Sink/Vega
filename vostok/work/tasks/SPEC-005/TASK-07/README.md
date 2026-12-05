# TASK-07: Montar o lote 1: ações e campos

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-005
- **Status:** pending
- **Onda:** 4
- **Dependências:** TASK-02, TASK-03, TASK-04, TASK-05, TASK-06

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Montar o lote 1: ações e campos
- **Tipo:** tarefa
- **Descrição:** Monta Button, IconButton, MenuButton, TextField, SelectField, TextAreaField, Checkbox, Switch, RadioGroup e SegmentedField com o produto completo dos eixos, o eixo `state` e a descrição, e grava as linhas no mapa.
- **Critérios de aceite:**
  - [ ] Os 10 componentes de ações e campos existem no Figma com o mesmo nome exportado pelo código (RF-06, CT-05).
  - [ ] Cada componente tem uma variante para cada combinação dos valores das props de variação e dos estados, com o nome `prop=valor`, e o Button tem as 50 (RF-10, CT-06).
  - [ ] Todos têm os estados padrão, passar o mouse, foco e desabilitado; o Button tem também carregando, e os campos com mensagem de erro têm o estado de erro (RF-11, CT-07).
  - [ ] Componentes sem prop de variação (MenuButton, Checkbox e Switch) não ganham eixo inventado: só o eixo de estado (CB-02).
  - [ ] A descrição de cada componente cita o pacote, o nome exportado e a pasta em `src/`, e o mapa tem a linha de cada um no lote 1 (RF-13).
  - [ ] O código não mudou.
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-02, TASK-03, TASK-04, TASK-05, TASK-06
