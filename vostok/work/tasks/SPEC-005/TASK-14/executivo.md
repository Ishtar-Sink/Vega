<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

O mapa que liga cada componente da biblioteca ao desenho dele no Figma fica conferido e completo, e fica comprovado que nenhum desenho usa cor, medida ou texto fora do padrão da Vega.
A conferência cobre todos os componentes, inclusive cada ícone, e marca como desatualizado o que mudou no código depois de ir para o Figma.
Com isso, quem desenha telas confia que o arquivo reflete a biblioteca e sabe o que precisa ser atualizado.
O risco é algum lote ter ficado incompleto: nesse caso a conferência para e aponta o lote a retomar.
É a última etapa da biblioteca no Figma.

**O que foi feito**

O mapa do Figma em `docs/figma.md` confere com o código. Cada um dos 95 componentes exportados tem a sua linha, com o lote, o nó e o estado certos.
No arquivo do Figma, nenhum dos 95 componentes tem cor, raio, espaço ou texto sem variável ou estilo ligado. Também não sobrou nada do teste do caminho de volta.
O mapa já estava certo e não precisou mudar; o código da biblioteca não mudou.
