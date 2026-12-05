### Concluída quando

- [ ] Os dez componentes do lote 2 estão no arquivo "Vega" com o nome exportado no código (RF-07, CT-12).

  > Como comprovar: rodar o bloco da Verificação e ver `componentes=10` e `faltando=0` (apoio: `componentes-lote2.txt`).

- [ ] Cada componente do lote 2 tem uma variante por estado (padrão, mouse em cima, foco e desabilitado) e os sete campos com mensagem de erro têm também a variante de erro, 47 variantes no total (RF-10, RF-11, CT-07).

  > Como comprovar: na saída da Verificação, ver `variantes_total=47`, `eixos_diferentes=0`, `variantes_faltando=0` e `variantes_extras=0`.

- [ ] Nenhuma cor, raio, espaço ou texto dos componentes do lote 2 fica sem variável ou estilo (RF-12).

  > Como comprovar: na saída da Verificação, ver `unbound=0`.

- [ ] A descrição de cada componente do lote 2 cita o pacote, o nome exportado e a pasta em `src/` (RF-13).

  > Como comprovar: na saída da Verificação, ver `descricao_diferente=0`; no Figma, a descrição do ColorPicker diz `@ishtar-sink/vega · ColorPicker` e `src/color-field/`.

- [ ] O mapa em `docs/figma.md` tem uma linha por componente do lote 2, com o lote 2, o nó no Figma e o estado "em dia" (RF-07, CT-12).

  > Como comprovar: na saída da Verificação, ver `mapa_faltando=0`; rodar `grep -c '^| [A-Za-z]* | 2 | ' docs/figma.md` e ver `10`.

- [ ] O desenho de cada componente do lote 2 corresponde ao componente do código, com os ícones e componentes internos como instâncias (RF-10, RF-12).

  > Como comprovar: abrir o print `lote2-figma.png` e conferir os dez conjuntos com as colunas de estado.
