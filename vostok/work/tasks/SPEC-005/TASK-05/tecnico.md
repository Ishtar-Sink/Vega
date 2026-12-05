<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Cria no arquivo "Vega" os 40 estilos de texto da matriz de RF-04 e os estilos de efeito `shadow-sm`, `shadow-md` e `shadow-lg`, gerados de `src/theme/tokens.ts`.

**Como funciona**

Um comando Node lê `tokens.ts` e monta a lista: cinco grupos (`display`, `display-semibold`, `display-extrabold`, `body`, `body-strong`) vezes os oito tamanhos de `fontSizes`, com a família tirada do primeiro nome de `fonts.display` ou `fonts.body`, e as camadas das três sombras de `light`, quebradas em deslocamento, desfoque, espalhamento e cor.

O script do Figma confere primeiro se cada família e peso existe entre as fontes disponíveis, comparando o nome do estilo sem espaços, e devolve erro antes de criar qualquer coisa se faltar algum (CB-05). Com as fontes, cria ou atualiza os estilos de texto, com a altura de linha em porcentagem, e os estilos de efeito, com uma sombra projetada por camada.

O retrato `estilos.json` traz o peso deduzido do nome do estilo da fonte e a altura de linha como proporção, e a Verificação compara com a lista derivada de `tokens.ts`, com as camadas das sombras comparadas sem depender da ordem.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Estilos de texto do arquivo "Vega" | 40 estilos `<grupo>/<tamanho>` | RF-04, CT-04 |
| Estilos de efeito do arquivo "Vega" | `shadow-sm`, `shadow-md` e `shadow-lg` | RF-05, CT-04, CB-01 |
| `vostok/work/tasks/SPEC-005/figma/estilos.json` | Criado com o retrato dos estilos | Lido pela Verificação e pelas tarefas dos componentes |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Achar o estilo da fonte pelo nome normalizado (`Semi Bold` e `SemiBold` viram `semibold`) | Nome fixo do estilo | Outfit e Inter usam grafias diferentes no Figma |
| Altura de linha em porcentagem (110% e 160%) | Em pixels por tamanho | Segue `lineHeights` como proporção, igual ao CSS |
| Peso 400 no grupo `body` vindo da RF-04 | Acrescentar um peso normal em `fontWeights` | A tarefa não muda código (RN-01); a matriz da spec define o peso |
| Sombras como estilos de efeito, uma sombra projetada por camada | Variáveis de cor para as sombras | O Figma não tem variável para sombra com várias camadas (CB-01) |
| Comparação das camadas sem ordem | Comparar na ordem do CSS | A ordem das camadas no Figma pode ser a inversa da do CSS, sem mudar o desenho |
| Parar antes de criar qualquer estilo quando falta fonte | Criar com uma fonte substituta | CB-05 manda parar e avisar |

**Riscos**

- Outfit ou um dos pesos não aparece entre as fontes do Figma: o passo 4 devolve o erro e a tarefa para (CB-05).
- O desfoque do Figma difere do `blur` do CSS: os dois usam o mesmo raio de desfoque, e a comparação visual fica para os lotes de componentes.

**Referências**

RF-04, RF-05, CT-04, CB-01, CB-05 e as decisões 12 e 19 da spec. Na onda 2, nenhuma outra tarefa cria estilos; as TASK-03 e 04 trabalham na coleção de variáveis e a TASK-02 nos documentos, sem arquivo em comum.

**O que foi feito**

O arquivo recebeu 40 estilos de texto, em cinco grupos (`display`, `display-semibold`, `display-extrabold`, `body` e `body-strong`, cada um de `xs` a `xxxl`), e 3 estilos de efeito (`shadow-sm`, `shadow-md` e `shadow-lg`). A checagem de fontes não achou nenhuma ausente. O retrato ficou em `vostok/work/tasks/SPEC-005/figma/estilos.json`, e a Verificação deu `estilos_texto=40/40`, `estilos_sombra=3/3` e nenhuma diferença.
