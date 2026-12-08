### Concluída quando

- [ ] O pacote exporta a tabela de dados, a lista de rótulo e valor, a coluna e o cartão do quadro, a faixa de contagem, a navegação anterior e próxima, os ícones de arquivo e de quadro e os tipos das props, e nenhuma função interna das pastas novas (RF-23, CT-23).

  > Como comprovar: em `exportacoes.txt`, ver aprovados `exporta DataTable` a `exporta PagerNav`, `exporta FileIcon`, `exporta KanbanIcon`, `exporta só a superfície pública` e `não exporta os internos dos componentes da 0.5.0`; em `build-0-5.txt`, ver `tipos novos no dist/index.d.ts: 7 de 7` e `internos das pastas novas no índice: 0`.

- [ ] O índice continua com até 200 linhas e passa no TypeScript, no ESLint e no Prettier, e a suíte inteira e o lint do projeto passam (RF-23).

  > Como comprovar: em `exportacoes.txt`, ver `OK: índice com até 200 linhas`; em `suite-completa.txt`, ver o resumo sem `failed` e o Prettier sem arquivo listado.

- [ ] A versão é a 0.5.0, sem nenhuma dependência de execução nova em relação à 0.4.0 (RF-24, RNF-03).

  > Como comprovar: em `dependencias.txt`, ver `versão: 0.4.0 -> 0.5.0` e `dependencies iguais: sim`.

- [ ] O CHANGELOG tem a entrada da 0.5.0 com os quatro grupos, os componentes, os ícones e os tipos novos, a fonte mono e as variantes novas do botão, da barra de progresso, do cartão de número, das abas e do menu lateral (RF-24, CT-24).

  > Como comprovar: em `changelog.txt`, ver `itens conferidos: 24 de 24`, `variantes danger, compact e pill: 3 de 3` e a linha `OK: ...`.

- [ ] O README traz a fonte mono, as variantes novas na tabela de componentes, o grupo Dados e quadro, os 38 ícones e a seção com o exemplo dos seis componentes, e só importa nomes que o pacote tem (RF-24, CT-24).

  > Como comprovar: em `readme-pacote.txt`, ver `importados ausentes no dist: 0`, `exemplo com os seis componentes e rowHref: 7 de 7`, `variantes novas na tabela de componentes: 5 de 5` e a linha `OK: ...`.
