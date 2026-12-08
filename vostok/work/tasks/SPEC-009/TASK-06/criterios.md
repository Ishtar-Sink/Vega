### Concluída quando

- [x] O tema tem `fonts.mono` e `--font-mono` com a mesma pilha mono do sistema, e o CSS segue espelhando o TypeScript (RF-13, CT-13).

  > Como comprovar: em `testes-fonte-mono.txt`, ver aprovados `fonts.mono and --font-mono use the system mono stack` e `tokens.css mirrors the shared scales of tokens.ts`; no print `fonte-mono-360.png`, ver as duas linhas mono com o mesmo comprimento nos dois temas.

- [x] A pasta `src/theme` passa no TypeScript, no ESLint e no Prettier, e os arquivos de tokens não passam de 200 linhas ([project/code-style-01], [project/theme-03]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-13, CT-13) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-06.md`.
