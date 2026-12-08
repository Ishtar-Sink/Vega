### Concluída quando

- [x] O botão de perigo tem texto e borda no tom de perigo, usa só tokens e passa no axe (RF-01, CT-01).

  > Como comprovar: em `testes-botao.txt`, ver aprovados `applies the danger variant with danger tokens`, `has no axe violations in the danger variant, also loading` e `uses no literal color, size or duration in the styles`; no print `botao-perigo-icone-360.png`, ver `Excluir` em vermelho nos dois temas.

- [x] Carregando, o botão de perigo mantém o tom de perigo e o nome acessível (CB-04).

  > Como comprovar: em `testes-botao.txt`, ver aprovado `keeps the danger tone and the accessible name while loading`; no print, ver `Excluindo` com borda e texto vermelhos.

- [x] O ícone aparece antes do rótulo, escondido do leitor de tela, e o indicador de carregamento ocupa o lugar dele (RF-02, CT-02).

  > Como comprovar: em `testes-botao.txt`, ver aprovados `draws the icon before the label, hidden from assistive tech` e `shows the spinner in place of the icon while loading`; no print, ver a lupa antes de `Buscar` e só o anel antes de `Criando`.

- [x] Sem `icon` e sem `danger`, o botão continua igual ao de antes (RN-02).

  > Como comprovar: em `testes-botao.txt`, ver aprovado `keeps the default design without icon or danger` e todos os testes antigos do `Button` aprovados.

- [x] A pasta `src/button` passa no TypeScript, no ESLint e no Prettier, e nenhum arquivo de produção passa de 200 linhas ([project/code-style-01], [project/code-style-08]). A parte do Figma (RF-01, RF-02, RF-21) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-01.md`.

  > Como comprovar: rodar a Verificação e ver todos os comandos com código 0 e a linha `OK: arquivos de produção com até 200 linhas`.
