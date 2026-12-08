<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

O `StatCard` ganha `highlight`, com fundo `--primary-soft` e borda `--primary`, no código; o conjunto de duas variantes no Figma vem no lote da TASK-14.

**Como funciona**

No código, a prop opcional `highlight` acrescenta a classe `.highlight` à raiz, que troca só o fundo e a cor da borda. Os textos continuam com `--text` e `--text-muted`, que já passam no contraste sobre o fundo `*Soft` ([project/theme-06]), e nenhuma cor de estado entra no cartão.

O Figma (conjunto `highlight` com as variantes `false` e `true`, mapa e retrato) não é feito aqui: vem no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-03.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/stat-card/stat-card.types.ts`, `StatCardProps` | `highlight?: boolean` com JSDoc | RF-05, RN-02 |
| `src/stat-card/stat-card.tsx`, `StatCard` | Classe `highlight` na raiz | RF-05 |
| `src/stat-card/stat-card.module.css` | `.highlight` com fundo e borda primários | RF-05, RNF-02 |
| `src/stat-card/stat-card.test.tsx` | Testes do destaque, do padrão, do axe e dos estilos sem literais | CT-05, RNF-01, RNF-02 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Fundo `--primary-soft` e borda `--primary`. | Fundo `--primary` cheio com texto `--primary-on`. | RF-05 pede fundo e borda no tom; o fundo cheio trocaria as cores do texto e do `Sparkline`, que o teste de cores do texto recusa. |
| O texto não muda de cor no destaque. | Rótulo em `--primary`. | O cartão não depende só do matiz e mantém o teste `colors text only with text tokens`. |

**Como foi verificado**

Os 18 testes de `src/stat-card` passam (destaque, padrão, axe em destaque, texto só com tokens de texto e estilos sem literais), junto com TypeScript, ESLint e Prettier da pasta e a conferência de 200 linhas. O print `cartao-destaque-360.png` foi conferido pelo usuário.

**Riscos**

Nenhum risco novo no código; os do Figma ficam no roteiro.

**Referências**

RF-05, RF-21; CT-05; RN-02; RNF-01, RNF-02, RNF-05. A parte do Figma (RF-21) é feita em lote pela TASK-14.
