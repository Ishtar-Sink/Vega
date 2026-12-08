### Concluída quando

- [x] As abas aceitam o desenho em pílula e uma contagem opcional por aba, mostrada ao lado do rótulo, inclusive quando é zero (RF-25, CT-25).

  > Como comprovar: em `testes-tabs.txt`, ver aprovado `renders pill tabs with the count next to the label`; no print `tabs-pill.png`, ver as pílulas `Todas 12`, `Abertas 3` e `Fechadas 0` nos dois temas.

- [x] Nas abas em pílula, as setas, Home e End movem o foco e o Enter ativa a aba, como nas abas sublinhadas (RF-25, CT-25).

  > Como comprovar: em `testes-tabs.txt`, ver aprovado `moves focus with arrow keys in the pill variant`.

- [x] Sem a variante, as abas continuam sublinhadas, com o mesmo desenho e o mesmo teclado de antes (RN-02).

  > Como comprovar: em `testes-tabs.txt`, ver aprovados `keeps the underline layout by default` e os testes que já existiam do `Tabs`; no print `tabs-pill.png`, ver as abas sublinhadas na primeira linha.

- [x] As abas em pílula passam no axe, usam só tokens e animam só com os tokens de movimento, parando com movimento reduzido (RNF-01, RNF-02, RNF-04).

  > Como comprovar: em `testes-tabs.txt`, ver aprovados `has no axe violations in the pill variant with counts`, `styles with tokens only` e `animates the pill tabs only with motion tokens and stops with reduced motion`.

- [x] Os arquivos das abas passam no TypeScript, no ESLint e no Prettier, e nenhum passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-18, RF-21, RF-25, CT-18) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-04.md`.
