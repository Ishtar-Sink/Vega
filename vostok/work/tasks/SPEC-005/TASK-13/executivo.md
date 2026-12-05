<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

Fica comprovado que um desenho alterado no Figma vira, a partir do link, um pedido de mudança registrado para a equipe avaliar, sem mexer no código da biblioteca.
O teste usa uma cópia da tela de formulário com um botão trocado à mão e um elemento novo sem componente, e confere que o pedido cita o desenho, os componentes usados, a diferença do botão e o elemento novo como candidato a componente.
Depois do teste, a cópia e o pedido de mudança são apagados, e a tela original fica como estava.
O risco é o pedido sair incompleto, o que obrigaria refazer o roteiro do Figma para o código.
Libera a conferência final do mapa de componentes, que precisa do arquivo sem a cópia do teste.

**O que foi feito**

O caminho do Figma para o código funcionou no teste. Copiamos a tela de formulário, trocamos à mão a cor de um botão e desenhamos um retângulo sem componente.
Pelo link da cópia saiu uma spec em rascunho que cita os nove componentes da Vega usados, a cor nova do botão como diferença do código e o retângulo como candidato a componente novo.
Depois do teste, a cópia e a spec foram apagadas, e a tela original ficou igual. O código da biblioteca não mudou.
