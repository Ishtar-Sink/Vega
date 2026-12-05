<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

Os 42 ícones da Vega passam a existir no Figma, nos mesmos tamanhos e com a mesma cor do código.
Quem desenha telas usa os ícones prontos, sem redesenhar nem escolher outro conjunto.
Os ícones vêm antes dos botões e menus porque esses componentes os usam por dentro.
O risco é baixo: os desenhos saem do próprio código e uma conferência automática compara os dois lados.

**O que foi feito**

Os 42 ícones estão no Figma, na seção "Ícones" da página "Fundamentos e componentes": 36 ícones de interface nos tamanhos 16, 20 e 24 e 6 ícones de visualização em 18 px.
Cada traço usa a cor do texto da Vega, e o mapa em `docs/figma.md` ganhou uma linha por ícone.
A conferência automática encontrou um único problema, já corrigido: o Figma põe um canto arredondado no contorno de cada grupo de tamanhos, e esse canto foi zerado.
