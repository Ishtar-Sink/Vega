### Concluída quando

- [x] A barra aceita o tom de sucesso, que pinta o preenchimento com o token de sucesso (RF-03, CT-03).

  > Como comprovar: em `testes-progresso.txt`, ver aprovado `paints the fill with the success token`; no print `progresso-tom-compacto-360.png`, ver as barras `5 de 5` e `5/5` em verde nos dois temas.

- [x] No formato compacto, a barra fica fina e o texto do valor fica na mesma linha (RF-04, CT-04).

  > Como comprovar: em `testes-progresso.txt`, ver aprovado `draws a thin bar with the value text on the same line when compact`; no print, ver `3/5` ao lado da barra fina.

- [x] A barra compacta com máximo zero aparece vazia, com o texto, sem erro (CB-02).

  > Como comprovar: em `testes-progresso.txt`, ver aprovado `shows an empty compact bar without dividing by zero`; no print, ver a barra `0/0` vazia.

- [x] Sem tom nem formato, a barra continua igual à de antes, passa no axe e usa só tokens (RN-02, RNF-01, RNF-02).

  > Como comprovar: em `testes-progresso.txt`, ver aprovados `keeps the primary tone and the default size by default`, `has no axe violations as a compact success bar`, `uses no literal color, size or duration in the styles` e os testes antigos do `ProgressBar`.

- [x] A pasta `src/progress-bar` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-21) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-02.md`.
