### Concluída quando

- [x] Os 10 componentes de ações e campos existem no Figma com o mesmo nome exportado pelo código (RF-06, CT-05).

  > Como comprovar: abrir `lote1a.txt` e ver uma linha para cada um (Button, IconButton, MenuButton, TextField, SelectField, TextAreaField, Checkbox, Switch, RadioGroup e SegmentedField) e `faltando=0`, `duplicados=0` e `nao_exportado=0`.

- [x] Cada componente tem uma variante para cada combinação dos valores das props de variação e dos estados, com o nome `prop=valor`, e o Button tem as 50 (RF-10, CT-06).

  > Como comprovar: em `lote1a.txt`, ver `Button COMPONENT_SET variantes=50/50`, `componentes=10 variantes_esperadas=100 variantes_lidas=100`, `eixos_diferentes=0`, `variantes_faltando=0` e `variantes_sobrando=0`.

- [x] Todos têm os estados padrão, passar o mouse, foco e desabilitado; o Button tem também carregando, e os campos com mensagem de erro têm o estado de erro (RF-11, CT-07).

  > Como comprovar: em `lote1a.txt`, ver `eixos_diferentes=0` (o eixo `state` de cada um bate com a lista levantada) e `fonte_divergente=0` (as props `loading` e `error` ainda estão no código); no print `lote1a.png`, ver as colunas de estado.

- [x] Componentes sem prop de variação (MenuButton, Checkbox e Switch) não ganham eixo inventado: só o eixo de estado (CB-02).

  > Como comprovar: em `lote1a.txt`, ver `MenuButton COMPONENT_SET variantes=4/4`, `Checkbox COMPONENT_SET variantes=4/4` e `Switch COMPONENT_SET variantes=4/4`, com `eixos_diferentes=0`.

- [x] A descrição de cada componente cita o pacote, o nome exportado e a pasta em `src/`, e o mapa tem a linha de cada um no lote 1 (RF-13).

  > Como comprovar: em `lote1a.txt`, ver `descricao_errada=0` e `mapa_faltando=0`; rodar `grep -c ' | 1 | ' docs/figma.md` e ver 10.

- [x] O código não mudou.

  > Como comprovar: rodar `git status --porcelain -- src` e ver a saída vazia, igual ao baseline.
