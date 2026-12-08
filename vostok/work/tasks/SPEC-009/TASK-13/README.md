# TASK-13: Navegação anterior e próxima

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

- **Título:** Navegação anterior e próxima
- **Tipo:** historia
- **Descrição:** O componente `PagerNav`, que mostra só os lados que existem, no código e no Figma.
- **Critérios de aceite:**
  - [x] A navegação mostra o anterior e o próximo como links com direção e rótulo, numa área de navegação com nome, o anterior antes do próximo (RF-12, CT-12).
  - [x] No primeiro ou no último item, só o lado que existe aparece, e o próximo continua à direita sem o anterior (RF-12, FA-03, CT-12).
  - [x] Sem anterior nem próximo, nada é desenhado (CB-05).
  - [x] Os textos visíveis e o nome da navegação vêm em pt-br e podem ser trocados por props (RN-03).
  - [x] Os links são percorridos pelo Tab, têm alvo de 44 px, hover e anel de foco visível, e os chevrons ficam ocultos do leitor de tela ([project/accessibility-02], [project/accessibility-03], [project/testing-03]).
  - [x] A navegação passa no axe, repassa as props nativas e o `ref`, e o CSS não tem cor, pixel nem duração literal (RNF-01, RNF-02).
  - [x] A pasta `src/pager-nav` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
