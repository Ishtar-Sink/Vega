<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Criou o arquivo "Vega" (chave `Arzmo5h6QLuT1Yn2aokL5X`) na equipe Free, com a coleção de variáveis "Vega" só no modo `light`, a divisão de três páginas de FA-03 e cinco seções vazias na página "Produtos". O retrato `arquivo.json` guarda tudo isso para as outras tarefas.

**Como funciona**

O agente achou o plano "Victor Batalha's team" pelo `whoami` e criou o arquivo com `create_new_file`. O Figma criou o arquivo nos rascunhos da equipe e devolveu o link sem o nome no fim (`https://www.figma.com/design/Arzmo5h6QLuT1Yn2aokL5X`).

Um script criou a coleção "Vega" e renomeou o primeiro modo para `light`. A tentativa de criar o modo `dark` falhou com `Limited to 1 modes only`, o que gravou `modes_ok: false`. A criação das páginas parou na quarta, com `The Starter plan only comes with 3 pages`, o que gravou `pages_max: 3`. Por isso as páginas ficaram como `Fundamentos e componentes` (`0:1`), `Telas de exemplo` (`1:3`) e `Produtos` (`1:4`).

A página "Produtos" ganhou as seções Nebula (`1:5`), Atria (`1:6`), Flare (`1:7`), Translunar (`1:8`) e Synestia (`1:9`), de 1440×1024, sem preenchimento. Um script de leitura devolveu o retrato, gravado sem edição em `vostok/work/tasks/SPEC-005/figma/arquivo.json`. A Verificação compara esse retrato com o esperado.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Arquivo "Vega" no Figma | Criado com a coleção "Vega" (`VariableCollectionId:1:2`, modo `light` `1:0`), três páginas e cinco seções | RF-01, RF-15, CT-11, FA-03 |
| `vostok/work/tasks/SPEC-005/figma/arquivo.json` | Criado com o retrato: `fileKey`, `url`, `name`, `team`, `modes_ok: false`, `pages_max: 3`, `collection_id`, `modes`, `pages` e `produtos` | Contrato entre as tarefas |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| O nome do arquivo no retrato vem da resposta do `create_new_file` | Ler `figma.root.name` | A Plugin API devolve `Document`, não o nome do arquivo |
| A Verificação confere a chave no link e o nome "Vega" | Exigir `/Vega` no fim da URL | O Figma devolve o link sem o nome do arquivo |
| O script da Verificação fica numa função chamada logo depois do rótulo `# evidência:` | `node -e` de várias linhas logo depois do rótulo | O `vostok task check` envolve só a primeira linha do comando rotulado, o que quebrava as aspas (ISS-001) |
| Arquivo mantido nos rascunhos da equipe | Mover para um projeto | Decisão do usuário; a chave e o link não mudam |
| Print da página "Produtos" tirado pelo usuário | Captura do `get_screenshot` | A captura do servidor não desenha os rótulos das seções |

**Pontos de atenção**

- Sem modo `dark`, a TASK-03 cria só o modo claro, e a TASK-02 registra a recusa na seção "Tema escuro" de `docs/figma.md`.
- As tarefas dos lotes montam na página cujo nome contém "Componentes", que aqui é `Fundamentos e componentes`.
- As outras tarefas com `node -e` de várias linhas na Verificação precisam do mesmo ajuste da função antes da execução (ISS-001).

**Referências**

RF-01, RF-15, CT-11, FA-01, FA-02 e FA-03, e a coleção "Vega" de "Contratos e interfaces". Tarefa única da onda 1.
