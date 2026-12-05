### Concluída quando

- [x] O arquivo de Design "Vega" existe na equipe Free "Victor Batalha's team", e o retrato guarda a chave e o link dele (RF-01).

  > Como comprovar: rodar a Verificação e ver `equipe=ok` e `link=ok`; abrir a `url` de `vostok/work/tasks/SPEC-005/figma/arquivo.json` e ver o arquivo "Vega" na equipe "Victor Batalha's team".

- [x] O resultado da checagem do segundo modo e do limite de páginas está gravado para as tarefas seguintes, e a divisão das páginas segue esse resultado (RF-01).

  > Como comprovar: abrir `vostok/work/tasks/SPEC-005/figma/arquivo.json` e ver `modes_ok` com `true` ou `false` e `pages_max`; rodar a Verificação e ver `modos_checados=sim` e `paginas=ok`.

- [x] A coleção de variáveis "Vega" existe com o modo `light` e, se o plano aceitou, o modo `dark`, e o id e os modos dela estão gravados no retrato para as tarefas de variáveis (RF-01).

  > Como comprovar: abrir `vostok/work/tasks/SPEC-005/figma/arquivo.json` e ver `collection_id` e `modes`; rodar a Verificação e ver `colecao=ok` e `modos=ok`.

- [x] A página "Produtos" tem uma seção vazia para cada produto do ecossistema, menos a Vega: Nebula, Atria, Flare, Translunar e Synestia (RF-15, CT-11).

  > Como comprovar: rodar a Verificação e ver `produtos=5/5`, `faltando=0` e `secoes_nao_vazias=0`; conferir no print `produtos.png` os cinco rótulos.

- [x] Nenhum arquivo do código mudou (RF-01).

  > Como comprovar: rodar `git status --porcelain -- src` e ver a saída vazia.
