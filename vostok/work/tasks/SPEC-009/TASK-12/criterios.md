### Concluída quando

- [x] A faixa de contagem é um grupo com nome e mostra cada rótulo com a sua contagem, formatada em pt-br (RF-11, CT-11).

  > Como comprovar: em `testes-count-strip.txt`, ver aprovados `names the strip as a group`, `shows each label with its count, including zero` e `formats the count in pt-BR`; no print `count-strip-360.png`, ver as faixas nos dois temas.

- [x] Um item com contagem zero continua na faixa, com o `0` visível (CB-03).

  > Como comprovar: em `testes-count-strip.txt`, ver aprovado `shows each label with its count, including zero`; no print, ver `Bloqueadas 0` nas duas faixas.

- [x] O item com ação é um botão que a chama no clique, no Enter e no Espaço, com hover e anel de foco visível; o item sem ação fica como texto (RF-11, CT-11, [project/testing-03]).

  > Como comprovar: em `testes-count-strip.txt`, ver aprovados `calls onSelect when a clickable item is clicked`, `activates a clickable item with Enter and Space`, `renders an item without onSelect as text, not a button` e `shows hover and a visible focus ring on clickable items`; no print, ver o anel de foco no tema escuro.

- [x] A faixa passa no axe, repassa as props nativas e o `ref`, e o CSS não tem cor, pixel nem duração literal (RNF-01, RNF-02).

  > Como comprovar: em `testes-count-strip.txt`, ver aprovados `has no axe violations`, `passes className, style, data attributes and ref to the root` e `keeps the stylesheet free of literal colors, pixels and durations`.

- [x] A pasta `src/count-strip` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-21) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-12.md`.
