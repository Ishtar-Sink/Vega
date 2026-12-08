<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `BoardCard` em `src/board-card/`, um cartão de quadro com identificador, linha auxiliar, título e fatos, que vira link com `href`. O conjunto no Figma vem no lote da TASK-14.

**Como funciona**

O componente desenha uma raiz `div` com o visual de cartão (borda, raio, fundo e sombra pelos tokens) e, dentro dela, o conteúdo: a linha do topo com o identificador e a linha auxiliar, o título e a lista de fatos. Com `href`, o conteúdo inteiro fica dentro de um único `a`, então o cartão todo é um alvo só, com o nome acessível formado pelo texto dele; sem `href`, o mesmo conteúdo fica num `div`. As partes opcionais só aparecem quando recebidas.

O hover do link muda a cor da borda da raiz por `:has(.link:hover)`, com transição pelos tokens de movimento, e o bloco de `prefers-reduced-motion` desliga a transição. O foco visível é um contorno no próprio link, com o raio herdado do cartão.

O conjunto `BoardCard` no Figma (seção `Lote 6`, 3 estados e 7 propriedades), o mapa e o retrato vêm no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-11.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/board-card/board-card.types.ts` | `BoardCardProps` do contrato, com as props nativas do `div` | RF-10 |
| `src/board-card/board-card.tsx`, `BoardCard` | Linha do topo, título, fatos e link opcional em volta do conteúdo | RF-10, CT-10, RN-01 |
| `src/board-card/board-card.module.css` | Cartão, link, foco visível, hover da borda e movimento reduzido | RNF-02, RNF-04 |
| `src/board-card/board-card.test.tsx` | Testes do componente | CT-10, RNF-01, RNF-02, RNF-04 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Raiz `div` com o conteúdo dentro de um `a` quando há `href`. | Trocar a raiz entre `a` e `div` pelo `href`. | O tipo das props nativas e do `ref` fica um só (`div`), sem união de elementos; o cartão continua um alvo único, como o `CardLink`. |
| Hover pela borda da raiz com `:has(.link:hover)`. | Pôr o visual do cartão no próprio `a`. | O cartão sem link fica com o mesmo visual, sem duplicar regras entre `a` e `div`. |
| Fatos numa lista `ul`, separados por um ponto decorativo com texto alternativo vazio no CSS. | Juntar os fatos num texto com " · ". | Cada fato é um item para o leitor de tela, e o separador não é texto visível do componente que precise de prop (RN-03). |
| Identificador na fonte do corpo, na cor primária. | Usar `--font-mono`. | A fonte mono é criada pela TASK-06, da mesma onda e sem dependência entre as duas; o produto aplica a mono no uso se quiser. |
| Sem títulos (`h2`, `h3`) dentro do cartão. | Título como cabeçalho. | O nível do cabeçalho depende da página do produto; um `p` não quebra a hierarquia de quem usa. |

**Riscos**

- O `:has()` não é aplicado pelo jsdom; o teste confere a regra no CSS e o print `board-card-360.png` confere no navegador.

**Referências**

RF-10; CT-10; RN-01, RN-03; RNF-01, RNF-02, RNF-04. A parte do Figma (RF-21, RNF-05) é feita em lote pela TASK-14.
