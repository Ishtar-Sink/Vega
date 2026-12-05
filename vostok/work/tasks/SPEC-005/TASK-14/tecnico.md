<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Confere o mapa de `docs/figma.md` contra os componentes exportados pelo código e conta os valores sem variável ou estilo no arquivo "Vega" inteiro, corrigindo o mapa quando faltar linha ou houver componente desatualizado.

**Como funciona**

Um script do Figma lê todas as páginas do arquivo e grava o retrato `conferencia.json`: cada conjunto de variantes e cada componente fora de conjunto, com a página, o `id` e a contagem de preenchimentos, traços, raios, paddings, gaps e textos sem variável ou estilo ligado. Ele também conta as sobras da cópia de teste da TASK-13.

A Verificação, em Node, lê os nomes exportados de `src/index.ts` e de `src/prose/index.ts` (sem ToastRegion, só nomes em PascalCase), o lote de cada um nas listas de RF-06 a RF-09 da spec (ícones no lote 4), as pastas de `src/` mudadas desde a aprovação da spec (git log e git status) e a tabela da seção "Componentes" de `docs/figma.md`. Ela compara linha a linha: faltando, sobrando, repetida, lote, nó e estado esperado (desatualizado quando a pasta mudou, CB-04). Por fim, soma o `unbound` dos seis retratos de lote e do retrato do arquivo inteiro.

Quando a Verificação acusa divergência no mapa, os passos corrigem a linha apontada e rodam de novo. Valor solto, retrato de lote faltando ou componente ausente do Figma não se corrigem aqui: a tarefa para e aponta o lote a retomar.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `vostok/work/tasks/SPEC-005/figma/conferencia.json` | Criado com todos os componentes do arquivo e a contagem de valores soltos | Conferência do arquivo inteiro, não só dos lotes (RF-12, CT-08) |
| `docs/figma.md`, seção "Componentes" | Linhas acrescentadas, removidas ou com lote, nó ou estado corrigidos, só quando a conferência apontar | Mapa completo e com o estado de cada componente (RF-16, CT-17, CB-04) |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Lista esperada lida pelo script de `src/index.ts`, `src/prose/index.ts` e da spec | Lista escrita à mão no comando | A lista acompanha o código e não diverge dele |
| Desatualizado = pasta do componente mudada em `src/` desde a aprovação da spec (2026-12-05T11:03:53Z) | Comparar o desenho com o componente renderizado | Regra objetiva e repetível com o git; o código é a fonte de verdade (RN-01) |
| Contagem refeita no arquivo inteiro, além da soma dos retratos dos lotes | Só somar os retratos | Os retratos dos lotes são de antes das telas e do teste; o arquivo inteiro pega mudanças posteriores |
| O nó do conjunto de variantes não entra na contagem, só as variantes e os descendentes | Contar também o contorno padrão do conjunto | O contorno do conjunto é moldura do Figma, não parte do componente |
| Componente ausente do Figma vira linha `faltante` e para a tarefa | Montar o componente aqui | Montar é trabalho do lote; esta tarefa só confere (RN-05) |

**Riscos**

- A contagem de valores soltos dos lotes usa os scripts de cada lote; se algum contar diferente, a leitura do arquivo inteiro desta tarefa é a referência, e um valor acima de zero para a tarefa.
- Um commit em `src/` depois da aprovação marca a pasta inteira como desatualizada, mesmo quando a mudança não afeta o desenho; o estado é conservador de propósito (CB-04).
- O formato do nó na tabela segue o gravado pelos lotes (`12:34` ou `12-34`); a Verificação aceita os dois.

**Referências**

RF-12, RF-16, CT-08, CT-17 e CB-04, com RN-05. Lê `arquivo.json` (TASK-01) e os retratos `componentes-*.json` das TASK-06, 07, 08, 10, 11 e 12. Única tarefa da onda 8, sem arquivo em comum na onda; depende da TASK-13 para a cópia de teste já ter sido apagada.

**Como ficou**

- `figma/conferencia.json` guarda a leitura do arquivo inteiro: 95 raízes (conjuntos de variantes e componentes fora de conjunto), todas na página `0:1`, com `unbound` 0 em cada uma, `unbound` total 0 e `copias_de_teste` 0.
- A Verificação passou na primeira rodada: 95 exportados (19 no lote 1, 10 no lote 2, 21 no lote 3 e 45 ícones no lote 4), 95 linhas no mapa e zero divergências de lote, nó e estado.
- Nenhum componente mudou em `src/` desde a aprovação da spec, por isso todas as linhas estão "em dia"; a tabela de `docs/figma.md` ficou como as tarefas dos lotes a deixaram.
