### Concluída quando

- [ ] O Topbar do Figma tem o título configurável por propriedade e um slot no fim, com o espaço reservado único, onde o indicador de conexão cabe sem sobrepor o título nem o meio da barra (RF-16, CT-16).

  > Como comprovar: em `figma-topbar-page-header.txt`, ver `"titulo":"Specs"`, `"fim":"ConnectionStatus"`, `"sobrepoe":false` e `"cabe":true`; abrir `topbar-figma.png` e ver o indicador "Ao vivo" no fim da barra.

- [ ] O PageHeader do Figma tem o voltar opcional e até 3 ações, cada uma ligada por uma propriedade e com um botão trocável; ligar o voltar e 2 ações mostra os dois botões nas ações (RF-17, CT-17).

  > Como comprovar: em `figma-topbar-page-header.txt`, ver `"voltar":true`, `"botoes":2` e `"dentro":true`; abrir `page-header-figma.png` e ver o voltar e os dois botões.

- [ ] Os dois componentes ficam sem valor solto, e as propriedades que já existiam continuam (RNF-05).

  > Como comprovar: em `figma-topbar-page-header.txt`, ver `sem_variavel=0`, `"soltos":0` nas duas linhas de teste e `props_faltando=0` (a lista inclui `eyebrow`, `subtitle` e `actions`).

- [ ] O retrato registra as assinaturas novas do Topbar, do PageHeader e do AppShell, e o mapa cita os dois na lista dos componentes com slot (RF-21).

  > Como comprovar: em `figma-topbar-page-header.txt`, ver `mapa_faltando=0` e `retrato_faltando=0`; abrir `docs/figma.md` e ver `PageHeader` e `Topbar` em "Componentes com slot".
