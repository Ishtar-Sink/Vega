<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `PagerNav` em `src/pager-nav/`, a navegação para o item anterior e o próximo, que mostra só os lados recebidos. O Figma vem no lote da TASK-14.

**Como funciona**

O componente recebe `previous` e `next`, cada um com rótulo e endereço, e sai cedo sem desenhar nada quando nenhum dos dois vem. Com pelo menos um, desenha um `nav` com o nome acessível de `labels.navigation` e um link por lado recebido: o anterior à esquerda, com o chevron para a esquerda, e o próximo à direita, com o chevron para a direita, cada um com a direção ("Anterior", "Próximo") acima do rótulo do destino.

Os textos padrão ficam nas constantes da pasta e são mesclados com `labels`, como no `StatCard`. O próximo usa `margin-inline-start: auto`, então continua à direita quando não há anterior. Os links têm `rel="prev"` e `rel="next"`, alvo mínimo de 44 px, hover e anel de foco; os chevrons são os ícones da Vega, com `aria-hidden`.

O Figma (componente, mapa e retrato) vem no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-13.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/pager-nav/pager-nav.types.ts` | `PagerNavLink`, `PagerNavLabels` e `PagerNavProps` do contrato, com as props nativas do `nav` | RF-12 |
| `src/pager-nav/pager-nav.constants.ts` | `DEFAULT_PAGER_NAV_LABELS` em pt-br | RN-03 |
| `src/pager-nav/pager-nav.tsx`, `PagerNav` | Retorno vazio sem lados, `nav` nomeado, links com chevron, direção e rótulo | RF-12, CT-12, CB-05, RN-01 |
| `src/pager-nav/pager-nav.module.css` | Layout, alvo de 44 px, hover, foco e próximo à direita | RNF-02 |
| `src/pager-nav/pager-nav.test.tsx` | Testes do componente | CT-12, CB-05, RNF-01, RNF-02 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Nome do link formado pela direção e pelo rótulo visíveis ("Anterior TASK-01"). | `aria-label` próprio em cada link. | O nome acessível igual ao texto visível evita divergência entre o que se vê e o que se ouve (WCAG 2.5.3). |
| Sem nenhum lado, `return null`. | Um `nav` vazio. | CB-05 pede nada desenhado, e um `nav` vazio seria um marco sem conteúdo para o leitor de tela. |
| Próximo à direita por `margin-inline-start: auto`. | Um espaço reservado no lugar do anterior ausente. | Mantém a posição sem elemento vazio no DOM e funciona também na quebra de linha. |
| Textos padrão `Anterior e próximo`, `Anterior` e `Próximo`. | Textos do painel, como "Tarefa anterior". | O componente é genérico e não conhece tarefas (RN-01); o painel passa os dele por `labels`. |
| Links simples, sem `onClick` para roteamento. | Prop de clique para roteador do produto. | O contrato da spec tem só `href`; o produto intercepta o clique no próprio `nav` pelas props nativas, como faz hoje com links. |

**Riscos**

- Rótulos longos podem empurrar os dois lados para linhas diferentes; o `flex-wrap` e o `overflow-wrap: anywhere` seguram, e o print a 360 px confere com um título longo.

**Referências**

RF-12, RF-21; CT-12; CB-05; FA-03; RN-01, RN-03; RNF-01, RNF-02, RNF-05.
