### Concluída quando

- [x] A coluna do quadro mostra o título, que também a nomeia para leitor de tela, o ponto de tom, a contagem e os cartões recebidos (RF-09, CT-09).

  > Como comprovar: em `testes-board-column.txt`, ver aprovado `shows the title, the count and the cards`; no print `board-column-360.png`, ver a coluna `Em execução` com o ponto, a contagem `2` e os dois cartões.

- [x] Sem cartões, a coluna mostra "Nenhuma", com o texto trocável (RF-09, CT-09, FA-02).

  > Como comprovar: em `testes-board-column.txt`, ver aprovado `shows the empty text without cards`; no print `board-column-360.png`, ver "Nenhuma" nas colunas `Bloqueadas` e `Na fila`.

- [x] Sem contagem informada, a contagem não aparece; com zero, aparece o 0 (RF-09, CT-09).

  > Como comprovar: em `testes-board-column.txt`, ver aprovado `hides the count without count and shows zero`; no print `board-column-360.png`, ver o `0` em `Bloqueadas` e nenhuma contagem em `Na fila`.

- [x] Sem tom, o ponto é neutro; cada tom tem a própria cor, e o título continua sendo a pista principal (RF-09, CT-09, RN-04).

  > Como comprovar: em `testes-board-column.txt`, ver aprovados `uses the neutral dot without tone` e `maps each tone to its color`.

- [x] A coluna passa no axe, repassa as props nativas e o `ref` e usa só tokens nos estilos (RNF-01, RNF-02).

  > Como comprovar: em `testes-board-column.txt`, ver aprovados `has no axe violations`, `passes className, style, data attributes and ref to the section` e `keeps the stylesheet free of literal colors, pixels and durations`.

- [x] A pasta `src/board-column` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-21, RNF-05) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-10.md`.
