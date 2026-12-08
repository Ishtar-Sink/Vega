### Concluída quando

- [x] A navegação mostra o anterior e o próximo como links com direção e rótulo, numa área de navegação com nome, o anterior antes do próximo (RF-12, CT-12).

  > Como comprovar: em `testes-pager-nav.txt`, ver aprovados `shows only the next link when there is no previous` e `puts previous before next`; no print `pager-nav-360.png`, ver os dois lados nos dois temas.

- [x] No primeiro ou no último item, só o lado que existe aparece, e o próximo continua à direita sem o anterior (RF-12, FA-03, CT-12).

  > Como comprovar: em `testes-pager-nav.txt`, ver aprovados `shows only the next link when there is no previous` e `shows only the previous link when there is no next`; no print, ver "Só o próximo" encostado à direita.

- [x] Sem anterior nem próximo, nada é desenhado (CB-05).

  > Como comprovar: em `testes-pager-nav.txt`, ver aprovado `renders nothing without previous and next`; no print, ver nada abaixo de "Sem nenhum".

- [x] Os textos visíveis e o nome da navegação vêm em pt-br e podem ser trocados por props (RN-03).

  > Como comprovar: em `testes-pager-nav.txt`, ver aprovado `uses the labels passed in place of the default texts`.

- [x] Os links são percorridos pelo Tab, têm alvo de 44 px, hover e anel de foco visível, e os chevrons ficam ocultos do leitor de tela ([project/accessibility-02], [project/accessibility-03], [project/testing-03]).

  > Como comprovar: em `testes-pager-nav.txt`, ver aprovados `moves between the links with Tab`, `keeps a 44px target with hover and a visible focus ring` e `hides the chevrons from assistive technology`; no print, ver o anel de foco no tema escuro.

- [x] A navegação passa no axe, repassa as props nativas e o `ref`, e o CSS não tem cor, pixel nem duração literal (RNF-01, RNF-02).

  > Como comprovar: em `testes-pager-nav.txt`, ver aprovados `has no axe violations`, `passes className, style, data attributes and ref to the nav` e `keeps the stylesheet free of literal colors, pixels and durations`.

- [x] A pasta `src/pager-nav` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-21) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-13.md`.
