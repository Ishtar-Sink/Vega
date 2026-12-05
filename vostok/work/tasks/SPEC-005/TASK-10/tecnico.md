<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Monta no arquivo "Vega" os dez componentes do lote 2 como conjuntos de variantes com o eixo `state`, ligados às variáveis e aos estilos, e acrescenta as linhas deles no mapa de `docs/figma.md`.

**Como funciona**

O trabalho acontece no Figma, pelo `use_figma`. Cada componente é montado a partir do JSX e do CSS da pasta, com uma tabela de tradução de `var(--...)` para variáveis e estilos, e com instâncias de Button, IconButton, TextField e dos ícones já montados nas tarefas anteriores. A ordem de montagem põe antes os componentes que outros do lote usam: TimeField e Calendar antes de DateField, DateTimeField e PeriodField, e ColorPicker antes de ColorField.

Os eixos foram levantados no detalhamento: nenhum componente do lote tem união de `variant`, `tone` ou `size`, então o único eixo é `state`, com `error` nos sete que têm a prop `error` (MoneyField a herda de `TextFieldProps`). São 47 variantes.

No fim, um script de leitura grava o retrato do lote em `vostok/work/tasks/SPEC-005/figma/componentes-lote2.json`. A Verificação compara o retrato com a lista literal de eixos, confere no código que as uniões e as props ainda são as levantadas, conta os valores soltos e confere as linhas do mapa.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Arquivo "Vega" no Figma, página de componentes | Seção `Lote 2` com os dez conjuntos de variantes e a descrição de cada um | RF-07, RF-10, RF-11, RF-12, RF-13 |
| `vostok/work/tasks/SPEC-005/figma/componentes-lote2.json` | Retrato do lote, lido do Figma | Base da Verificação (CT-07, CT-12) |
| `docs/figma.md`, tabela "Componentes" | Dez linhas novas, com o lote 2, o node-id e "em dia" | Mapa do componente para o nó (RF-16, pedido pelo plano) |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Só o eixo `state` nos dez componentes | Eixos para `mode` do Calendar e `placement` do PeriodField | RF-10 conta só `variant`, `tone` e `size`; o resto fica no valor padrão, como pede o risco "componentes pesados" da spec |
| MoneyField com o valor `error` | Seguir só a lista de RF-11, que não cita o MoneyField entre os com erro | O MoneyField herda `error` de `TextFieldProps`, e o CT-07 pede `error` em todo componente com a prop; o código é a fonte (RN-01) |
| Lista de eixos literal, conferida contra o código pelo script | Derivar os eixos só por script | As uniões têm formatos diferentes (inline, tipo nomeado, herança); a lista literal com a fonte é revisável, e o script acusa `codigo_divergente` se o código mudar |
| Ícones e componentes internos como instâncias | Desenhar cópias | Uma mudança no Button ou num ícone se propaga para o lote 2 |

**Riscos**

- O retrato pode ficar diferente do formato esperado se o script de leitura for mudado; o passo 6 manda gravar a saída sem edição.
- A tarefa corre na mesma onda da TASK-08 e da TASK-12, que também acrescentam linhas em `docs/figma.md`; o Coordenador grava essas edições em sequência.
- Um componente desenhado diferente do renderizado; coberto pela comparação com `get_screenshot` em cada componente e pelo print da seção.

**Referências**

RF-07, RF-10, RF-11, RF-12, RF-13, CT-07 e CT-12; RN-01, RN-03, RN-04 e CB-02. Arquivo em comum com a TASK-08 e a TASK-12, da mesma onda: `docs/figma.md`.

**Como ficou**

- Seção "Lote 2" no nó `23:65` da página `0:1`, com TimeField `23:99`, Calendar `23:509`, ColorPicker `24:267`, ColorField `25:374`, DateField `25:938`, DateTimeField `25:1025`, PeriodField `25:1511`, MoneyField `27:188`, Autocomplete `27:222` e TagField `27:296`.
- ColorField, DateField e PeriodField têm a propriedade booleana `aberto`, que mostra o diálogo ou o popover com instâncias de ColorPicker, Calendar e Button.
- DateTimeField usa instâncias de DateField e TimeField no mesmo estado; no erro, a mensagem do TimeField fica oculta para aparecer uma só.
- MoneyField é uma instância do TextField com rótulo "VALOR" e valor "R$ 1.250,00", no estado correspondente.
- Limitação do ColorPicker: a roda mostra só o matiz, num gradiente angular. O Figma força opacidade 1 nas paradas de gradiente ligadas a variável, então a camada radial que clareia até o centro não pôde ser feita sem valor solto.
- A leitura do passo 6 deu `unbound: 0` nos 10 conjuntos.
