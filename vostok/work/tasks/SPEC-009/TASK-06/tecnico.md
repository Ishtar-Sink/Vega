<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

O tema ganha `fonts.mono` e `--font-mono` com a pilha mono do sistema. O estilo de texto `mono/sm` do Figma vem no lote da TASK-14.

**Como funciona**

`fonts.mono` entra no objeto `fonts` de `src/theme/tokens.ts` com `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`, e `--font-mono` entra no bloco `:root` comum de `tokens.css`, depois de `--font-body`. O teste que compara o CSS com as escalas do TypeScript já percorre `fonts`, então passa a exigir a variável nova sem mudança no teste antigo. `fonts` já é exportado por `src/theme/index.ts`; o índice do pacote não muda.

O estilo `mono/sm` do Figma vem no lote da TASK-14 (roteiro em `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-06.md`). Ele usa JetBrains Mono Regular, ou IBM Plex Mono ou Fira Mono, se a primeira faltar. O tamanho, a altura de linha e o espaçamento vêm de `body/sm`, com as mesmas variáveis ligadas.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/theme/tokens.ts`, `fonts` | Chave `mono` | RF-13 |
| `src/theme/tokens.css`, `:root` comum | Variável `--font-mono` | RF-13, [project/theme-03] |
| `src/theme/tokens.test.ts` | Teste da pilha mono nos dois arquivos | CT-13 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Pilha mono do sistema, sem arquivo de fonte. | Incluir JetBrains Mono no pacote. | A spec deixa o arquivo de fonte mono fora do escopo e o pacote não ganha peso. |
| Só o tamanho pequeno, `mono/sm`. | Uma escala mono inteira. | O painel usa a fonte mono só nos IDs, em texto pequeno; a spec pede um estilo. |

**Riscos**

- A fonte mono do sistema muda de um computador para outro; o alinhamento em largura fixa se mantém, mas o desenho das letras varia.
- A identidade do ecossistema em `Ishtar-Sink/.github` não cita a fonte mono ([project/theme-08]); levar o token para lá fica fora desta spec.

**Referências**

RF-13; CT-13; RN-02. Só a TASK-16 mexe em `src/index.ts`, no README, no CHANGELOG e no `package.json`.
