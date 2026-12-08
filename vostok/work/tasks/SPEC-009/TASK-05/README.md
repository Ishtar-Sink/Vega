# TASK-05: Slot do menu lateral e Sidebar do Figma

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

- **Título:** Slot do menu lateral e Sidebar do Figma
- **Tipo:** historia
- **Descrição:** A `Sidebar` ganha o slot `children`, e a Sidebar do Figma passa a ter 8 itens, rodapé com 3 itens e o mesmo slot, com o componente de espaço reservado único dos slots do Figma.
- **Critérios de aceite:**
  - [x] A barra lateral aceita um conteúdo livre, desenhado logo depois dos itens da navegação e antes do rodapé, fora da lista de navegação (RF-26, CT-26).
  - [x] Sem o conteúdo livre, a barra lateral continua com o mesmo desenho e a mesma estrutura de antes (RN-02).
  - [x] A barra com o conteúdo livre passa no axe, e o estilo novo usa só tokens (RNF-01, RNF-02).
  - [x] Os arquivos da barra lateral passam no TypeScript, no ESLint e no Prettier, e nenhum passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
