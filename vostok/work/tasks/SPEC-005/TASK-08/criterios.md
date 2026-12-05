### Concluída quando

- [ ] Os 9 componentes de estrutura e avisos existem no Figma com o nome exportado pelo código, e o lote 1 inteiro tem os 19 componentes (RF-06, CT-05).

  > Como comprovar: abrir `lote1b.txt` e ver uma linha para Card, PageHeader, Toolbar, Tabs, Badge, Callout, Toast, Dialog e ConfirmDialog com `faltando=0`; abrir `lote1-sem-valor-solto.txt` e ver `lote1=19/19`.

- [ ] Cada componente com tom ou tamanho tem uma variante para cada valor do código, e PageHeader e Toolbar, sem prop de variação, são componentes simples (RF-10).

  > Como comprovar: em `lote1b.txt`, ver `componentes=9 variantes_esperadas=32 variantes_lidas=32`, `PageHeader COMPONENT variantes=0/0`, `Toolbar COMPONENT variantes=0/0`, `eixos_diferentes=0`, `variantes_faltando=0`, `variantes_sobrando=0` e `fonte_divergente=0`.

- [ ] As abas têm os estados padrão, passar o mouse, foco e desabilitado (RF-11, CT-07).

  > Como comprovar: em `lote1b.txt`, ver `Tabs COMPONENT_SET variantes=4/4` e `eixos_diferentes=0`; no print `lote1b.png`, ver as quatro variantes das abas.

- [ ] Nenhum componente do lote 1 tem cor, raio, espaço ou texto sem variável ou estilo ligado (RF-12, CT-08).

  > Como comprovar: abrir `lote1-sem-valor-solto.txt` e ver `sem_variavel=0` em cada uma das 19 linhas e `sem_variavel_lote1=0` no fim.

- [ ] A descrição de cada componente cita o pacote, o nome exportado e a pasta em `src/`, e o mapa tem a linha de cada um no lote 1 (RF-13, CT-09).

  > Como comprovar: em `lote1b.txt`, ver `descricao_errada=0` e `mapa_faltando=0`; no Figma, selecionar Card, Dialog e Toast e ler `@ishtar-sink/vega · <Nome>` e `src/<pasta>/`; rodar `grep -c ' | 1 | ' docs/figma.md` e ver 19.

- [ ] O código não mudou.

  > Como comprovar: rodar `git status --porcelain -- src` e ver a saída vazia, igual ao baseline.
