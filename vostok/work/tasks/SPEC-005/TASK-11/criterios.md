### Concluída quando

- [x] Os 21 componentes do lote 3, inclusive os exports extras das pastas, estão no arquivo "Vega" com o nome exportado no código (RF-08, CT-13).

  > Como comprovar: rodar o bloco da Verificação e ver `componentes=21` e `faltando=0` (apoio: `componentes-lote3.txt`).

- [x] Cada componente do lote 3 com tom, tamanho ou estado tem uma variante por combinação, os sem variação são componentes simples, e o FormActions tem a variante de carregamento, 84 variantes no total (RF-10, RF-11, CT-07).

  > Como comprovar: na saída da Verificação, ver `variantes_total=84`, `tipo_errado=0`, `eixos_diferentes=0`, `variantes_faltando=0` e `variantes_extras=0`.

- [x] Nenhuma cor, raio, espaço ou texto dos componentes do lote 3 fica sem variável ou estilo, inclusive os gradientes do BrandLogo e do ItemSwatch (RF-12).

  > Como comprovar: na saída da Verificação, ver `unbound=0`.

- [x] A descrição de cada componente do lote 3 cita o pacote, o nome exportado e a pasta em `src/`, com o subcaminho próprio no Prose (RF-13).

  > Como comprovar: na saída da Verificação, ver `descricao_diferente=0`; no Figma, a descrição do Prose diz `@ishtar-sink/vega/prose · Prose` e `src/prose/`.

- [x] O mapa em `docs/figma.md` tem uma linha por componente do lote 3, com o lote 3, o nó no Figma e o estado "em dia" (RF-08, CT-13).

  > Como comprovar: na saída da Verificação, ver `mapa_faltando=0`; rodar `grep -c '^| [A-Za-z]* | 3 | ' docs/figma.md` e ver `21`.

- [x] O desenho de cada componente do lote 3 corresponde ao componente do código, com os ícones e componentes internos como instâncias (RF-10, RF-12).

  > Como comprovar: abrir o print `lote3-figma.png` e conferir os 21 componentes e as grades de variantes.
