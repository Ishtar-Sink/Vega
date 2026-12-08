### Concluída quando

- [ ] Nas dez telas do piloto do Vostok no Figma, nenhum componente local trocado continua em uso, e cada tela usa a Sidebar, a Topbar, o PageHeader e os componentes da Vega da tabela de troca (RF-22, CT-22).

  > Como comprovar: em `figma-secao-vostok.txt`, ver `telas=10`, `local_trocado_em_uso=0`, `vega_faltando=0` e `variante_faltando=0`.

- [ ] No frame dos componentes locais só ficam os cinco blocos próprios do fluxo do Vostok, e o mapa registra a troca e os nós dos que ficam (RF-21, RF-22, CT-22).

  > Como comprovar: em `figma-secao-vostok.txt`, ver a linha `locais em 59:379` com os cinco nomes, `locais_errados=0` e `mapa_faltando=0`; no print `vostok-locais-figma.png`, ver só os cinco blocos.

- [ ] Os slots do Figma recebem o conteúdo do Vostok: o grupo "Em andamento" na Sidebar, o status de conexão no fim da Topbar e o cartão de spec em andamento no Card, sem o espaço reservado aparecendo em nenhuma tela (RF-16, RF-19, RF-26, CT-16, CT-19, CT-26).

  > Como comprovar: em `figma-secao-vostok.txt`, ver `slot_sidebar_errado=0`, `slot_card_errado=0` e `espaco_reservado_em_tela=0`; no print `vostok-telas-figma.png`, ver o grupo "Em andamento" em cada Sidebar.

- [ ] As telas montam sem estilo sobrescrito à mão e sem cor, raio, espaço ou texto fora de variável e de estilo, inclusive o botão de cancelar no tom de perigo (RF-15, RF-17, RF-18, RNF-05, CA-04).

  > Como comprovar: em `figma-secao-vostok.txt`, ver `soltos=0` e `sobrescritas=0`; no print `vostok-telas-figma.png`, ver "Cancelar a spec" no tom de perigo.

- [ ] Os componentes criados ou alterados na versão e o espaço reservado dos slots batem com o mapa e com o retrato, sem diferenças (RF-21, CT-21).

  > Como comprovar: em `figma-conferencia.txt`, ver `componentes=18`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
