<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Monta no arquivo "Vega" o Timer, o Countdown e o ConnectionStatus, com as variantes levantadas no código e ligados às variáveis e aos estilos, e acrescenta as linhas deles no mapa de `docs/figma.md`.

**Como funciona**

O trabalho acontece no Figma, pelo `use_figma`, com a mesma tabela de tradução de `var(--...)` dos outros lotes e com instâncias do IconButton e dos ícones montados na TASK-06 (`ClockIcon`, `EyeIcon` e os ícones de estado do ConnectionStatus em `size=16`).

Os eixos foram levantados no detalhamento: `size` com `display` e `inline` no Countdown, e `variant` com `chip` e `detail` vezes `state` com os cinco valores de `ConnectionState` no ConnectionStatus. O Timer não tem união de variação e fica como componente simples. Nenhum dos três está na lista de interativos de RF-11. São 12 variantes.

No fim, um script de leitura grava o retrato em `vostok/work/tasks/SPEC-005/figma/componentes-lote4.json`. A Verificação compara o retrato com a lista literal, confere no código que as uniões ainda são as levantadas, conta os valores soltos e confere as linhas do mapa.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Arquivo "Vega" no Figma, página de componentes | Seção `Lote 4` com os três componentes e a descrição de cada um | RF-09, RF-10, RF-12, RF-13 |
| `vostok/work/tasks/SPEC-005/figma/componentes-lote4.json` | Retrato do lote, lido do Figma | Base da Verificação (CT-14) |
| `docs/figma.md`, tabela "Componentes" | Três linhas novas, com o lote 4, o node-id e "em dia" | Mapa do componente para o nó (RF-16, pedido pelo plano) |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| `state` do ConnectionStatus como eixo, com os valores de `ConnectionState` | Mostrar só o estado `online` e deixar o resto como propriedade de texto | A prop se chama `state` e muda ícone, cor e texto por classe CSS; RN-04 pede a variante com o valor da prop. Não conflita com o eixo de RF-11, que não se aplica ao ConnectionStatus |
| Timer como componente simples, contando para baixo | Eixo para `direction` | RF-10 conta só `variant`, `tone` e `size` |
| Lista de eixos literal, conferida contra o código pelo script | Derivar os eixos só por script | A união do Countdown e o `variant` do ConnectionStatus são inline; o script acusa `codigo_divergente` se o código mudar |

**Riscos**

- Os ícones do lote 4 vêm da TASK-06; sem eles o passo 3 para a tarefa.
- A tarefa corre na mesma onda da TASK-08 e da TASK-10, que também acrescentam linhas em `docs/figma.md`; o Coordenador grava essas edições em sequência.

**Referências**

RF-09, RF-10, RF-12, RF-13 e CT-14; RN-03, RN-04 e CB-02. Arquivo em comum com a TASK-08 e a TASK-10, da mesma onda: `docs/figma.md`.

**Como ficou**

- Seção "Lote 4" no nó `21:55` da página `0:1`, com Countdown `21:62`, ConnectionStatus `21:109` e Timer `21:110`, este como componente simples.
- Ícones e o IconButton entram como instâncias dos componentes do arquivo.
- A leitura deu `unbound: 0` nos três componentes e `src_inalterado=sim`.
