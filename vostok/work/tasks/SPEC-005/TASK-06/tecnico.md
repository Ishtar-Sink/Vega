<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Monta os 42 ícones de `src/icons` como componentes do Figma, ligados à variável `color/text`, e grava uma linha por ícone no mapa de `docs/figma.md`.

**Como funciona**

Os desenhos saem do código: um comando Node renderiza cada ícone de interface com o `lucide-react` e monta o SVG de cada ícone de visualização com os caminhos de `view-icons.tsx`, sempre a 24 px. No Figma, o `use_figma` importa cada SVG, reescala para o tamanho pedido (16, 20 e 24 px nos de interface, 18 px nos de visualização, como o `viewBox` faz no navegador) e liga cada traço à variável `color/text`, o equivalente do `currentColor`.

Depois, um script de leitura grava o retrato `componentes-icones.json` (nome, nó, tipo, descrição, eixos, variantes, tamanhos e contagem de valores sem variável). A Verificação lê de novo a lista de ícones, a união `size` e o tamanho de 18 px no código e compara com o retrato e com as linhas do mapa; nada é escrito à mão no comando.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Figma, página de componentes, seção "Ícones" | 36 conjuntos `size=16/20/24` e 6 componentes de 18 px | RF-09, CT-14 |
| Figma, descrição de cada ícone | `@ishtar-sink/vega · <Nome>` e `src/icons/` | RF-13 |
| `docs/figma.md`, tabela "Componentes" | 42 linhas `\| <Nome> \| 4 \| <id> \| em dia \|` | RN-05, RF-16 |
| `vostok/work/tasks/SPEC-005/figma/componentes-icones.json` | Retrato lido do Figma | Base da Verificação |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| SVG gerado do próprio código (lucide e `view-icons.tsx`) | Ícones de um plugin ou da comunidade do Figma | O código é a fonte de verdade (RN-01) e o traço fica igual |
| Um SVG de 24 px reescalado para cada tamanho | Gerar o SVG em cada tamanho | Mesmo resultado do `viewBox` no navegador, com um terço do texto no script |
| Conjuntos sem auto layout | Auto layout com padding e gap | A tarefa não depende das variáveis de espaço (TASK-04) e não deixa espaço sem variável |
| Achatar os nós de cada ícone com `figma.flatten` logo depois do `createNodeFromSvg` | Ligar o raio de cada `<rect rx>` a uma variável `radius/*` | O raio do ícone não é token do código; achatado, o `<rect rx>` (CalendarIcon, GridIcon, TableIcon, DayIcon) vira caminho de vetor, sem raio solto, e o traço segue ligado a `color/text` |
| Campo extra `dims` no retrato | Só os campos comuns dos lotes | CT-14 exige conferir 18 px e os três tamanhos; os outros leitores ignoram o campo |

**Riscos**

- O conector pode recusar um script grande: o passo 4 prevê dividir em duas chamadas.
- `createNodeFromSvg` pode criar preenchimento no quadro importado: o script limpa todo preenchimento e a contagem `sem_variavel` acusa o que sobrar.
- `createNodeFromSvg` vira `<rect rx>` em RECTANGLE com raio solto, que a contagem `unbound` acusa: o passo 4 achata os nós de cada ícone, e o passo 5 trata o raio que sobrar.
- Ícones novos no código depois da tarefa: a Verificação lê a lista do código e acusa o ícone faltante (CB-04 fica para a TASK-14).

**Referências**

RF-09, RF-12, RF-13, CT-14, RN-03, RN-05. A tarefa corre sozinha na onda 3; o `docs/figma.md` é alterado depois pelas TASK-07, TASK-08, TASK-10, TASK-11, TASK-12 e TASK-14, em ondas seguintes.

**Como ficou**

- Seção "Ícones" no nó `13:2` da página `0:1`, com os 42 nós de `13:21` a `13:796`; o script do passo 4 coube numa chamada só (16,6 KB) e devolveu `montados=42`.
- A primeira leitura deu `unbound: 4` nos 36 conjuntos: o `combineAsVariants` cria o conjunto com `cornerRadius` 5 nos quatro cantos. A correção zerou o `cornerRadius` dos conjuntos; os componentes de visualização já davam 0.
- O script de leitura do passo 5 rodou com `figma.setCurrentPageAsync` na página `0:1` e `pagina.findAll`, porque o conector não aceita `figma.loadAllPagesAsync`; o retrato é o mesmo, já que os ícones só existem nessa página.
- O print `icones.png` saiu do `get_screenshot` da seção, como o passo 6 pede.
