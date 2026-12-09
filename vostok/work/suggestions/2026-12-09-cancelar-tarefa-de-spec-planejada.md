---
type: feature
issue: 35
title: "[harness-feature] Cancelar uma tarefa de uma spec planejada, com o motivo"
created_at: 2026-12-09T00:22:14Z
---

## Versão

- vostok 0.15.1
- Linux 6.18.33.2-microsoft-standard-WSL2
- Ferramenta do agente: claude-code

## Problema ou necessidade

Depois que o plano é aprovado e a spec fica `planned`, não dá para tirar uma tarefa da spec. O `vostok task` não tem subcomando de cancelar ou remover tarefa. O `adjust-plan` só vale antes de o plano ser aprovado, e o `adjust-spec` só até a spec ficar `approved`. O `adjust-task` muda o conteúdo da tarefa, mas não a tira da spec.

Isso trava a spec quando parte das tarefas fica impossível por um motivo externo e duradouro. Exemplos: um serviço de terceiros fora do ar por semanas, o limite de chamadas de um conector esgotado até o mês seguinte ou uma decisão de produto que tira uma parte do escopo. As tarefas que restam nunca chegam a `done`, a spec nunca fica `implemented`, e o `finalize-spec` não gera os documentos finais das tarefas já entregues.

Hoje há duas saídas, e as duas são ruins:
- Esperar, com a spec aberta por tempo indeterminado.
- Cancelar a spec inteira com o `cancel-spec`. Ela é arquivada sem documentos finais, inclusive das tarefas concluídas e já commitadas.

## Recurso proposto

Um subcomando `vostok task cancel <SPEC_ID> <TASK_ID ...> --motivo "<texto do usuário>"`, usado por uma skill (nova ou dentro de `adjust-task`). Ele só roda a pedido do usuário, nunca sob o aval de condução.

1. Aceita tarefas em qualquer status menos `done`. Numa tarefa `in_progress`, mostra os arquivos do rollback, como o `vostok spec cancel` faz, e só os desfaz com a confirmação do usuário.
2. Marca as tarefas com um status `cancelled` e grava o motivo e a data no `estado.yml` e no `registro.md`.
3. Recusa o cancelamento quando outra tarefa não cancelada depende da tarefa cancelada. A mensagem lista as dependentes, para o usuário cancelá-las juntas ou ajustar as dependências antes.
4. Os IDs da spec cobertos só pelas tarefas canceladas passam a ser "não cobertos por cancelamento". O `vostok task status` e a validação da cobertura mostram esses IDs, mas eles não impedem a spec de chegar a `implemented`.
5. A spec chega a `implemented` quando todas as tarefas não canceladas estão `done`. O `finalize-spec` lista, nos documentos finais, as tarefas canceladas, o motivo e os IDs que ficaram sem entrega.
6. Um passo opcional cria uma spec em rascunho com o escopo cancelado, já com o texto das tarefas canceladas como insumo, para retomar depois.

## Exemplo de uso

```bash
vostok task cancel SPEC-001 TASK-07 TASK-08 TASK-09 --motivo "Serviço externo indisponível até o mês que vem; o escopo vai para uma spec nova"
```

Saída esperada:

```
Tarefas de SPEC-001 canceladas: TASK-07, TASK-08, TASK-09 (status 'cancelled').
IDs sem entrega por cancelamento: RF-21, RF-22, CT-21, CT-22.
Tarefas não canceladas e não concluídas: nenhuma. A spec pode seguir para implemented.
```

No `vostok task status SPEC-001`, as tarefas aparecem com o status `cancelled`, e a onda delas é considerada fechada.

## Alternativas consideradas

- **Cancelar a spec inteira (`cancel-spec`):** perde os documentos finais das tarefas já entregues.
- **Esperar com a spec aberta:** a spec e o aval ficam pendurados por tempo indeterminado e bloqueiam o fechamento do que já está pronto.
- **Esvaziar a tarefa com o `adjust-task`:** troca os passos por algo vazio só para fechar a tarefa. Os critérios e a cobertura dos IDs deixam de ser verdade, e o registro fica enganoso.
- **Editar o `estado.yml` à mão:** a tarefa fica com uma edição manual sem registro, e o status `done` passa a mentir.
