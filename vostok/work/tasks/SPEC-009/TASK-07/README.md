# TASK-07: Ícones de arquivo e de quadro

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

- **Título:** Ícones de arquivo e de quadro
- **Tipo:** tarefa
- **Descrição:** A Vega ganha `FileIcon` e `KanbanIcon`, no código e no Figma.
- **Critérios de aceite:**
  - [x] `FileIcon` e `KanbanIcon` seguem o padrão dos ícones de interface: decorativos, com traço na cor do texto, 20 px por padrão, e saem pelo índice dos ícones (RF-14, CT-14).
  - [x] Os ícones que já existiam continuam iguais (RN-02).
  - [x] A pasta `src/icons` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
