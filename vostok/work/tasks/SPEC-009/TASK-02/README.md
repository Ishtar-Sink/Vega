# TASK-02: Barra de progresso compacta e com tom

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

- **Título:** Barra de progresso compacta e com tom
- **Tipo:** historia
- **Descrição:** O `ProgressBar` ganha `tone` e `size="compact"`, no código e no Figma.
- **Critérios de aceite:**
  - [x] A barra aceita o tom de sucesso, que pinta o preenchimento com o token de sucesso (RF-03, CT-03).
  - [x] No formato compacto, a barra fica fina e o texto do valor fica na mesma linha (RF-04, CT-04).
  - [x] A barra compacta com máximo zero aparece vazia, com o texto, sem erro (CB-02).
  - [x] Sem tom nem formato, a barra continua igual à de antes, passa no axe e usa só tokens (RN-02, RNF-01, RNF-02).
  - [x] A pasta `src/progress-bar` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
