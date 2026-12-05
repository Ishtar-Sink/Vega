<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

Cria a base comum de todos os gráficos da Vega: a cor de cada série, eixos, ajuste à largura da tela, eixo de tempo e navegação por teclado.
Cada série mantém a mesma cor quando outras são escondidas, e a partir da nona tudo vira "Outros", em cinza, sem inventar cor nova.
Horas sem dado continuam no eixo, sem ligar a linha por cima, e o teclado percorre o gráfico com uma só parada de Tab.
O risco está nos detalhes de números e fuso horário, cobertos por testes com casos negativos e horas faltando.
Na conferência do print pelo usuário apareceram dois defeitos, já corrigidos. O último rótulo do eixo de horas ("12:00") saía cortado. E o print feito sem tela visível saía sem gráficos. Cada correção ganhou um teste que impede a volta do defeito.
Todos os 70 testes do núcleo passam e nada do que já existia piorou.
Depende das cores de gráfico do tema e destrava a legenda, a dica e todos os gráficos.
