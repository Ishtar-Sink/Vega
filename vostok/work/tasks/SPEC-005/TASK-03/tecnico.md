<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Grava na coleção de variáveis "Vega", criada pela TASK-01, as 56 variáveis de cor geradas de `src/theme/tokens.ts`, com o valor escuro quando a coleção tem o modo "dark".

**Como funciona**

Um comando Node lê `tokens.ts` e imprime a lista das variáveis com nome, valor claro, valor escuro e sintaxe CSS. Essa lista é colada sem edição no script do Figma, para que nenhum valor seja digitado à mão (RN-01).

O script do Figma acha a coleção "Vega" só pelo nome (para, se não houver exatamente uma), sem criar coleção nem modo; cria ou atualiza cada variável no "light" e, se o modo existir, no "dark", e liga a sintaxe WEB (`var(--text-muted)`) para que a leitura de um desenho aponte o token do código.

Um script de leitura grava o retrato `variaveis-cor.json`, e a Verificação compara esse retrato com a lista derivada de `tokens.ts` pelo próprio script.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Coleção "Vega" no Figma | 30 `color/*`, 6 `gradient/*` e 20 `item-palette/*`, com valor no "dark" quando o modo existe | RF-02, RF-20, RF-21, CT-02, CT-19, CT-20 |
| `vostok/work/tasks/SPEC-005/figma/variaveis-cor.json` | Criado com o retrato das variáveis de cor | Lido pela Verificação e pelas tarefas dos componentes |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Nome `color/<chave em kebab-case>`, com dígito separado por hífen (`color/elevation-1`) | `color/elevation1` | Espelha `--elevation-1` de `tokens.css` (RNF-02, [project/naming-convention-10]) |
| Sombras fora das variáveis | Variável de cor para a cor da sombra | O Figma não tem variável de sombra com várias camadas; elas viram estilos de efeito na TASK-05 (CB-01) |
| Gradiente e paleta repetem o claro no "dark" | Deixar o valor padrão do modo novo | RF-21 manda repetir o claro |
| Sintaxe WEB nas `color/*` | Sem sintaxe de código | Ajuda o caminho de volta a citar o token do código; gradiente e paleta não têm variável CSS própria |
| Escopo padrão (todos os usos) | Restringir por preenchimento, traço ou texto | Os componentes ligam a mesma cor a preenchimento, traço e texto |
| Achar a coleção da TASK-01 pelo nome, sem criar coleção nem modo | Criar a coleção se faltar, quem chegasse primeiro na onda | A TASK-04 roda em paralelo; só a TASK-01 cria a coleção, e não há risco de duas coleções "Vega" |
| Valores em hex minúsculo no retrato, com alfa só abaixo de 1 | Cor em ponto flutuante | Compara direto com `tokens.ts` sem tolerância |

**Riscos**

- A coleção "Vega" falta ou está duplicada: o script não grava nada, devolve `colecoes_vega` e o passo 4 para.
- Os modos da coleção não batem com `modes_ok` do retrato da TASK-01: o passo 4 para.

**Referências**

RF-02, RF-20, RF-21, RNF-01, RNF-02, CT-02, CT-19, CT-20, CB-01, FA-01 e as decisões 10, 16 e 17 da spec. Na onda 2, a TASK-04 divide a coleção "Vega" no Figma (não um arquivo do repositório); cada uma grava o próprio retrato (`variaveis-cor.json` aqui, `variaveis-medida.json` na TASK-04).

**O que foi feito**

A coleção "Vega" (`VariableCollectionId:1:2`) recebeu 56 variáveis de cor no modo `light`: 30 `color/*`, 6 `gradient/*` e 20 `item-palette/*`, com os valores de `src/theme/tokens.ts`. Nenhum modo `dark` foi criado, porque `modes_ok` é `false`. O retrato ficou em `vostok/work/tasks/SPEC-005/figma/variaveis-cor.json`, e a Verificação deu `total=56`, `faltando=0`, `diferentes=0`, `sobrando=0` e `sombras_como_variavel=0`.
