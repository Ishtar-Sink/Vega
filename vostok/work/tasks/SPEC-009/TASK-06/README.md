# TASK-06: Fonte mono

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

- **Título:** Fonte mono
- **Tipo:** tarefa
- **Descrição:** O tema ganha `fonts.mono` e `--font-mono`, e o Figma ganha o estilo de texto `mono/sm`.
- **Critérios de aceite:**
  - [x] O tema tem `fonts.mono` e `--font-mono` com a mesma pilha mono do sistema, e o CSS segue espelhando o TypeScript (RF-13, CT-13).
  - [x] A pasta `src/theme` passa no TypeScript, no ESLint e no Prettier, e os arquivos de tokens não passam de 200 linhas ([project/code-style-01], [project/theme-03]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
