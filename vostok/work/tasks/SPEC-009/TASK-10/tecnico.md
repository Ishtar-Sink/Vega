<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `BoardColumn` em `src/board-column/`, a coluna genérica de um quadro com título, ponto de tom, contagem opcional, cartões e texto de vazio (a montagem no Figma, em conjunto de sete variantes, vem no lote da TASK-14).

**Como funciona**

O componente desenha uma `section` nomeada pelo título (`aria-labelledby` com um id do `useId`), então cada coluna vira uma região que o leitor de tela anuncia pelo nome. O cabeçalho tem o ponto de tom, escondido do leitor de tela, o título e, só quando `count` é informado, a contagem numa pílula; o zero aparece.

Os cartões chegam como `children` e ficam numa pilha com espaço entre eles. Sem filhos que desenhem algo (`Children.toArray` vazio, o que descarta `null` e `false`), aparece o texto de vazio, com o padrão "Nenhuma", trocável por `labels.empty`. O tom padrão é `neutral`, com o ponto na cor `--text-faint`; os demais usam a cor do tom, sempre ao lado do título, que é a pista principal (RN-04).

O Figma não é feito nesta tarefa: o conjunto `BoardColumn` (variante `tone` de sete valores, propriedades `título`, `contagem` e `vazio`), a leitura de volta, a linha do mapa e a entrada do retrato vêm no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-10.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/board-column/board-column.types.ts` | `BoardColumnProps` com a união de `tone` por extenso, `BoardColumnLabels` e `BoardColumnTone` | RF-09 |
| `src/board-column/board-column.constants.ts` | Tom padrão `neutral` e o texto "Nenhuma" | RN-03, FA-02 |
| `src/board-column/board-column.tsx`, `BoardColumn` | Região nomeada pelo título, ponto, contagem opcional, cartões e vazio | RF-09, RN-04 |
| `src/board-column/board-column.module.css` | Coluna, ponto por tom, pílula da contagem e vazio, só tokens | RF-09, RNF-02 |
| `src/board-column/board-column.test.tsx` | Testes de título, contagem, cartões, vazio, tons, axe e CSS | CT-09, RNF-01 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Título num `span` que nomeia a `section` pelo `aria-labelledby`. | Um `h3` fixo. | Um nível de título fixo quebra a hierarquia de quem usa a coluna noutra página; a região nomeada já dá a navegação. |
| Cartões direto como `children`, numa `div`. | Uma lista `ul` com `li` em volta de cada filho. | O componente não sabe o que são os filhos; quem quiser lista passa a lista. |
| Vazio decidido por `Children.toArray(children).length`. | Conferir só `children === undefined`. | `null` e `false` vindos de condição no uso também contam como coluna vazia. |
| Ponto neutro em `--text-faint`. | `--border-strong`. | `--text-faint` tem contraste de 3:1, testado nos dois temas, para um indicador que não é texto. |
| União de `tone` escrita por extenso na prop, com `BoardColumnTone` derivado dela. | Um tipo `BoardColumnTone` declarado antes e usado na prop. | O contrato da spec traz a união na prop; quem lê o tipo vê os sete valores, os mesmos que as variantes do Figma terão no lote da TASK-14. |

**Riscos**

- Um tom novo no código sem a variante no Figma deixaria o conjunto para trás; a TASK-14 compara as variantes com a lista dos sete tons.
- A troca do componente local do piloto pela coluna (TASK-17) recebe uma coluna com fundo, e não só o cabeçalho; a TASK-17 ajusta o frame da raia.

**Referências**

RF-09, RF-21; CT-09; FA-02; RN-01, RN-03, RN-04; RNF-01, RNF-02, RNF-05. A parte do Figma (RF-21, RNF-05) é feita em lote pela TASK-14.
