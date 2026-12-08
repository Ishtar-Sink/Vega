<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

`FileIcon` e `KanbanIcon` entram em `src/icons/interface-icons.tsx` com `createIcon`, saem por `src/icons/index.ts` e ganham conjuntos de três tamanhos na seção "Ícones" do Figma.

**Como funciona**

Os dois ícones usam `File` e `Kanban` do `lucide-react`, que já é dependência, pelo mesmo `createIcon` dos outros 36. Por isso herdam `aria-hidden`, `focusable="false"`, `currentColor`, traço 2 e os tamanhos 16, 20 e 24. Ficam num grupo novo, `// documentos e quadros`. O `src/index.ts` não muda aqui: a TASK-16 publica os ícones pelo `export * from './icons'`.

O Figma (conjuntos `size=16`, `size=20` e `size=24` na seção "Ícones", o mapa e o retrato) vem no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-07.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/icons/interface-icons.tsx` | `FileIcon` e `KanbanIcon` | RF-14 |
| `src/icons/index.ts` | Reexporta os dois | RF-14 |
| `src/icons/interface-icons.test.tsx` | `ICON_NAMES` com 38 nomes, teste renomeado e teste do índice | CT-14 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| `File` do lucide para `FileIcon`. | `FileText`. | O painel usa o ícone para qualquer documento; as linhas de texto sugerem só documento de texto. |
| `Kanban` do lucide para `KanbanIcon`. | `SquareKanban`. | O quadro com moldura fica mais pesado que os outros ícones de navegação, todos sem moldura. |
| Teste renomeado para `exporta os 38 ícones de interface`. | Manter `exporta os 36 ícones da primeira leva`. | O nome antigo ficaria falso com 38 ícones. |
| Reexportar em `src/icons/index.ts` nesta tarefa. | Deixar a reexportação para a TASK-16. | A TASK-16 só troca o índice do pacote por `export * from './icons'`; sem os dois em `src/icons/index.ts`, eles não sairiam do pacote. |

**Riscos**

- O ícone de quadro tem traços curtos; a 16 px ele pode ficar menos nítido que os outros. O print compara com o ícone de busca.

**Referências**

RF-14, RF-21; CT-14; RN-02; RNF-05. Só a TASK-16 mexe em `src/index.ts`, no README, no CHANGELOG e no `package.json`.
