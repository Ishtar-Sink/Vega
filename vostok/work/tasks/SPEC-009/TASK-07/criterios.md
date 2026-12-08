### Concluída quando

- [x] `FileIcon` e `KanbanIcon` seguem o padrão dos ícones de interface: decorativos, com traço na cor do texto, 20 px por padrão, e saem pelo índice dos ícones (RF-14, CT-14).

  > Como comprovar: em `testes-icones-arquivo-quadro.txt`, ver aprovados `FileIcon é decorativo, com traço currentColor e ref`, `KanbanIcon é decorativo, com traço currentColor e ref`, `exporta os 38 ícones de interface` e `reexporta FileIcon e KanbanIcon pelo índice dos ícones`; no print `icones-arquivo-quadro-360.png`, ver os dois ícones legíveis nos dois temas.

- [x] Os ícones que já existiam continuam iguais (RN-02).

  > Como comprovar: em `testes-icones-arquivo-quadro.txt`, ver aprovadas as linhas dos 36 ícones anteriores e `não tem violações de axe`.

- [x] A pasta `src/icons` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-21) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-07.md`.
