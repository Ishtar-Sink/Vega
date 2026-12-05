### Concluída quando

- [ ] O arquivo "Vega" do Figma tem as variáveis `chart/1` a `chart/8`, do tipo cor, com os valores do tema claro do código, no único modo "light" da coleção "Vega" (RF-22, CT-20).

  > Como comprovar: rodar a Verificação e ver `colecao=Vega`, `modos=light`, `total=8`, `faltando=0`, `diferentes=0` e `sobrando=0`; no print `variaveis-chart.png`, ver o grupo `chart` com as oito amostras.

- [ ] Cada variável de gráfico aponta para a variável CSS `--chart-N` do código e só pode ser usada em preenchimento e traço, nunca em texto (RF-22).

  > Como comprovar: rodar a Verificação e ver `sintaxe_errada=0` e `escopo_errado=0`.

- [ ] A seção "Tema escuro" de `docs/figma.md` explica que o arquivo tem só o modo claro e registra os oito valores escuros provisórios da paleta de gráficos, iguais aos do código (RF-22, CT-20).

  > Como comprovar: rodar a Verificação e ver `doc_faltando=0`, `doc_diferentes=0` e `doc_provisorio=sim`; abrir `docs/figma.md` e ver, no fim, a tabela `| Variável | Claro | Escuro (provisório) |` com as linhas `chart/1` a `chart/8`.

- [ ] O mapa de componentes e as demais seções de `docs/figma.md` ficam como estavam.

  > Como comprovar: na diff `figma-md.diff`, ver mudanças só depois de `## Tema escuro`; rodar `grep '^## ' docs/figma.md` e ver as mesmas três seções, `Componentes`, `Do Figma para o código` e `Tema escuro`.
