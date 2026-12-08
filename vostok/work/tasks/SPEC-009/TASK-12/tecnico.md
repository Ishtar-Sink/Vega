<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `CountStrip` em `src/count-strip/`, uma faixa de rótulos com contagem em que cada item pode ser clicável. O componente no Figma vem no lote da TASK-14.

**Como funciona**

O componente desenha uma raiz `div` com `role="group"` e o nome vindo da prop `label`, e dentro dela uma lista com um item por entrada de `items`. Cada item mostra o rótulo e a contagem, formatada com o `Intl` em pt-br pela mesma função do `StatCard`; a contagem zero é desenhada como qualquer outra, sem esconder o item.

Um item com `onSelect` vira um `button` de tipo `button`, com hover e anel de foco; sem `onSelect`, o item é um texto. O que o clique faz (rolar até uma coluna, filtrar) fica com o produto, e a faixa não conhece colunas, raias nem tarefas. A faixa rola na horizontal quando os itens não cabem; fixá-la no topo é escolha do produto.

O Figma não é feito nesta tarefa: o componente simples `CountStrip` (seis itens, cada um com propriedades de visibilidade, rótulo e contagem), a leitura de volta, a linha do mapa e a entrada do retrato vêm no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-12.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/count-strip/count-strip.types.ts` | `CountStripItem` e `CountStripProps` do contrato, com as props nativas do `div` | RF-11 |
| `src/count-strip/count-strip.tsx`, `CountStrip` | Grupo nomeado, lista de itens, botão só com `onSelect`, contagem formatada | RF-11, CT-11, CB-03, RN-01 |
| `src/count-strip/count-strip.module.css` | Faixa, itens, contagem, hover e foco visível | RNF-02 |
| `src/count-strip/count-strip.test.tsx` | Testes do componente | CT-11, CB-03, RNF-01, RNF-02 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Raiz `div` com `role="group"` e lista dentro. | `nav`, como no painel. | Os itens nem sempre navegam: sem `onSelect` são só contagens, e um `nav` anunciaria navegação onde não há. |
| Item clicável como `button`; sem `onSelect`, um `span`. | Todos como botões, desabilitados sem ação. | Botão sem ação vira parada de Tab inútil; o texto mantém a leitura sem prometer interação. |
| Contagem formatada por `defaultFormatValue()` do núcleo de gráficos (`Intl`, pt-br). | `String(count)`. | Números visíveis são formatados com `Intl` ([project/language-06]) e ficam iguais aos do `StatCard`; o contrato da spec não tem prop de formato, então não foi acrescentada. |
| Altura mínima de 32 px (`--s8`) nos itens. | 44 px, como o `CardLink`. | A faixa é uma barra compacta de atalhos; 32 px cumprem o alvo mínimo do WCAG AA (24 px) sem dobrar a altura do piloto. |
| Sem transição no hover. | Transição por tokens de movimento. | A spec limita as transições novas a tabela, cartão do quadro e abas em pílula (RNF-04). |

**Riscos**

- Uma lista de contagens muito longa pode ficar escondida na rolagem horizontal; o print `count-strip-360.png` mostra a faixa a 360 px sem vazar o painel.
- O nome acessível do botão junta rótulo e contagem (`Em execução 3`) pelo espaço entre os dois textos; o teste busca o botão por esse nome e acusa a falta do espaço.

**Referências**

RF-11, RF-21; CT-11; CB-03; RN-01, RN-03; RNF-01, RNF-02, RNF-05. A parte do Figma (RF-21, RNF-05) é feita em lote pela TASK-14.
