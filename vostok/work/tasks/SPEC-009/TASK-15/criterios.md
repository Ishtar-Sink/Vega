### Concluída quando

- [ ] O Card do Figma tem um slot de conteúdo livre, com o espaço reservado único como padrão, e um conteúdo com ID, título, selo e barra de progresso fica dentro do cartão, no lugar do texto (RF-19, CT-19).

  > Como comprovar: em `figma-card-autocomplete.txt`, ver `"padrao":"SlotPlaceholder"`, `"texto":false`, `"slot":true`, `"filhos":4` e `"dentro":true`; abrir `card-figma.png` e ver o conteúdo dentro do cartão.

- [ ] Com o slot desligado, os cartões que já existem nas telas continuam iguais, com o texto e os tons de antes (RF-19).

  > Como comprovar: em `figma-card-autocomplete.txt`, ver `Card: variantes=7`, `eixos_diferentes=0` e `props_faltando=0` (a lista inclui `conteudo`).

- [ ] O Autocomplete do Figma tem a variante de seleção múltipla em todos os estados, com os valores escolhidos em pílulas abaixo do campo (RF-20, CT-20).

  > Como comprovar: em `figma-card-autocomplete.txt`, ver `Autocomplete: variantes=10`, `"pilulas":2` e `"valores":"Backend, Frontend"`; abrir `autocomplete-figma.png` e ver as duas pílulas.

- [ ] Os dois componentes ficam sem valor solto, e o retrato registra as assinaturas novas e o mapa cita o Card na lista dos componentes com slot (RF-21, RNF-05).

  > Como comprovar: em `figma-card-autocomplete.txt`, ver `sem_variavel=0`, `"soltos":0` nas duas linhas de teste, `mapa_faltando=0` e `retrato_faltando=0`.
