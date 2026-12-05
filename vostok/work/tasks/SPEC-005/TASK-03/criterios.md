### Concluída quando

- [x] O arquivo tem a coleção "Vega" com uma variável de cor para cada cor do tema claro, com o mesmo valor do código e o nome em `kebab-case` (RF-02, CT-02).

  > Como comprovar: rodar a Verificação e ver `colecao=Vega`, `faltando=0`, `diferentes=0` e `sobrando=0`.

- [x] Cada parada dos gradientes e da paleta de itens tem a própria variável de cor, com o mesmo valor do código (RF-20, CT-19).

  > Como comprovar: rodar a Verificação e ver `total=56` e `faltando=0`; a lista esperada inclui as 6 variáveis `gradient/*` e as 20 `item-palette/*`.

- [x] As sombras não viraram variáveis: elas ficam para os estilos de efeito (CB-01).

  > Como comprovar: rodar a Verificação e ver `sombras_como_variavel=0`.

- [x] O modo escuro existe só se o plano aceitou o segundo modo, e então tem os valores do tema escuro do código, com gradientes e paleta repetindo o claro (RF-21, CT-20).

  > Como comprovar: rodar a Verificação e ver `modo_conforme_plano=ok` e `diferentes_dark=0`; com `modes_ok` `true` em `vostok/work/tasks/SPEC-005/figma/arquivo.json`, ver também `modo_dark=sim`.

- [x] Nenhum arquivo do código mudou (RF-02).

  > Como comprovar: rodar `git status --porcelain -- src` e ver a saída vazia.
