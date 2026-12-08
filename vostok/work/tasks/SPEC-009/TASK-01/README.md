# TASK-01: Botão de perigo e com ícone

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

- **Título:** Botão de perigo e com ícone
- **Tipo:** historia
- **Descrição:** O `Button` ganha a variante `danger` e a prop `icon`, no código e no Figma.
- **Critérios de aceite:**
  - [x] O botão de perigo tem texto e borda no tom de perigo, usa só tokens e passa no axe (RF-01, CT-01).
  - [x] Carregando, o botão de perigo mantém o tom de perigo e o nome acessível (CB-04).
  - [x] O ícone aparece antes do rótulo, escondido do leitor de tela, e o indicador de carregamento ocupa o lugar dele (RF-02, CT-02).
  - [x] Sem `icon` e sem `danger`, o botão continua igual ao de antes (RN-02).
  - [x] A pasta `src/button` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]). A parte do Figma (RF-01, RF-02, RF-21) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-01.md`.
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
