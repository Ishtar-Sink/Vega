<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

No Figma, o Topbar ganha o título por propriedade e o slot do fim com o `SlotPlaceholder` da TASK-05, e o PageHeader ganha o voltar opcional e até 3 ações com botão trocável, sem mudar o código.

**Como funciona**

O código já aceita tudo isso: o `Topbar` tem os slots `start`, `center` e `end`, e o `PageHeader` tem `back` e `actions` livres. A tarefa só leva esses formatos ao Figma, alterando os dois componentes no mesmo nó para que as instâncias do `AppShell`, das telas de exemplo e do piloto continuem ligadas.

No Topbar, o texto `Conta` do fim sai e entra uma instância do `SlotPlaceholder`, ligada à propriedade de troca `end`, com o `ConnectionStatus`, o `Button` e o `IconButton` como valores preferidos; o meio cresce, como no código, e o fim fica do tamanho do conteúdo. O título passa a ser a propriedade de texto `title`. No PageHeader, o voltar copia o componente local `Vostok/Voltar` do piloto e é ligado pela booleana `back`; as ações viram 3 instâncias expostas de botão, cada uma com uma booleana de visibilidade e uma propriedade de troca.

A conferência usa o script de leitura da TASK-05: no Topbar, a instância de teste troca o fim pelo `ConnectionStatus` e mede que nada se sobrepõe; no PageHeader, liga o voltar e 2 ações e conta os botões visíveis. O retrato recebe as assinaturas novas dos dois e do `AppShell`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Figma, Topbar `33:288` | Propriedade `title`; `endSlot` com a troca `end`; `center` crescendo | RF-16, CT-16 |
| Figma, PageHeader `20:30` | `back` com `back` e `backLabel`; `action 1` a `action 3` com `actionN` e `actionNButton` | RF-17, CT-17 |
| `docs/figma.md` | `PageHeader` e `Topbar` na lista "Componentes com slot" | RF-21 |
| `docs/figma-retrato.json` | Assinaturas de `Topbar`, `PageHeader` e `AppShell` | RF-21 |
| `vostok/work/tasks/SPEC-009/figma/*.json` | Leituras de volta, lidas pela Verificação | RF-21 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| O texto `Conta` do fim dá lugar ao `SlotPlaceholder`. | Manter `Conta` e somar o slot. | No código o fim é um slot livre; o texto fixo era só exemplo e forçaria override para tirá-lo. |
| Slot do fim sem booleana de visibilidade. | Booleana `showEnd`. | O slot vazio já é o espaço reservado; trocar por outro componente basta, e o RF-16 pede só a troca. |
| Ações como instâncias expostas com troca por ação. | Uma única troca para o grupo de ações. | O CT-17 pede 2 botões; uma troca por ação deixa cada uma ser `Button`, `IconButton` ou `MenuButton`, e expor deixa mudar rótulo e variante sem override à mão. |
| Manter a booleana `actions` do grupo. | Removê-la em favor de `action1`. | As instâncias das telas já usam `actions`; removê-la quebraria esse ajuste. |
| Voltar copiado do `Vostok/Voltar` do piloto. | Desenho novo. | O piloto já validou o desenho, e a TASK-17 troca o local por este sem diferença visual. |

**Riscos**

- O plano gratuito do conector do Figma tem limite de chamadas, já atingido no detalhamento; a tarefa precisa de umas 8 chamadas `use_figma`. Se o limite bater, a tarefa para e avisa.
- As telas do piloto passam a mostrar o espaço reservado tracejado no fim do Topbar até a TASK-17 pôr o `ConnectionStatus` lá.
- Instâncias do PageHeader podem perder o rótulo do botão quando a `20:37` vira `action 1`; o passo 4 confere as telas e corrige.
- O PageHeader cresce com o voltar; o passo 4 desloca os nós de baixo se encostar no `Toolbar`.

**Referências**

RF-16, RF-17, RF-21; CT-16, CT-17; RNF-05. Depende da TASK-05 (`SlotPlaceholder`, script de leitura e parágrafo "Componentes com slot"). Arquivos em comum com a onda 2: `docs/figma.md` e `docs/figma-retrato.json` são alterados também pela TASK-15, que acrescenta `Card` à mesma lista e troca outras entradas do retrato; as duas rodam em sequência, e o comando do passo 6 junta os nomes sem apagar os da outra.
