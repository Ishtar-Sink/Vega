### Concluída quando

- [x] O documento do Figma existe e o link dele abre o arquivo "Vega" da equipe Free (RF-16, CT-01).

  > Como comprovar: rodar a Verificação e ver `link_do_arquivo=ok`; abrir o link da linha `Arquivo:` de `docs/figma.md` e ver o arquivo "Vega" na equipe "Victor Batalha's team".

- [x] O documento tem a tabela de componentes pronta para os lotes, com as colunas componente, lote, nó no Figma e estado (RF-16).

  > Como comprovar: rodar a Verificação e ver `tabela_componentes=ok`.

- [x] O documento descreve o caminho de volta em três passos, do link do frame até a spec em rascunho (RF-17, CT-15).

  > Como comprovar: rodar a Verificação e ver `passos_caminho_de_volta=3/3`; ler a seção "Do Figma para o código" de `docs/figma.md`.

- [x] O documento registra se o tema escuro foi aceito ou recusado pelo plano, de acordo com a checagem do arquivo (CT-20).

  > Como comprovar: rodar a Verificação e ver `tema_escuro=aceito registrado` quando `modes_ok` é `true` em `vostok/work/tasks/SPEC-005/figma/arquivo.json`, ou `tema_escuro=recusado registrado` quando é `false`.

- [x] O README tem a seção "Figma" com o link para o documento (RF-19, CT-18).

  > Como comprovar: rodar a Verificação e ver `readme_secao_figma=ok`; abrir `README.md` e ver `## Figma` antes de `## Sobre o nome`.

- [x] Nenhum arquivo do código mudou (RF-16).

  > Como comprovar: rodar `git status --porcelain -- src` e ver a saída vazia.
