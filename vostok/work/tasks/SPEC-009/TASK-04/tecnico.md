<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

O `Tabs` ganha `variant="pill"` e `count` por aba. A parte do Figma (conjunto `Tabs/Tab`, Tabs com 6 abas, `ativa` e pílula) vem no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-04.md`.

**Como funciona**

No código, a variante só acrescenta classes: a lista recebe `pillList` e cada aba recebe `pill`, que trocam a linha de baixo por borda e fundo arredondados. A contagem é um `span` dentro do botão da aba, depois do rótulo, e entra no nome acessível (`Abertas 3`); `count` 0 aparece. O teclado, os painéis e o modo controlado não mudam. Um bloco de movimento reduzido desliga a transição das abas, que só usa os tokens de movimento.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/tabs/tabs.tsx`, `TabItem` e `TabsProps` | `count?: number` e `variant?: 'underline' \| 'pill'`, com JSDoc | RF-25, RN-02 |
| `src/tabs/tabs.tsx`, `Tabs` | Classes `pillList` e `pill`; `span` da contagem | RF-25, CT-25 |
| `src/tabs/tabs.module.css` | `.pillList`, `.pill`, `.count` e movimento reduzido, só com tokens | RF-25, RNF-02, RNF-04 |
| `src/tabs/tabs.test.tsx` | Testes da pílula, contagem, teclado, desenho padrão, axe, tokens e movimento | CT-25, RN-02, RNF-01 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Tipos continuam em `tabs.tsx`. | Criar `tabs.types.ts`. | O plano não cria arquivo nesta tarefa e o componente segue abaixo de 200 linhas; separar os tipos cabe numa mudança própria do Tabs. |
| Contagem dentro do botão, no nome acessível. | `aria-label` à parte ou contagem fora da aba. | O leitor de tela lê "Abertas 3", igual ao que se vê, sem nome diferente do texto visível. |

**Riscos**

- A especificidade de `.pill` precisa vencer a de `.tab` na borda; as duas têm o mesmo peso, e `.pill` vem depois no arquivo.

**Referências**

RF-25; CT-25; RN-02; RNF-01, RNF-02, RNF-04, RNF-05. O Figma desta tarefa vai no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-04.md` (cobre também RF-18, RF-21 e CT-18).
