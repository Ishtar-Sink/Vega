<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

O `ProgressBar` ganha `tone` (`primary` ou `success`) e `size` (`default` ou `compact`), no código; o Figma (conjunto de quatro variantes) vem no lote da TASK-14.

**Como funciona**

No código, as duas props só acrescentam classes: `.success` troca o fundo do preenchimento para `--success`, `.compact` afina a barra para `--space` e, quando há texto do valor, o envoltório ganha `.inline`, que põe barra e texto lado a lado, com a barra ocupando o resto da linha. O cálculo da porcentagem já devolve 0 com `max` 0, então a barra compacta vazia não divide por zero.

O Figma vem no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-02.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/progress-bar/progress-bar.tsx`, `ProgressBarProps`, `ProgressBar` | Props `tone` e `size` e as classes na barra e no envoltório | RF-03, RF-04, RN-02 |
| `src/progress-bar/progress-bar.module.css` | `.success .fill`, `.compact`, `.inline` | RF-03, RF-04, RNF-02 |
| `src/progress-bar/progress-bar.test.tsx` | Testes de tom, compacto, máximo zero, padrão e estilos sem literais | CT-03, CT-04, CB-02, RNF-01, RNF-02 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Tom e formato por classes na barra, sem estilo inline. | Cor passada por variável CSS na prop. | Só tokens nos estilos ([project/code-style-02]) e os dois tons fechados do contrato. |
| No compacto, a barra com a altura de `--space` (4 px). | Metade de `--space`. | 4 px ainda é visível nos dois temas e segue a grade de 4 px. |
| Classe `.inline` no envoltório só quando há texto. | Mudar o envoltório sempre. | Sem texto não há envoltório; a barra compacta sozinha só afina. |
| `className`, `style` e `...rest` continuam na barra. | Movê-los para o envoltório. | Mantém o contrato e os testes existentes (RN-02). |

**Como foi verificado**

Os 21 testes de `src/progress-bar` passam (seis novos, com axe do formato compacto de sucesso), junto com TypeScript, ESLint e Prettier da pasta e a conferência de 200 linhas por arquivo de produção. O print `progresso-tom-compacto-360.png` mostra as cinco barras nos dois temas e foi conferido pelo usuário.

**Riscos**

Nenhum risco novo no código; os do Figma ficam no roteiro.

**Referências**

RF-03, RF-04, RF-21; CT-03, CT-04; CB-02; RN-02; RNF-01, RNF-02, RNF-05. A parte do Figma (RF-21, e o Figma de RF-03 e RF-04) é feita em lote pela TASK-14.
