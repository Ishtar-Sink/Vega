# TASK-04: Abas em pílula e abas do Figma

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

- **Título:** Abas em pílula e abas do Figma
- **Tipo:** historia
- **Descrição:** O `Tabs` ganha `variant="pill"` e `count`, e o Tabs do Figma passa a ter 6 abas ligadas por propriedades e a variante em pílula.
- **Critérios de aceite:**
  - [x] As abas aceitam o desenho em pílula e uma contagem opcional por aba, mostrada ao lado do rótulo, inclusive quando é zero (RF-25, CT-25).
  - [x] Nas abas em pílula, as setas, Home e End movem o foco e o Enter ativa a aba, como nas abas sublinhadas (RF-25, CT-25).
  - [x] Sem a variante, as abas continuam sublinhadas, com o mesmo desenho e o mesmo teclado de antes (RN-02).
  - [x] As abas em pílula passam no axe, usam só tokens e animam só com os tokens de movimento, parando com movimento reduzido (RNF-01, RNF-02, RNF-04).
  - [x] Os arquivos das abas passam no TypeScript, no ESLint e no Prettier, e nenhum passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
