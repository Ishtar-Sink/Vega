### Concluída quando

- [x] A barra lateral aceita um conteúdo livre, desenhado logo depois dos itens da navegação e antes do rodapé, fora da lista de navegação (RF-26, CT-26).

  > Como comprovar: em `testes-sidebar.txt`, ver aprovado `draws children after the items and before the footer`; no print `sidebar-slot.png`, ver o grupo "EM ANDAMENTO" entre "Tarefas" e "Configurações", nos dois temas.

- [x] Sem o conteúdo livre, a barra lateral continua com o mesmo desenho e a mesma estrutura de antes (RN-02).

  > Como comprovar: em `testes-sidebar.txt`, ver aprovados `keeps the layout without children` e os testes que já existiam da `Sidebar` e do `AppShell`.

- [x] A barra com o conteúdo livre passa no axe, e o estilo novo usa só tokens (RNF-01, RNF-02).

  > Como comprovar: em `testes-sidebar.txt`, ver aprovados `has no axe violations with children` e `styles the slot only with tokens`.

- [x] Os arquivos da barra lateral passam no TypeScript, no ESLint e no Prettier, e nenhum passa de 200 linhas ([project/code-style-01], [project/code-style-08]).

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`. A parte do Figma (RF-15, RF-21, CT-15 e a do RF-26 e do CT-26) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-05.md`.
