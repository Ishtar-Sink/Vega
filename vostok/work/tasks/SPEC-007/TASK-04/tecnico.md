<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria na coleção "Vega" do Figma as variáveis `chart/1` a `chart/8` com os valores de `light` e registra os valores escuros provisórios na seção "Tema escuro" de `docs/figma.md`.

**Como funciona**

Um comando Node lê `src/theme/tokens.ts` e imprime a lista das oito variáveis com o nome, o valor claro e a sintaxe CSS. A lista é colada sem edição no script do Figma, para que nenhum valor seja digitado à mão. O script acha a coleção "Vega" pelo nome, confere que ela tem só o modo "light", cria ou atualiza cada `chart/N`, liga a sintaxe WEB `var(--chart-N)` e restringe o escopo a preenchimento e traço.

Um script de leitura grava o retrato `variaveis-chart.json` com toda variável que tem `chart` no nome. Outro comando Node gera de `tokens.ts` a tabela clara e escura que entra em `docs/figma.md`, no lugar do texto "Recusado" da SPEC-005.

A Verificação deriva os valores esperados de `tokens.ts` e compara com o retrato e com a tabela do documento, sem nenhum valor fixo no script.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Coleção "Vega" no Figma | Oito variáveis `chart/N`, tipo cor, modo "light", sintaxe WEB e escopo de preenchimento e traço | RF-22, CT-20, decisão 5 |
| `vostok/work/tasks/SPEC-007/figma/variaveis-chart.json` | Criado com o retrato das variáveis de gráfico | Lido pela Verificação e pelas tarefas dos componentes (TASK-05 em diante) |
| `docs/figma.md`, seção "## Tema escuro" | Texto que explica o modo único e a tabela `Variável`, `Claro`, `Escuro (provisório)` | RF-22, RN-06, decisão 27 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Nome `chart/N`, grupo próprio | `color/chart-n`, junto das cores do tema | A spec nomeia `chart/1` a `chart/8`; a TASK-05 em diante traduz `var(--chart-N)` para `chart/N` |
| Escopo `FRAME_FILL`, `SHAPE_FILL` e `STROKE_COLOR` | Todos os usos, como as `color/*` | O texto dos gráficos nunca usa a cor da série (RNF-08); o seletor do Figma não oferece a cor de série para texto |
| Parar se a coleção tiver outro modo além de "light" | Criar o modo "dark" ou gravar só no primeiro modo | O plano Free aceita um modo (decisão 27); um modo inesperado muda o que o documento afirma |
| Tabela gerada de `tokens.ts` e colada sem edição | Digitar os 16 valores | Evita erro de cópia; a Verificação confere de novo contra o código |
| Valores no documento em maiúsculas, como em `tokens.ts` | Minúsculas, como no CSS | O documento cita o código-fonte; a Verificação compara sem diferenciar maiúsculas |
| Retrato com toda variável que tem `chart` no nome | Só as oito esperadas | Uma variável criada com nome errado aparece como `sobrando` |

**O que foi feito**

As variáveis `chart/1` a `chart/8` estão na coleção "Vega", no modo "light", com os IDs `VariableID:44:334` a `VariableID:44:341`. Cada uma aponta para `var(--chart-N)` e só aceita preenchimento e traço. A seção "Tema escuro" de `docs/figma.md` registra a paleta escura provisória, e a diff mostra mudanças só depois de `## Tema escuro`, com as três seções de sempre.

**Como foi verificado**

A Verificação leu de volta pelo conector e imprimiu `colecao=Vega`, `modos=light`, `total=8`, `faltando=0`, `diferentes=0`, `sobrando=0`, `sintaxe_errada=0`, `escopo_errado=0`, `doc_faltando=0`, `doc_diferentes=0` e `doc_provisorio=sim`. A evidência manual do print foi retirada a pedido do usuário (ajuste 1), e a leitura de volta pelo conector vale como conferência.

**Riscos**

- A coleção "Vega" falta, está duplicada ou ganhou um segundo modo: o script não grava nada e o passo 3 para.
- O conector do Figma muda a forma de `codeSyntax` ou `scopes`: a Verificação acusa `sintaxe_errada` ou `escopo_errado`, e o passo 4 é ajustado só no que a skill `figma-use` exigir.
- A conferência das variáveis é a leitura de volta pelo conector, comparada com `src/theme/tokens.ts`; não há print do painel, que o conector não tira.

**Referências**

RF-22, CT-20, RN-06 e as decisões 5 e 27 da spec; RF-01 e RF-02 pelos valores. Na onda 2, a TASK-02 (`src/theme/`) e a TASK-03 (`src/chart-core/`) não mudam `docs/figma.md` nem o Figma. Na onda 3, a TASK-05 e a TASK-06 mudam a tabela "## Componentes" de `docs/figma.md`, que esta tarefa não toca.
