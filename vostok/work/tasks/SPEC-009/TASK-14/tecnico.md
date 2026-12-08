<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Lote único do Figma da SPEC-009: aplica os 13 roteiros guardados em `figma/roteiro/` (TASK-01 a TASK-13) e o trabalho original desta tarefa (Topbar e PageHeader) com o mínimo de chamadas ao conector, e fecha com uma leitura de volta e uma atualização do mapa e do retrato.

**Como funciona**

Por decisão do usuário (decisão 10 da SPEC-009), a parte do Figma saiu das tarefas da onda 1 e veio para cá, porque o conector do plano gratuito tem limite de chamadas. A ordem é: uma leitura de tudo o que os roteiros leem; o `SlotPlaceholder` e a seção `Lote 6`; os componentes alterados das seções existentes, juntos por afinidade (Button; ProgressBar, StatCard e `mono/sm`; Tabs/Tab e Tabs; Sidebar/Item e Sidebar; FileIcon e KanbanIcon); os 6 componentes novos em 3 scripts; o Topbar e o PageHeader num script; e uma leitura única de volta.

Cada script de escrita procura pelo nome o que vai criar e pula o que já existe, e cada componente roda num bloco próprio que devolve `ok`, `já existia` ou o erro. Assim, se o limite do conector voltar no meio do lote, o agente para, registra o passo e, na retomada, roda o mesmo passo de novo sem duplicar nós.

A leitura de volta devolve num só objeto os 19 componentes (com eixos, propriedades, valores soltos, assinatura e as instâncias de teste do Tabs, da Sidebar, do SlotPlaceholder, do Topbar e do PageHeader), os componentes que contêm um `Button` e o estilo `mono/sm`. O terminal o grava em `lote.json`, divide nos arquivos que a Verificação lê e atualiza `docs/figma.md` e `docs/figma-retrato.json` com um único comando idempotente.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Figma, seções `Lote 1 · Ações e campos`, `Lote 1 · Estrutura e avisos`, `Lote 3`, `Gráficos` e `Ícones` | Button, ProgressBar, StatCard, Tabs/Tab, Tabs, SlotPlaceholder, Sidebar/Item, Sidebar, Topbar, PageHeader, FileIcon e KanbanIcon, como nos roteiros | RF-01 a RF-05, RF-15 a RF-18, RF-25, RF-26 |
| Figma, estilos de texto | `mono/sm` | RF-13, CT-13 |
| Figma, seção `Lote 6` | DataTable, DescriptionList, BoardColumn, BoardCard, CountStrip e PagerNav | RF-21, RNF-05 |
| `docs/figma.md` | Nós de ProgressBar e StatCard, 11 linhas do lote 6, "Componentes com slot" e `## Estilos de texto` | RF-13, RF-21 |
| `docs/figma-retrato.json` | 19 entradas e as dos componentes que contêm um `Button` | RF-21 |
| `vostok/work/tasks/SPEC-009/figma/*.json` | `lote.json` e as 21 leituras lidas pela Verificação | RF-21 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Uma leitura inicial e uma leitura de volta para o lote inteiro. | Ler e conferir componente a componente, como nos roteiros. | Os roteiros somavam mais de 40 chamadas; o lote fica em 14 `use_figma` planejadas, com teto de 25 contando correções. |
| Juntar componentes no mesmo script, com `try/catch` por componente. | Um script por componente. | Menos chamadas sem perder o diagnóstico de cada um; o erro de um não desfaz os outros. |
| Scripts idempotentes, com busca pelo nome antes de criar. | Recomeçar o lote do zero depois de um bloqueio. | O limite pode voltar no meio do lote; repetir um passo não duplica nós. |
| Um `get_screenshot` por seção alterada (6), com uma instância temporária do PageHeader (voltar e três ações) e uma da Sidebar (slot) nas suas seções, apagadas depois. | Um print por componente; prints só dos componentes principais. | Teto de imagens; com os padrões `back=false` e `children=false`, o print do componente principal esconderia o voltar, as ações extras e o slot. As instâncias custam 2 `use_figma`. |
| Conferir os rótulos das telas pelos textos lidos antes e depois. | Prints das telas `Formulário`, `Listagem` e do piloto. | Mesma conferência sem gastar imagens. |
| Um só `app-shell.json`, lido no fim. | `app-shell.json` e `app-shell-topbar.json`. | Com a leitura única, os dois seriam o mesmo objeto. |
| Uma função `verificar_figma` com a união dos alvos. | As 13 funções dos roteiros. | Uma evidência só, com a contagem de cada componente. |
| 80 de distância e de margem na seção `Lote 6`. | 40 de folga, dos roteiros TASK-11 a TASK-13. | O roteiro TASK-08, que cria a seção, usa 80; uma só regra para a seção. |

**Riscos**

- O limite do conector: o lote para no erro, registra o passo e recomeça dele; o orçamento de 25 chamadas é conferido a cada correção.
- A leitura de volta é grande (19 componentes e as instâncias de todos os componentes da página para achar os que contêm um `Button`); se ela passar do tempo do conector, divide-se em duas chamadas, dentro do orçamento.
- As instâncias das telas podem perder rótulos ao trocar os filhos do Tabs e do PageHeader; os passos 4c e 6 comparam os textos com os lidos no passo 2.
- As telas do piloto passam a mostrar o espaço reservado tracejado no fim do Topbar até a TASK-17.

**Referências**

RF-01 a RF-05, RF-13, RF-15 a RF-18, RF-21, RF-25, RF-26; CT-13, CT-15 a CT-18, CT-26; RNF-05; decisão 10 da SPEC-009. Roteiros em `vostok/work/tasks/SPEC-009/figma/roteiro/`. Arquivos em comum com a onda 2: `docs/figma.md` e `docs/figma-retrato.json` também são alterados pela TASK-15, que acrescenta `Card` a "Componentes com slot"; as duas rodam em sequência, e o comando do passo 9 junta os nomes sem apagar os da outra.
