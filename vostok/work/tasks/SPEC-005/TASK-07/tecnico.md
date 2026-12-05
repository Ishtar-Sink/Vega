<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Monta no Figma os 10 componentes de ações e campos do lote 1 como conjuntos de variantes com o produto completo dos eixos e o eixo `state`, e grava as linhas deles em `docs/figma.md`.

**Como funciona**

Os eixos de cada componente foram levantados no código no detalhamento: as uniões de `variant` e `size` em `*.types.ts` e `*.tsx`, mais o eixo `state` de RF-11, com `loading` só no Button (prop `loading`) e `error` nos campos com prop `error`. A tabela do passo 6 traz cada valor com a fonte, e o desenho de cada variante sai do `*.module.css` do componente, traduzido por uma tabela fixa de CSS para variáveis e estilos do Figma.

Cada conjunto é montado numa chamada `use_figma` que começa com um script de apoio (ligar tinta, espaço, raio, estilo de texto, sombra, instância de ícone e anel de foco). Depois, um script de leitura grava o retrato `componentes-lote1a.json`, e a Verificação compara o retrato com a lista levantada, conferindo antes que cada união ainda está escrita igual no arquivo-fonte.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Figma, seção "Lote 1 · Ações e campos" | 10 conjuntos de variantes, 100 variantes | RF-06, RF-10, RF-11, CT-05, CT-06, CT-07 |
| Figma, descrição de cada conjunto | `@ishtar-sink/vega · <Nome>` e `src/<pasta>/` | RF-13 |
| `docs/figma.md`, tabela "Componentes" | 10 linhas do lote 1 | RF-16 |
| `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json` | Retrato lido do Figma | Base da Verificação e da TASK-08 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Lista literal dos eixos, com a fonte e a conferência `fonte_divergente` | Extrair as uniões por expressão regular no comando | As uniões estão em formatos diferentes (tipo nomeado, inline, herdado); o literal conferido contra a fonte não diverge sem aviso |
| `tone` de `MenuItem` e de `RadioOption` fora dos eixos | Eixo `tone` no MenuButton e no RadioGroup | RF-10 fala das props do componente; esses tons são de cada item |
| `checked`, menu aberto e texto como propriedades booleanas e de texto | Eixo `checked` | RF-10 limita os eixos a `variant`, `tone`, `size` e `state`; um eixo a mais faria a Verificação falhar |
| Estado sem regra no CSS repete a `default` | Inventar o visual do estado | O código é a fonte de verdade (RN-01) |
| `color-mix` como tintas sobrepostas com opacidade | Cor solta calculada | Mantém toda cor ligada a variável (RF-12) e o resultado visual igual |
| Maiúsculas escritas no próprio texto | `textCase` no nó | Mudar caixa ou espaçamento solta o estilo de texto |

**Riscos**

- Falta de uma variável ou estilo das tarefas anteriores: o script de apoio para com `variável ausente` ou `estilo ausente`.
- O anel de foco é um retângulo à parte, sem o `outline-offset` exato em cantos arredondados: diferença visual pequena, aceita pelo risco "não bate pixel a pixel" da spec.
- Uma união mudar no código antes da execução: `fonte_divergente` acusa e a lista do passo 6 precisa ser levantada de novo.

**Referências**

RF-06, RF-10, RF-11, RF-13, CT-05, CT-06, CT-07, CB-02, RN-03, RN-04. A tarefa corre sozinha na onda 4. O `docs/figma.md` é alterado na onda 5 pelas TASK-08, TASK-10 e TASK-12, que o Coordenador executa em sequência.

**Como ficou**

- Seção "Lote 1 · Ações e campos" no nó `15:2` da página `0:1`, com os conjuntos Button `15:133` (50 variantes), IconButton `16:28`, MenuButton `16:82`, TextField `17:42`, SelectField `17:76`, TextAreaField `17:100`, Checkbox `18:44`, Switch `18:78`, RadioGroup `18:190` e SegmentedField `18:239`.
- Propriedades além dos eixos: texto `label` no Button, booleana `aberto` no MenuButton (mostra o menu com Editar e Excluir), `ajuda` no TextField e `checked` no Checkbox e no Switch (camadas "marcado" e "ligado").
- O `combineAsVariants` posiciona as variantes pela largura de cada uma e elas se sobrepunham; as variantes foram redistribuídas numa grade uniforme, com 32 px entre colunas e linhas.
- O `setBoundVariableForPaint` descarta a opacidade da tinta: o hover do success (22%) foi refeito com a opacidade aplicada depois da ligação.
- A leitura do passo 7 deu `unbound: 0` nos 10 conjuntos, sem ajuste.
