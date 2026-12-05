<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Grava na coleção "Vega" as variáveis numéricas `radius/*`, `space/*` da escala e `space/*` dos múltiplos extras de `--space`, geradas de `src/theme/tokens.ts` e dos `*.module.css`.

**Como funciona**

Um comando Node lê `radii` e `spacing` de `tokens.ts` e varre os `*.module.css` de `src/` atrás de cada `var(--space)`, com o critério de RF-22: o multiplicador (`* n`), o divisor (`/ d`, que vira `1/d`) ou nenhum (vale 1), inclusive dentro de `min()`, `max()` e de somas com `%` ou `vw`. Os múltiplos fora de `spacing.steps` viram variáveis extras. Com o código de hoje são 43 variáveis: 5 raios, 8 passos e 30 múltiplos, de `space/-2` a `space/220`, com o ponto das frações trocado por `_` (`space/0_25`, `space/-0_15`, `space/8_5`).

A lista é colada sem edição no script do Figma, que acha a coleção "Vega" da TASK-01 só pelo nome (para, se não houver exatamente uma), sem criar coleção nem modo, cria ou atualiza cada variável com o mesmo valor em todos os modos existentes e liga a sintaxe WEB (`var(--radius-md)`, `var(--s4)`, `calc(var(--space) * 0.25)`).

O retrato `variaveis-medida.json` arredonda os números em quatro casas, e a Verificação, que deriva a lista esperada pelo mesmo caminho, compara com tolerância de 0,001 px.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Coleção "Vega" no Figma | Variáveis `radius/*` e `space/*` | RF-03, RF-22, CT-03, CT-21 |
| `vostok/work/tasks/SPEC-005/figma/variaveis-medida.json` | Criado com o retrato das variáveis de medida | Lido pela Verificação e pelas tarefas dos componentes |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Nome do múltiplo com o ponto da fração trocado por `_` (`space/0_25`, `space/-0_15`, `space/8_5`) | `space/0.25` ou nomes descritivos | É o contrato da spec (RF-22): o Figma não aceita ponto no nome de variável |
| Achar a coleção da TASK-01 pelo nome, sem criar coleção nem modo | Criar a coleção se faltar, quem chegasse primeiro na onda | A TASK-03 roda em paralelo; só a TASK-01 cria a coleção, e não há risco de duas coleções "Vega" |
| Levantar os múltiplos por script a cada execução | Lista fixa no detalhamento | Os CSS podem mudar até a execução, e o código é a referência no momento de cada lote |
| Mesmo valor em todos os modos existentes | Só no modo "light" | Raio e espaço não mudam com o tema; o modo "dark", criado pela TASK-01, precisa do valor |
| Escopo padrão (todos os usos) | Restringir a raio, gap ou largura | Os componentes ligam espaço a padding, gap, largura e espessura de traço |
| Comparação com tolerância de 0,001 px | Igualdade exata | O Figma guarda os números em precisão simples |

**Riscos**

- A coleção "Vega" falta ou está duplicada: o script não grava nada, devolve `colecoes_vega` e o passo 4 para.
- Um `calc` com `--space` num formato que a busca não reconhece (como `n * var(--space)`) ficaria de fora; hoje nenhum CSS usa esse formato.

**Referências**

RF-03, RF-22, RNF-02, CT-03, CT-21 e as decisões 10 e 20 da spec. Na onda 2, a TASK-03 divide a coleção "Vega" no Figma (não um arquivo do repositório); cada uma grava o próprio retrato (`variaveis-medida.json` aqui, `variaveis-cor.json` na TASK-03).

**O que foi feito**

A coleção "Vega" (`VariableCollectionId:1:2`) recebeu 43 variáveis numéricas no modo `light`: 5 `radius/*`, 8 `space/*` da escala e 30 múltiplos extras, inclusive frações e negativos como `space/0_25` = 1 e `space/-0_25` = -1. O retrato ficou em `vostok/work/tasks/SPEC-005/figma/variaveis-medida.json`, e a Verificação deu `total=43`, `faltando=0`, `diferentes=0` e `sobrando=0`.
