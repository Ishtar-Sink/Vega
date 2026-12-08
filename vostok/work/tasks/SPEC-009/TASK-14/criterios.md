### Concluída quando

- [ ] Os componentes que já existiam no Figma ficam iguais ao código: o botão com a variante de perigo e o ícone, a barra de progresso com tom e formato compacto, o cartão de número em destaque, as abas com 6 abas, aba ativa e pílula, a Sidebar com 8 itens e rodapé, o estilo de texto mono e os ícones de arquivo e de quadro, tudo sem valor solto (RF-01, RF-02, RF-03, RF-04, RF-05, RF-13, RF-15, RF-18, RF-25, CT-13, CT-15, CT-18, RNF-05).

  > Como comprovar: em `figma-lote.txt`, ver `Button: variantes=60`, `ProgressBar: variantes=4`, `StatCard: variantes=2`, `Tabs: variantes=12` com `"abas":4` e `"pilulaAtiva":3`, `Sidebar` com `"itens":5` e `"atuais":1`, `mono/sm: fonte=` com uma fonte mono, `FileIcon: variantes=3`, `KanbanIcon: variantes=3`, `variantes_diferentes=0`, `fonte_sem_mono=0` e `sem_variavel=0`; abrir `figma-lote1-acoes.png`, `figma-lote1-estrutura.png`, `figma-lote3.png`, `figma-graficos.png` e `figma-icones.png`.

- [ ] Os seis componentes novos do painel (tabela, lista de rótulo e valor, coluna e cartão do quadro, faixa de contagem e navegação) estão na seção do lote 6, com as propriedades em português e as cores e os espaços ligados a variáveis (RF-21, RNF-05).

  > Como comprovar: em `figma-lote.txt`, ver `DataTable: variantes=0 props=9`, `DescriptionList: variantes=0 props=6`, `BoardColumn: variantes=7 props=3`, `BoardCard: variantes=3 props=7`, `CountStrip: variantes=0 props=18`, `PagerNav: variantes=0 props=4`, `props_diferentes=0` e `sem_variavel=0`; abrir `figma-lote6.png` e ver os seis lado a lado.

- [ ] Os slots usam o espaço reservado único: a Sidebar tem o slot entre os itens e o rodapé, o Topbar tem o título configurável e o slot do fim, onde o indicador de conexão cabe sem sobrepor nada, e o PageHeader tem o voltar opcional e até 3 ações com botão trocável (RF-16, RF-17, RF-26, CT-16, CT-17, CT-26).

  > Como comprovar: em `figma-lote.txt`, ver `"rotulo":"Slot"`, `"slotDepoisDosItens":true`, `"slotAntesDoRodape":true`, `"titulo":"Specs"`, `"fim":"ConnectionStatus"`, `"sobrepoe":false`, `"voltar":true`, `"botoes":2` e `teste_errado=0`; abrir `figma-lote3.png` e ver o slot tracejado na Sidebar e no fim do Topbar.

- [ ] O mapa `docs/figma.md` e o retrato `docs/figma-retrato.json` registram todos os componentes do lote, o estilo mono e a lista dos componentes com slot, inclusive as assinaturas novas dos que contêm um botão (RF-21).

  > Como comprovar: em `figma-lote.txt`, ver `mapa_faltando=0`, `retrato_faltando=0`, `contidos_desatualizados=0` e `slot_sem_lista=0`; abrir `docs/figma.md` e ver as linhas do lote 6, a seção "Estilos de texto" e "Componentes com slot: PageHeader, Sidebar, Topbar".
