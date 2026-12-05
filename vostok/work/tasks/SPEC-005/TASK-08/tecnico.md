<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Monta no Figma os 9 componentes de estrutura e avisos do lote 1, confere o lote 1 inteiro sem valor solto e grava as linhas deles em `docs/figma.md`.

**Como funciona**

Os eixos foram levantados no código no detalhamento: as uniões de `tone` (Card, Badge, Callout, Toast) e de `size` (Dialog, herdado pelo ConfirmDialog), mais o eixo `state` só no Tabs, o único interativo da lista de RF-11. PageHeader e Toolbar não têm prop de variação e viram componentes simples. O desenho sai do `*.module.css` de cada um pela mesma tabela de tradução e o mesmo script de apoio da TASK-07, acrescido de `instancia` para usar o Button, o TextField e o Dialog já montados.

Depois, o script de leitura grava `componentes-lote1b.json` e relê os 10 conjuntos da TASK-07 em `componentes-lote1a.json`, ligando o que tiver ficado solto. A Verificação compara o retrato com a lista levantada, conferindo antes que cada união ainda está escrita igual no arquivo-fonte, e soma os valores soltos dos 19 componentes.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Figma, seção "Lote 1 · Estrutura e avisos" | 7 conjuntos (32 variantes) e 2 componentes simples | RF-06, RF-10, RF-11, CT-05, CT-07 |
| Figma, conjuntos da TASK-07 | Só ligação de valores soltos, se houver | RF-12, CT-08 |
| Figma, descrição de cada componente | `@ishtar-sink/vega · <Nome>` e `src/<pasta>/` | RF-13, CT-09 |
| `docs/figma.md`, tabela "Componentes" | 9 linhas do lote 1 | RF-16 |
| `vostok/work/tasks/SPEC-005/figma/componentes-lote1b.json` e `componentes-lote1a.json` | Retratos lidos do Figma | Base da Verificação |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| ConfirmDialog com o eixo `size` herdado de `DialogProps` | ConfirmDialog como componente simples | O `Omit` de `ConfirmDialogProps` não tira `size`, então a prop existe (RF-10) |
| ConfirmDialog feito com a instância do Dialog | Desenhar o diálogo de novo | Espelha o código, que monta o ConfirmDialog sobre o Dialog |
| Ícone do Toast importado de `ICON_PATHS` | Usar `InfoIcon` e os outros de `src/icons` | O Toast desenha o próprio ícone no código; os de `src/icons` têm outro traço |
| `stuck` e `compact` do PageHeader fora dos eixos | Eixos `stuck` e `compact` | RF-10 limita os eixos a `variant`, `tone`, `size` e `state` |
| Conferência do lote 1 inteiro relendo o retrato da TASK-07 | Confiar no retrato antigo | CT-08 vale para o lote 1 inteiro e a TASK-07 não exigia zero |

**Riscos**

- Mudar um conjunto da TASK-07 ao ligar valores soltos: o passo 9 proíbe mexer em eixos, variantes e nomes, e os `id` continuam os do mapa.
- O Toolbar mostra só a busca; filtros e o seletor de visualização (lote 3) entram pelas telas de exemplo.

**Referências**

RF-06, RF-10, RF-11, RF-12, RF-13, CT-05, CT-07, CT-08, CT-09, RN-03, RN-04, RN-05. Na onda 5, a TASK-10 e a TASK-12 também alteram `docs/figma.md`: o Coordenador executa as três em sequência.

**Como ficou**

- Seção "Lote 1 · Estrutura e avisos" no nó `19:24` da página `0:1`, com Card `19:39`, Badge `19:54`, Callout `19:97`, Toast `19:118`, PageHeader `20:30`, Toolbar `20:39`, Tabs `20:87`, Dialog `20:106` e ConfirmDialog `20:127`.
- PageHeader e Toolbar são componentes simples, sem conjunto, porque o código não tem prop de variação.
- Dialog e ConfirmDialog usam instâncias do Button e do IconButton do lote 1, sem cópia desenhada.
- A leitura deu `unbound: 0` nos 9 componentes e `sem_variavel_lote1=0` nas 19 linhas do lote 1, sem mexer nos conjuntos da TASK-07.
