### Concluída quando

- [x] O cartão do quadro mostra o identificador, a linha auxiliar, o título e os fatos, e com endereço o cartão inteiro vira um único link (RF-10, CT-10).

  > Como comprovar: em `testes-board-card.txt`, ver aprovados `renders a link with the eyebrow, the title and the facts` e `makes the whole card a single link`; no print `board-card-360.png`, ver o cartão completo nos dois temas.

- [x] Sem endereço, o cartão aparece sem link; sem identificador, linha auxiliar ou fatos, essas partes somem sem deixar espaço vazio (RF-10).

  > Como comprovar: em `testes-board-card.txt`, ver aprovados `renders without a link when href is absent` e `omits the top line and the facts when they are not given`; no print, ver o terceiro cartão só com o título.

- [x] O link do cartão é alcançado pelo Tab, tem anel de foco visível, a borda muda no hover com transição só pelos tokens de movimento, e a transição para com movimento reduzido (RNF-04, [project/accessibility-02]).

  > Como comprovar: em `testes-board-card.txt`, ver aprovados `reaches the link with Tab`, `highlights the border on hover and shows a visible focus ring` e `animates only with motion tokens and stops with reduced motion`; no print, ver o anel de foco no tema escuro.

- [x] O cartão passa no axe, repassa as props nativas e o `ref`, e o CSS não tem cor, pixel nem duração literal (RNF-01, RNF-02).

  > Como comprovar: em `testes-board-card.txt`, ver aprovados `has no axe violations`, `passes className, style, data attributes and ref to the root` e `keeps the stylesheet free of literal colors, pixels and durations`.

- [x] A pasta `src/board-card` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-21) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-11.md`.
