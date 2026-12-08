# TASK-03: Cartão de número em destaque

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

- **Título:** Cartão de número em destaque
- **Tipo:** historia
- **Descrição:** O `StatCard` ganha `highlight`, no código e no Figma.
- **Critérios de aceite:**
  - [x] O cartão em destaque tem fundo e borda no tom primário, só com tokens, e passa no axe (RF-05, CT-05).
  - [x] Sem destaque, o cartão continua igual ao de antes e o texto segue só com os tokens de texto (RN-02).
  - [x] A pasta `src/stat-card` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
