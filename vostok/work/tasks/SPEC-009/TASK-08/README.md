# TASK-08: Tabela de dados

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

- **Título:** Tabela de dados
- **Tipo:** historia
- **Descrição:** O componente `DataTable`, com linha-link acessível e conteúdo de vazio, no código e no Figma.
- **Critérios de aceite:**
  - [x] A tabela mostra a legenda para leitor de tela, um cabeçalho por coluna e uma linha por item, na ordem recebida, com alinhamento e largura por coluna, a linha mantém o elemento quando a ordem muda e, quando a tabela não cabe, ela rola para o lado dentro de um envoltório com foco e nome, sem quebrar palavras no meio (RF-06, CT-06).
  - [x] Com o endereço por linha, a linha inteira vira link pela primeira coluna, alcançável pelo Tab (RF-07, CT-07).
  - [x] Um botão em outra célula da linha-link é clicado e acionado pelo teclado sem navegar (RF-07, CB-01).
  - [x] Sem linhas, a tabela mantém o cabeçalho e mostra o conteúdo de vazio, com o padrão "Nenhum item." (RF-07, CT-07).
  - [x] A tabela passa no axe, repassa as props nativas e o `ref`, usa só tokens nos estilos e o hover da linha anima só com os tokens de movimento e para com movimento reduzido (RNF-01, RNF-02, RNF-04).
  - [x] A pasta `src/data-table` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).
- **Rótulos:** SPEC-009, padrao
- **Estimativa:** padrao
- **Bloqueada por:** -
