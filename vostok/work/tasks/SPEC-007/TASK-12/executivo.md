O `ChartFrame` está pronto: é o quadro que envolve qualquer gráfico da Vega com título, legenda e um botão que troca o gráfico por uma tabela com os mesmos números.

Na legenda, a pessoa liga e desliga cada série com o mouse ou com o teclado. As outras séries mantêm a cor: desligar a primeira não pinta a segunda com a cor dela. Na rosca, a fatia desligada sai e o total do centro soma só o que ficou visível.

Se todas as séries estão desligadas, ou se não há dados, o quadro mostra o aviso "Sem dados para mostrar". A legenda continua na tela, para religar as séries. Com uma só série, o quadro não mostra legenda. Um gráfico de duas séries fora do quadro avisa no console, em desenvolvimento.

Os textos podem ser trocados por quem usa o componente, e o estado das séries desligadas pode ficar no produto ou no próprio quadro. O quadro passa na checagem de acessibilidade nas duas vistas, usa só as cores de texto do tema e respeita a opção de reduzir movimento.

O quadro também existe no Figma, na seção de gráficos, e a conferência do desenho contra o código fechou sem diferenças.

Dois pontos ficaram conhecidos e aceitos:

- No print a 360 px, o quadro vazio sai cortado embaixo. É um limite da imagem, não do componente.
- No desenho do Figma, a série "Revisão" aparece desligada na legenda, mas as barras dela continuam no gráfico. É só a aparência do desenho.

Esta tarefa destrava a publicação da versão com os gráficos.
