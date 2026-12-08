# TASK-09: Lista de rótulo e valor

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

- **Título:** Lista de rótulo e valor
- **Tipo:** historia
- **Descrição:** O componente `DescriptionList`, no código e no Figma.
- **Critérios de aceite:**
  - [x] A lista desenha um rótulo e um valor por item, na ordem, numa lista de descrição, com cada par agrupado na mesma linha (RF-08, CT-08).
  - [x] O valor aceita texto ou um elemento, como um link (RF-08).
  - [x] A lista passa no axe, repassa as props nativas e o `ref` e usa só tokens nos estilos (RNF-01, RNF-02).
  - [x] A pasta `src/description-list` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
