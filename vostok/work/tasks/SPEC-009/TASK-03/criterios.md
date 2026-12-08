### Concluída quando

- [x] O cartão em destaque tem fundo e borda no tom primário, só com tokens, e passa no axe (RF-05, CT-05).

  > Como comprovar: em `testes-cartao-destaque.txt`, ver aprovados `highlights the card with the primary tone`, `has no axe violations when highlighted` e `uses no literal color, size or duration in the styles`; no print `cartao-destaque-360.png`, ver o primeiro cartão de cada tema com fundo lilás e borda roxa.

- [x] Sem destaque, o cartão continua igual ao de antes e o texto segue só com os tokens de texto (RN-02).

  > Como comprovar: em `testes-cartao-destaque.txt`, ver aprovados `keeps the default design without highlight`, `colors text only with text tokens` e os testes antigos do `StatCard`.

- [x] A pasta `src/stat-card` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-05, RF-21, CT-05) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-03.md`.
