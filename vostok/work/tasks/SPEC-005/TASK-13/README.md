# TASK-13: Testar o caminho de volta

Arquivo gerado pelo vostok a cada mudança de estado; não edite.

- **Spec:** SPEC-005
- **Status:** pending
- **Onda:** 7
- **Dependências:** TASK-02, TASK-09

## Arquivos

- [Execução](execucao.md): o que ler, mudar e os passos.
- [Verificação](verificacao.md): baseline, comandos e evidências.
- [Critérios](criterios.md): quando a tarefa está concluída.
- [Resumo executivo](executivo.md)
- [Detalhes técnicos](tecnico.md)
- [Registro](registro.md): etapas da execução e histórico de ajustes.

## Card

- **Título:** Testar o caminho de volta
- **Tipo:** tarefa
- **Descrição:** Duplica o frame de formulário, altera um botão e acrescenta um elemento solto (texto ou retângulo sem componente) na cópia, confere que a spec lista o elemento como candidato a componente novo, gera a spec em rascunho pelo link e apaga a cópia e a spec depois do teste.
- **Critérios de aceite:**
  - [ ] O link de um frame alterado no Figma gera uma spec em rascunho que cita o link, os componentes da Vega usados e a cor nova do botão como diferença do código (RF-18, CT-16).
  - [ ] O elemento desenhado sem componente aparece na spec em rascunho como candidato a componente novo (CB-03).
  - [ ] O teste não deixa rastro: o frame original de formulário continua igual, a cópia foi apagada do Figma e a spec em rascunho do teste não existe mais (CT-16).
  - [ ] O código da biblioteca não mudou durante o teste (RF-18).
- **Rótulos:** SPEC-005, mecanica
- **Estimativa:** mecanica
- **Bloqueada por:** TASK-02, TASK-09
