### Concluída quando

- [ ] Timer, Countdown e ConnectionStatus estão no arquivo "Vega" com o nome exportado no código (RF-09, CT-14).

  > Como comprovar: rodar o bloco da Verificação e ver `componentes=3` e `faltando=0` (apoio: `componentes-lote4.txt`).

- [ ] O Countdown tem uma variante por tamanho, o ConnectionStatus uma por formato e estado de conexão, e o Timer é um componente simples, 12 variantes no total (RF-10).

  > Como comprovar: na saída da Verificação, ver `variantes_total=12`, `tipo_errado=0`, `eixos_diferentes=0`, `variantes_faltando=0` e `variantes_extras=0`.

- [ ] Nenhuma cor, raio, espaço ou texto dos três componentes fica sem variável ou estilo (RF-12).

  > Como comprovar: na saída da Verificação, ver `unbound=0`.

- [ ] A descrição de cada um dos três componentes cita o pacote, o nome exportado e a pasta em `src/` (RF-13).

  > Como comprovar: na saída da Verificação, ver `descricao_diferente=0`; no Figma, a descrição do Timer diz `@ishtar-sink/vega · Timer` e `src/timer/`.

- [ ] O mapa em `docs/figma.md` tem uma linha para Timer, Countdown e ConnectionStatus, com o lote 4, o nó no Figma e o estado "em dia" (RF-09, CT-14).

  > Como comprovar: na saída da Verificação, ver `mapa_faltando=0`; abrir `docs/figma.md` e achar as três linhas com `| 4 |`.

- [ ] O desenho dos três componentes corresponde ao componente do código, com os ícones e o IconButton como instâncias (RF-10, RF-12).

  > Como comprovar: abrir o print `lote4-figma.png` e conferir os três componentes e a grade do ConnectionStatus.
