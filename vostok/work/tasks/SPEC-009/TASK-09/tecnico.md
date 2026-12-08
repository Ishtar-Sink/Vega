<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `DescriptionList` em `src/description-list/`, uma lista de pares de rótulo e valor num `dl` nativo. O componente no Figma vem no lote da TASK-14.

**Como funciona**

O componente recebe os itens, cada um com o rótulo em texto e o valor em texto ou elemento, e desenha um `dl` com uma `div` por item, contendo o `dt` e o `dd`. A `div` em volta do par é aceita pelo HTML dentro do `dl` e permite desenhar cada par numa linha, com a borda embaixo.

A linha é uma grade de duas colunas: o rótulo numa coluna fixa de 28 unidades de espaço (112 px), esmaecido, e o valor no resto, que quebra o texto longo. Tudo usa tokens; não há texto padrão, porque os rótulos e os valores vêm do produto.

O Figma não é feito nesta tarefa: o componente, o mapa e o retrato vêm no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-09.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/description-list/description-list.types.ts` | `DescriptionListItem` e `DescriptionListProps`, com as props nativas do `dl` | RF-08 |
| `src/description-list/description-list.tsx`, `DescriptionList` | `dl` com um par `dt`/`dd` por item, agrupado numa `div` | RF-08 |
| `src/description-list/description-list.module.css` | Grade de rótulo e valor, borda entre as linhas, só tokens | RF-08, RNF-02 |
| `src/description-list/description-list.test.tsx` | Testes de estrutura, conteúdo rico, axe e CSS | CT-08, RNF-01 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Cada par dentro de uma `div` no `dl`. | `dt` e `dd` soltos com a grade no `dl`. | A `div` permite a borda por linha e o agrupamento que o leitor de tela e o teste conferem. |
| Coluna do rótulo fixa em `calc(var(--space) * 28)`. | Proporção `2fr 3fr`. | A largura fixa alinha os rótulos entre listas e pode ter a mesma variável no Figma (`space/28`), onde o auto-layout não divide por proporção. |
| Chave da linha pelo índice e pelo rótulo. | Um `id` obrigatório por item. | O contrato da spec não tem `id`; a lista é estática e o índice com o rótulo basta. |
| Sem texto padrão. | Um texto de vazio. | Os rótulos e os valores vêm sempre do produto; uma lista sem itens não tem o que anunciar (RN-03 vale só para texto do componente). |

**Riscos**

- Um rótulo maior que 112 px quebra em duas linhas; o print `description-list-360.png` confere a leitura a 360 px.

**Referências**

RF-08; CT-08; RN-01, RN-03; RNF-01, RNF-02. A parte do Figma (RF-21, RNF-05) é feita em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-09.md`.
