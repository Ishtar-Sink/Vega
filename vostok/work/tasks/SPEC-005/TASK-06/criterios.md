### Concluída quando

- [x] Cada ícone de interface do código está no Figma como um conjunto com os tamanhos 16, 20 e 24, e cada ícone de visualização é um componente de 18 px, com o nome exportado (RF-09, CT-14).

  > Como comprovar: abrir `icones.txt` e ver `icones=42 interface=36 visualizacao=6 tamanhos=16/20/24 visualizacao_px=18` com `faltando=0`, `tipo_errado=0`, `variantes_diferentes=0` e `tamanho_errado=0`; no print `icones.png`, ver os ícones na seção "Ícones".

- [x] Nenhum ícone tem cor sem variável ligada: o traço usa a variável da cor do texto (RF-12).

  > Como comprovar: em `icones.txt`, ver `sem_variavel=0` na linha de cada ícone e na contagem final.

- [x] A descrição de cada ícone no Figma cita o pacote, o nome exportado e a pasta `src/icons/` (RF-13).

  > Como comprovar: em `icones.txt`, ver `descricao_errada=0`; no Figma, selecionar um ícone e ler `@ishtar-sink/vega · <Nome>` e `src/icons/` na descrição.

- [x] O mapa em `docs/figma.md` tem uma linha por ícone, no lote 4, com o nó do Figma e o estado "em dia" (RF-09).

  > Como comprovar: em `icones.txt`, ver `mapa_faltando=0`; rodar `grep -c ' | 4 | ' docs/figma.md` e ver 42.

- [x] O código não mudou: o Figma segue o código como fonte de verdade.

  > Como comprovar: rodar `git status --porcelain -- src` e ver a saída vazia, igual ao baseline.
