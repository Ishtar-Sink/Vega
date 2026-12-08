<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria o `DataTable` em `src/data-table/`, uma tabela genérica com colunas declaradas, linha-link acessível e conteúdo de vazio. O Figma vem no lote da TASK-14 (roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-08.md`).

**Como funciona**

O componente recebe as colunas (cabeçalho, função da célula, alinhamento e largura) e as linhas, com a chave de cada linha vinda de `rowKey`, e desenha uma `table` nativa dentro de um envoltório `div` com `role="region"`, `tabIndex=0` e `aria-labelledby` apontando para a legenda, com `overflow-x: auto`: quando a tabela não cabe, ela rola para o lado e o envoltório recebe foco e nome. A legenda fica só para leitor de tela, o cabeçalho usa `th scope="col"` e, sem linhas, o corpo vira uma célula única com o conteúdo de `empty`, cujo padrão é "Nenhum item.".

Com `rowHref`, o conteúdo da primeira coluna vai dentro de uma âncora, e o `::after` dela cobre a linha inteira, que tem `position: relative`. Os elementos interativos das demais células ganham `position: relative` e `z-index` e ficam acima dessa área, então o clique num botão não navega. O foco do link desenha o contorno no `::after`, em volta da linha. O hover da linha troca o fundo com a transição dos tokens de movimento, desligada com movimento reduzido.

O Figma (componente `DataTable` na seção `Lote 6`, mapa e retrato) vem no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-08.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/data-table/data-table.types.ts` | `DataTableColumn<T>` e `DataTableProps<T>` do contrato, com as props nativas da `table` | RF-06, RF-07 |
| `src/data-table/data-table.constants.ts` | Texto padrão do vazio | RN-03, FA-01 |
| `src/data-table/data-table.tsx`, `DataTable` | Legenda, cabeçalho, linhas por chave, link da primeira coluna e vazio | RF-06, RF-07, CB-01 |
| `src/data-table/data-table.module.css` | Células por token, área do link, células interativas acima dela, hover e movimento reduzido | RF-07, RNF-02, RNF-04 |
| `src/data-table/data-table.test.tsx` | Testes de estrutura, link, botão na linha, vazio, axe e CSS | CT-06, CT-07, CB-01, RNF-01 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| `table` dentro de um envoltório rolável (`region` com foco e nome); as props nativas e o `ref` vão para a `table`. | A `table` como única raiz, sem rolagem. | Sem envoltório, a tabela estourava a largura em 360 px (recusa do print EV-02), e o axe exige foco na região rolável. As células quebram o texto só entre palavras, sem cortar no meio. |
| Legenda escondida da tela e lida por leitor de tela. | Legenda visível ou uma prop nova para escolher. | As tabelas do piloto não mostram legenda, o título fica no cartão ou na seção; uma prop nova sairia do contrato da spec. |
| Link numa âncora da primeira coluna com `::after` cobrindo a linha. | `onClick` na `tr`. | A linha clicável sem link não é alcançável pelo teclado nem anunciada; é a decisão de RF-07 e do risco da spec. |
| Primeira célula como `td`. | `th scope="row"`. | A primeira coluna nem sempre identifica a linha; o componente não supõe isso. |
| Vazio numa célula com `colSpan` igual ao número de colunas, com o cabeçalho mantido. | Trocar a tabela inteira pelo conteúdo de vazio. | Mantém a estrutura e o nome da tabela para quem usa leitor de tela (FA-01). |

**Riscos**

- `position: relative` na `tr` depende do layout de tabela do navegador; o print `data-table-360.png` confere no Chromium que o contorno de foco cobre a linha inteira.
- O jsdom não calcula sobreposição: o teste de clique no botão comprova a árvore (botão fora do link) e o teste de CSS comprova a pilha; o print confere o desenho.
- O envoltório rolável tem `tabIndex=0` e uma regra do ESLint desligada na linha, com o motivo (`scrollable-region-focusable` do axe); quem usa a tabela ganha uma parada de Tab a mais.
- Um elemento interativo na primeira coluna ficaria dentro do link; o JSDoc de `rowHref` proíbe, como RF-07.

**Referências**

RF-06, RF-07, RF-21; CT-06, CT-07; CB-01; FA-01; RN-01, RN-03; RNF-01, RNF-02, RNF-04, RNF-05.
