<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

No Figma, o Card ganha um slot de conteúdo livre com o `SlotPlaceholder` criado pela TASK-14, e o Autocomplete ganha o eixo `multiple` com os valores escolhidos em pílulas, sem mudar o código.

**Como funciona**

O código já aceita os dois formatos: o `Card` desenha qualquer `children`, e o `Autocomplete` tem `multiple`, que mostra os valores escolhidos numa lista de pílulas abaixo do campo. A tarefa leva esses formatos ao Figma, alterando os dois conjuntos no mesmo nó para que as instâncias das telas de exemplo e do piloto continuem ligadas.

No Card, cada uma das 7 variantes de tom ganha, depois do texto, uma instância do `SlotPlaceholder` ligada à propriedade de troca `content` e à booleana `slot`; a booleana nova `showText` esconde o texto quando o slot é usado. No Autocomplete, as 5 variantes de estado viram `multiple=false`, e cópias delas com `multiple=true` ganham as pílulas `Backend` e `Frontend`, no desenho de `.pill` e `.remove`.

A conferência usa o script de leitura do roteiro da TASK-05 (`vostok/work/tasks/SPEC-009/figma/roteiro/TASK-05.md`, passo 10): no Card, a instância de teste recebe no slot um componente temporário com ID, título, `Badge` e `ProgressBar`, mede se ele fica dentro da borda e apaga tudo; no Autocomplete, liga `multiple` e conta as pílulas. O retrato recebe as assinaturas novas.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Figma, Card `19:39` | `content` em cada variante; propriedades `showText`, `slot` e `content` | RF-19, CT-19 |
| Figma, Autocomplete `27:222` | Eixo `multiple` (10 variantes); `pills` com duas pílulas nas variantes múltiplas | RF-20, CT-20 |
| `docs/figma.md` | `Card` na lista "Componentes com slot" | RF-21 |
| `docs/figma-retrato.json` | Assinatura de `Card`; `Autocomplete` com 10 variantes | RF-21 |
| `vostok/work/tasks/SPEC-009/figma/*.json` | Leituras de volta, lidas pela Verificação | RF-21 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Slot ao lado do texto, com `showText` e `slot`. | Trocar o texto pelo slot. | As instâncias das telas usam o texto `conteudo`; trocar o texto as quebraria. Com o slot desligado por padrão, nada muda nelas. |
| Eixo `multiple` com `false` e `true` em todos os estados. | Uma variante múltipla só no estado padrão. | O conjunto fica completo, sem combinação faltando, e o designer troca o estado sem perder a seleção múltipla. |
| Nome do eixo `multiple`, como a prop do código. | `seleção` ou `múltipla`. | O retrato e a varredura do Figma comparam com o código; o mesmo nome evita tradução. |
| Pílula copiada da TagField quando ela já tem o frame. | Desenhar de novo sempre. | O CSS de `.pill` é o mesmo nos dois componentes; a cópia mantém os dois iguais no Figma. |
| Teste do CT-19 com um componente temporário apagado no fim. | Deixar um componente de exemplo no arquivo. | O arquivo fica sem componente que não existe no código, e a varredura do Figma não acusa nada novo. |

**Riscos**

- O plano gratuito do conector do Figma tem limite de chamadas, já atingido no detalhamento; a tarefa precisa de umas 7 chamadas `use_figma`. Se o limite bater, a tarefa para e avisa.
- Pôr auto-layout numa variante do Card que não tinha pode mudar o tamanho; o passo 3 mantém o tamanho e compara as telas com o print.
- O conjunto do Autocomplete dobra de altura e pode encostar na `TagField`; o passo 4 desloca os nós de baixo.

**Referências**

RF-19, RF-20, RF-21; CT-19, CT-20; RNF-05. Depende da TASK-14, que cria no lote o `SlotPlaceholder` e o parágrafo "Componentes com slot"; o script de leitura e o comando do retrato vêm do roteiro da TASK-05. Arquivos em comum com a onda 2: `docs/figma.md` e `docs/figma-retrato.json` são alterados também pela TASK-14, que acrescenta `PageHeader` e `Topbar` à mesma lista e troca outras entradas do retrato; as duas rodam em sequência, e o comando do passo 6 junta os nomes sem apagar os da outra.
