<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

O `Button` ganha a variante `danger` e a prop `icon` no código; a parte do Figma (conjunto `Button`, nó `15:133`, e retrato) vem no lote da TASK-14.

**Como funciona**

No código, `danger` é mais um valor da união `ButtonVariant`, com uma classe que pinta texto e borda com `--danger` sobre `--surface` e o fundo `--danger-soft` no hover. Como o botão carregando fica `disabled`, uma regra `.danger[aria-busy='true']` no fim do arquivo devolve o tom de perigo, como já acontece com o primário. A prop `icon` é desenhada antes do rótulo num `span` com `aria-hidden`; com `loading`, o indicador ocupa o lugar do ícone, para o botão não mostrar os dois.

O Figma (variante `danger`, propriedades `icon` e `iconSwap`, leitura de volta e retrato) não é feito nesta tarefa: vem no lote único da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-01.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/button/button.tsx`, `ButtonVariant`, `ButtonProps`, `Button` | Valor `danger`, prop `icon` e troca pelo indicador com `loading` | RF-01, RF-02, RN-02 |
| `src/button/button.module.css` | `.danger`, hover, `.danger[aria-busy='true']` e `.icon` | RF-01, CB-04, RNF-02 |
| `src/button/button.test.tsx` | Testes de perigo, ícone, carregando, padrão e estilos sem literais | CT-01, CT-02, CB-04, RNF-01, RNF-02 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Perigo com texto e borda no tom de perigo, sobre a superfície. | Fundo cheio em `--danger`. | RF-01 pede texto e borda; o fundo cheio competiria com o primário e pede outro token de texto. |
| Ícone num `span` com `aria-hidden`, antes de `children`. | Repassar o ícone sem envoltório. | Qualquer `ReactNode` fica escondido do leitor de tela, mesmo um ícone que não é da Vega (RF-02, [project/accessibility-03]). |
| Com `loading`, o indicador substitui o ícone. | Mostrar os dois. | RF-02 pede o indicador no lugar do ícone; mantém a largura do botão estável. |

**Riscos**

- O comando do print segue o mecanismo da SPEC-007 (build do Vite numa pasta temporária em `node_modules` e Chromium sem tela).

**Referências**

RF-01, RF-02, RF-21; CT-01, CT-02; CB-04; RN-02, RN-04; RNF-01, RNF-02, RNF-05. O Figma desta tarefa (RF-01, RF-02, RF-21) é feito em lote pela TASK-14.
