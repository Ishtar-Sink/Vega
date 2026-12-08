<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Troca, nas dez telas da section "Vostok" do Figma, os 15 componentes locais do piloto pelas instâncias da Vega, deixa só os 5 blocos próprios do Vostok no frame `59:379`, registra a troca em `docs/figma.md` e roda a conferência final do retrato.

**Como funciona**

Primeiro a tarefa lê, nos `tecnico.md` das TASK-01 a TASK-15, os nós e as propriedades que cada componente ganhou no Figma, inclusive o nome do componente de espaço reservado dos slots criado pela TASK-05, registrado em `docs/figma.md`. Uma leitura só de leitura das telas lista cada instância local, com o pai e os textos. A troca segue a tabela do passo 3, tela por tela: cada instância ou grupo local vira a instância da Vega no mesmo lugar, com as propriedades e os slots preenchidos, e só então a peça local é apagada.

Dois blocos que ficam locais mudam de forma para caber nos slots: `Vostok/Spec em andamento` vira o grupo "Em andamento" inteiro, que entra no slot da Sidebar no lugar do espaço reservado, e `Vostok/Cartão de spec em andamento` perde o próprio fundo e a borda, porque passa a ficar dentro do slot do Card. Depois da troca, um script corrige os valores soltos e as sobrescritas de estilo que sobrarem e apaga os componentes locais sem uso.

Por fim, duas leituras de volta são gravadas: a da section, conferida contra a tabela de troca, os componentes esperados por tela e o mapa; e a dos componentes da versão, conferida contra o mapa e o retrato. Diferença nos componentes é defeito da tarefa que os desenhou, e a tarefa para em vez de corrigir.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Figma, section "Vostok" `59:378` | As dez telas usam Sidebar, Topbar, PageHeader, Tabs, DataTable, ProgressBar, DescriptionList, BoardColumn, BoardCard, CountStrip, PagerNav, Card e Button da Vega | RF-22, CT-22, CA-04 |
| Figma, frame `59:379` | Ficam só os 5 blocos próprios; o grupo "Em andamento" e o cartão de spec em andamento são refeitos para os slots | RF-22, RF-19, RF-26, decisão 10 da spec |
| `docs/figma.md` | Seção `## Piloto do Vostok` com a troca e os nós dos que ficam | RF-21, RF-22 |
| `docs/figma-retrato.json` | `gerado_em` com a data da conferência final | RF-21, CT-21 |
| `vostok/work/tasks/SPEC-009/figma/secao-vostok.json` e `conferencia.json` | Leituras de volta da section e dos componentes | CT-21, CT-22, RNF-05 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| D-01: A conferência dos componentes só lê e para em qualquer diferença. | Corrigir o Figma, o mapa ou o retrato aqui. | Cada componente pertence à tarefa que o desenhou; corrigir aqui esconderia o defeito, como na TASK-13 da SPEC-007. |
| D-02: O retrato muda só em `gerado_em`. | Regravar o retrato inteiro com a leitura desta tarefa. | Os componentes não mudam nesta tarefa; a data registra a conferência final sem apagar uma diferença que a conferência acharia. |
| D-03: `Vostok/Spec em andamento` vira um único componente com o grupo inteiro. | Criar um sexto componente local para o grupo; pôr só um item no slot. | O slot recebe uma instância só, e a spec pede exatamente 5 componentes locais; o grupo é o que a Sidebar do painel mostra hoje (decisão 10 da spec). |
| D-04: O menu das seções de configuração vira uma coluna de `Button` com `variant=ghost` e o ativo com `variant=secondary`, com ícone. | Um segundo `Sidebar`; `Tabs`; manter o item local. | O `Sidebar` tem até 8 itens e é o menu da aplicação; o `Tabs` tem até 6 abas; manter o item local deixaria um sexto componente local, contra CT-22. |
| D-05: O botão "Cancelar a spec" passa a usar `variant=danger`. | Deixar a instância com a cor mudada à mão. | O nome da instância registra a falta da variante, que a TASK-01 criou, e CA-04 pede as telas sem override à mão. |
| D-06: Uma tela por chamada de escrita no Figma. | Trocar tudo numa chamada só. | Uma tela que falha é refeita sozinha, sem afetar as outras (regra 5 da `figma-use`). |
| D-07: As leituras de volta ficam em `vostok/work/tasks/SPEC-009/figma/`. | Ler o Figma dentro da Verificação. | A Verificação roda sem o conector; a leitura gravada é o que o comando confere, como na SPEC-007. |

**Riscos**

- O conector do Figma no plano Starter tem limite de chamadas: a troca das dez telas, as correções e as leituras somam dezenas de chamadas. Se o limite parar a tarefa no meio, a próxima rodada retoma pela leitura do passo 2, porque cada tela é trocada inteira numa chamada.
- Um componente da Vega pode não aceitar o conteúdo de uma tela (número de colunas do `DataTable`, abas do `Tabs`); o passo 3 para e aponta a tarefa que o desenhou.
- O nome das propriedades de cada componente vem dos `tecnico.md` das TASK-01 a TASK-15; um registro incompleto faz o passo 1 parar.
- Telas com tamanho fixo podem cortar conteúdo depois da troca; o `screenshot()` de cada tela no passo 6 e o print `vostok-telas-figma.png` mostram isso.

**Referências**

RF-15 a RF-22, RF-25, RF-26, RNF-05, CT-15 a CT-22, CT-26, CA-04, CA-05; decisões 9 e 10 da spec. A TASK-17 está sozinha na onda 3: nenhum arquivo em comum na mesma onda. Ela lê `docs/figma.md` e `docs/figma-retrato.json`, alterados pelas TASK-01 a TASK-15 nas ondas 1 e 2, e reutiliza o componente de espaço reservado dos slots criado pela TASK-05, registrado em `docs/figma.md`.
