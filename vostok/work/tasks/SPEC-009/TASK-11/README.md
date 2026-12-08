# TASK-11: Cartão do quadro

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

- **Título:** Cartão do quadro
- **Tipo:** historia
- **Descrição:** O componente `BoardCard`, que vira link com `href`, no código e no Figma.
- **Critérios de aceite:**
  - [x] O cartão do quadro mostra o identificador, a linha auxiliar, o título e os fatos, e com endereço o cartão inteiro vira um único link (RF-10, CT-10).
  - [x] Sem endereço, o cartão aparece sem link; sem identificador, linha auxiliar ou fatos, essas partes somem sem deixar espaço vazio (RF-10).
  - [x] O link do cartão é alcançado pelo Tab, tem anel de foco visível, a borda muda no hover com transição só pelos tokens de movimento, e a transição para com movimento reduzido (RNF-04, [project/accessibility-02]).
  - [x] O cartão passa no axe, repassa as props nativas e o `ref`, e o CSS não tem cor, pixel nem duração literal (RNF-01, RNF-02).
  - [x] A pasta `src/board-card` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
