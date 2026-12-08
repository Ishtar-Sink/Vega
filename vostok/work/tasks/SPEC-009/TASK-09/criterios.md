### Concluída quando

- [x] A lista desenha um rótulo e um valor por item, na ordem, numa lista de descrição, com cada par agrupado na mesma linha (RF-08, CT-08).

  > Como comprovar: em `testes-description-list.txt`, ver aprovados `renders one term and one description per item` e `groups each term with its value`; no print `description-list-360.png`, ver os cinco pares lado a lado.

- [x] O valor aceita texto ou um elemento, como um link (RF-08).

  > Como comprovar: em `testes-description-list.txt`, ver aprovado `accepts rich content as the value`; no print `description-list-360.png`, ver o link `Especificação refinada`.

- [x] A lista passa no axe, repassa as props nativas e o `ref` e usa só tokens nos estilos (RNF-01, RNF-02).

  > Como comprovar: em `testes-description-list.txt`, ver aprovados `has no axe violations`, `passes className, style, data attributes and ref to the list` e `keeps the stylesheet free of literal colors, pixels and durations`.

- [x] A pasta `src/description-list` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-21, RNF-05) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-09.md`.
