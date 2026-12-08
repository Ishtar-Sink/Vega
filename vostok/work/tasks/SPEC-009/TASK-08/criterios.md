### Concluída quando

- [x] A tabela mostra a legenda para leitor de tela, um cabeçalho por coluna e uma linha por item, na ordem recebida, com alinhamento e largura por coluna, a linha mantém o elemento quando a ordem muda e, quando a tabela não cabe, ela rola para o lado dentro de um envoltório com foco e nome, sem quebrar palavras no meio (RF-06, CT-06).

  > Como comprovar: em `testes-data-table.txt`, ver aprovados `renders the caption, the headers and the rows in order`, `applies the column alignment and width` e `keeps each row element when the rows are reordered`, `breaks the cells only between words and scrolls sideways` e `wraps the table in a focusable, named scroll region`; no print `data-table-360.png`, ver nenhuma palavra cortada no meio.

- [x] Com o endereço por linha, a linha inteira vira link pela primeira coluna, alcançável pelo Tab (RF-07, CT-07).

  > Como comprovar: em `testes-data-table.txt`, ver aprovado `turns the row into a link on the first column`; no print `data-table-360.png`, ver no tema escuro o contorno de foco em volta da linha `SPEC-001` inteira.

- [x] Um botão em outra célula da linha-link é clicado e acionado pelo teclado sem navegar (RF-07, CB-01).

  > Como comprovar: em `testes-data-table.txt`, ver aprovados `keeps buttons of the other cells out of the link` e `stacks the interactive cells above the row link`.

- [x] Sem linhas, a tabela mantém o cabeçalho e mostra o conteúdo de vazio, com o padrão "Nenhum item." (RF-07, CT-07).

  > Como comprovar: em `testes-data-table.txt`, ver aprovado `shows the empty content in place of the body`; no print `data-table-360.png`, ver a célula `Nenhuma spec.`.

- [x] A tabela passa no axe, repassa as props nativas e o `ref`, usa só tokens nos estilos e o hover da linha anima só com os tokens de movimento e para com movimento reduzido (RNF-01, RNF-02, RNF-04).

  > Como comprovar: em `testes-data-table.txt`, ver aprovados `has no axe violations`, `passes className, style, data attributes and ref to the table`, `keeps the stylesheet free of literal colors, pixels and durations` e `animates the row hover only with motion tokens and stops with reduced motion`.

- [x] A pasta `src/data-table` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-21, RNF-05) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-08.md`.
