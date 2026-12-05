<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

Cria a base comum de todos os gráficos da Vega: a cor de cada série, eixos, ajuste à largura da tela, eixo de tempo e navegação por teclado.
Cada série mantém a mesma cor quando outras são escondidas, e a partir da nona tudo vira "Outros", em cinza, sem inventar cor nova.
Horas sem dado continuam no eixo, sem ligar a linha por cima, e o teclado percorre o gráfico com uma só parada de Tab.
O risco está nos detalhes de números e fuso horário, cobertos por testes com casos negativos e horas faltando.
Depende das cores de gráfico do tema e destrava a legenda, a dica e todos os gráficos.
