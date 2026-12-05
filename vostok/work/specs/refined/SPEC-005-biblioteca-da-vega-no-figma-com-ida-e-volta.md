---
id: SPEC-005
title: "Biblioteca da Vega no Figma, com ida e volta"
status: implemented
author: "Victor Batalha"
created_at: 2026-12-05T10:41:32Z
updated_at: 2026-12-05T15:05:11Z
tags: []
type: feature
source: "draft/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md"
refined_at: 2026-12-05T10:50:36Z
adjustments: 7
adjusted_at: 2026-12-05T11:40:08Z
content_hash: ab1fffa6800f8c4d85bdce08075c991be3fa9876d8ebbe9c850155b23ea5dcd1
approved_disk: [docs/figma.md=ausente, README.md=existe]
approved_at: 2026-12-05T11:40:15Z
approved_hash: ab1fffa6800f8c4d85bdce08075c991be3fa9876d8ebbe9c850155b23ea5dcd1
status_history: 2026-12-05T11:03:53Z approved; 2026-12-05T11:33:42Z planned; 2026-12-05T11:39:22Z refined; 2026-12-05T11:40:16Z planned; 2026-12-05T15:05:11Z implemented
autonomy:
  desde: approved
  ate: implemented
  motivo: "aprovado /conduct-spec"
  data: 2026-12-05T11:18:33Z
  regra: f45b6ba68ef83d3ac5a3f82689673d67a657f344b3a5c1929dac3f70dc7f907b
  revogado: null
changed_ids: []
---

# Biblioteca da Vega no Figma, com ida e volta - Especificação Refinada

Um arquivo "Vega" no Figma, no plano Free, com os tokens do tema claro (e do escuro, se o plano aceitar dois modos), os componentes da Vega em quatro lotes, telas de exemplo e uma página para as telas dos produtos. A spec também define o caminho de volta: um desenho no Figma vira uma spec em rascunho para implementar no repositório.

## Objetivo

Hoje não há como planejar telas nem mudanças de componente sem escrever código. A spec entrega no Figma todos os componentes da Vega, ligados aos tokens do tema, para desenhar telas e propor mudanças. Ela também define como um desenho feito no Figma vira trabalho no repositório.

## Escopo

### Dentro do escopo

- Arquivo de Design novo "Vega", na equipe Free "Victor Batalha's team".
- Variáveis do Figma com as cores, os raios e o espaço de `src/theme/tokens.ts`, no tema claro.
- Tema escuro como segundo modo da coleção, se a checagem do plano mostrar que o Free aceita dois modos.
- Estilos de texto com a tipografia da Vega (Outfit e Inter, tamanhos e pesos de `src/theme/tokens.ts`) e estilos de efeito com as sombras.
- Os componentes de `src/`, em quatro lotes, como componentes do Figma com variantes que espelham as props.
- Uma página de telas de exemplo montadas só com os componentes do arquivo.
- Uma página vazia, organizada por produto, para as telas dos produtos do ecossistema.
- O caminho de volta: do link de um desenho no Figma até uma spec em rascunho no repositório.
- O documento `docs/figma.md`, com o link do arquivo, o mapa de cada componente para o nó do Figma e o passo a passo do caminho de volta.

### Fora do escopo

- Tema escuro no Figma, se o plano Free recusar o segundo modo nas variáveis.
- Publicar o arquivo como biblioteca para outros arquivos: o plano Free não publica.
- Code Connect: só existe nos planos Organization e Enterprise.
- Animações e os tokens de movimento (`motion`), que não têm equivalente nas variáveis do Figma.
- Mudar qualquer componente ou token no código. Uma mudança desenhada no Figma vira uma spec própria.
- Desenhar as telas reais dos produtos: a spec entrega a página vazia para elas.

## Requisitos funcionais

| ID | Requisito |
|---|---|
| RF-01 | O sistema deve criar, na equipe "Victor Batalha's team", um arquivo de Design chamado "Vega". |
| RF-02 | O arquivo deve ter uma coleção de variáveis "Vega" com uma variável de cor para cada chave de `light` em `src/theme/tokens.ts`, exceto as sombras. |
| RF-03 | O arquivo deve ter variáveis numéricas para os raios (`radii`) e para os passos de espaço (`spacing.steps` vezes 4 px). |
| RF-22 | O arquivo deve ter uma variável de espaço para cada múltiplo de `--space` usado nos `*.module.css` de `src/` fora de `spacing.steps`, inclusive frações e negativos, com o ponto da fração trocado por `_` porque o Figma não aceita ponto no nome de variável (ex.: `space/0_25`, `space/0_5`, `space/7`, `space/-1`), levantados por busca de `var(--space)` nos CSS: cada ocorrência de `var(--space) * n` vale o múltiplo `n`, `var(--space) / d` vale `1/d` (ex.: `/ 4` vira `space/0_25` e `/ -4` vira `space/-0_25`) e `var(--space)` sozinho vale 1, inclusive dentro de `min()`, `max()` e de somas com `%` ou `vw`. |
| RF-04 | O arquivo deve ter 40 estilos de texto, um por tamanho de `fontSizes` em cada grupo: `display/<tamanho>` em Outfit (`fonts.display`) peso 700, `display-semibold/<tamanho>` em Outfit peso 600 e `display-extrabold/<tamanho>` em Outfit peso 800, os três com altura `lineHeights.tight`; `body/<tamanho>` em Inter (`fonts.body`) peso 400 e altura `lineHeights.relaxed`; `body-strong/<tamanho>` em Inter peso 600 e altura `lineHeights.relaxed`. |
| RF-05 | O arquivo deve ter estilos de efeito `shadow-sm`, `shadow-md` e `shadow-lg` com os valores de `light`. |
| RF-06 | O lote 1 deve trazer como componentes do Figma: Button, IconButton, MenuButton, TextField, SelectField, TextAreaField, Checkbox, Switch, RadioGroup, SegmentedField, Card, PageHeader, Toolbar, Tabs, Badge, Callout, Toast, Dialog e ConfirmDialog. |
| RF-07 | O lote 2 deve trazer: Autocomplete, TagField, ColorField, ColorPicker, Calendar, DateField, TimeField, DateTimeField, PeriodField e MoneyField. |
| RF-08 | O lote 3 deve trazer: EmptyState, ErrorState, LoadingState, Skeleton, ProgressBar, Disclosure, Accordion, BottomSheet, AppShell, Topbar, Sidebar, BottomNav, FocusHeader, FormGrid, FormActions, CardLink, CardButton, ViewSwitcher, BrandLogo, ItemSwatch e Prose. |
| RF-09 | O lote 4 deve trazer: Timer, Countdown, ConnectionStatus e os ícones de `src/icons`. Cada ícone de `interface-icons.tsx` é um conjunto de variantes com `size=16`, `size=20` e `size=24`; cada ícone de `view-icons.tsx` é um componente simples no tamanho padrão de 18 px. |
| RF-10 | Cada componente com prop de variação (`variant`, `tone`, `size`) deve ser um conjunto de variantes no Figma, com uma variante para cada combinação dos valores das uniões de tipos no código (produto completo dos eixos; ex.: Button com `variant` × `size` × `state`). |
| RF-11 | Os componentes interativos (Button, IconButton, MenuButton, TextField, SelectField, TextAreaField, Checkbox, Switch, RadioGroup, SegmentedField, Tabs, Autocomplete, TagField, ColorField, ColorPicker, Calendar, DateField, TimeField, DateTimeField, PeriodField, MoneyField, Disclosure, Accordion, CardLink, CardButton e ViewSwitcher) devem ter o eixo `state` com os valores `default`, `hover`, `focus` e `disabled`; Button e FormActions acrescentam `loading` (prop `loading`), e TextField, SelectField, TextAreaField, RadioGroup, SegmentedField, Autocomplete, TagField, ColorField, DateField, TimeField e DateTimeField acrescentam `error` (prop `error`). |
| RF-12 | Cada cor, raio, espaço e texto de um componente no Figma deve usar uma variável ou um estilo do arquivo, nunca um valor solto. |
| RF-13 | A descrição de cada componente no Figma deve citar o caminho de import do pacote, o nome exportado e a pasta em `src/`; Prose usa o subcaminho `@ishtar-sink/vega/prose`. |
| RF-14 | O arquivo deve ter uma página "Telas de exemplo" com uma tela de formulário e uma tela de listagem, montadas só com instâncias dos componentes do arquivo. |
| RF-15 | O arquivo deve ter uma página "Produtos", com uma seção vazia para cada produto da tabela de nomes de `Ishtar-Sink/.github` `docs/identidade-ecossistema.md`, exceto a Vega: Nebula, Atria, Flare, Translunar e Synestia. |
| RF-16 | O sistema deve criar `docs/figma.md` com o link do arquivo e uma tabela que liga cada componente ao nó dele no Figma. |
| RF-17 | O `docs/figma.md` deve descrever o caminho de volta: o link de um frame, a leitura do desenho pelo agente e a criação de uma spec em rascunho. |
| RF-18 | No caminho de volta, a spec em rascunho deve citar o link do frame, os componentes da Vega usados e o que difere do código: componente novo, variante nova ou token novo. |
| RF-19 | O `README.md` deve ganhar uma seção "Figma" que aponta para `docs/figma.md`. |
| RF-20 | O arquivo deve ter uma variável de cor para cada parada de `gradients` e de `itemPalette` em `src/theme/tokens.ts`, usadas por BrandLogo e ItemSwatch. |
| RF-21 | Se o plano aceitar um segundo modo, a coleção "Vega" deve ter o modo "dark", com o valor de `dark` em `src/theme/tokens.ts` para cada variável de cor que tem par em `light`; as variáveis `gradient/*` e `item-palette/*` repetem no modo "dark" o valor do claro. |

## Requisitos não funcionais

| ID | Requisito | Como verificar |
|---|---|---|
| RNF-01 | Os valores das variáveis de cor são iguais aos de `light` em `src/theme/tokens.ts`. | Ler as variáveis com `use_figma` e comparar com `tokens.ts`: zero diferenças. |
| RNF-02 | Os nomes das variáveis seguem os tokens em `kebab-case`, agrupados por tipo (ex.: `color/text-muted`, `radius/md`, `space/4`). | Listar as variáveis com `use_figma` e conferir que cada nome corresponde a uma chave de `tokens.ts`. |
| RNF-03 | Os componentes lidos no Figma não têm cor, raio nem espaço sem variável ligada. | Script de leitura com `use_figma` que conta as propriedades sem variável ligada: resultado 0. |
| RNF-04 | O arquivo cabe nos limites do plano Free. | O Figma aceita criar todas as páginas e coleções sem pedir upgrade. |

## Regras de negócio

| ID | Regra |
|---|---|
| RN-01 | O código é a fonte de verdade: os valores do Figma vêm de `src/theme/tokens.ts` e dos componentes em `src/`, nunca o contrário (DEC-001). |
| RN-02 | Uma mudança desenhada no Figma nunca altera o código diretamente: ela vira uma spec em rascunho, que segue o fluxo normal. |
| RN-03 | O nome do componente no Figma é o mesmo nome exportado no código (ex.: `IconButton`). |
| RN-04 | O nome de uma variante no Figma é o valor da prop no código (ex.: `variant=primary`). |
| RN-05 | Um componente exportado por `src/index.ts` ou por `@ishtar-sink/vega/prose` que não está no Figma é listado como faltante no `docs/figma.md`; ToastRegion, que é só o contêiner dos avisos, não entra no Figma nem conta como faltante. Cada ícone exportado tem linha própria no mapa, no lote 4. |

## Fluxos

### Fluxo principal

1. O agente cria o arquivo "Vega" na equipe Free.
2. O agente confere se o plano aceita um segundo modo na coleção de variáveis e quantas páginas o arquivo pode ter, e define a divisão das páginas.
3. O agente cria as variáveis de cor, raio e espaço e os estilos de texto e de efeito a partir de `src/theme/tokens.ts`.
4. O agente monta o lote 1 de componentes, com variantes e variáveis ligadas.
5. O agente monta as telas de exemplo com o lote 1.
6. O agente cria a página "Produtos", com uma seção vazia por produto.
7. O agente grava `docs/figma.md` com o link do arquivo e o mapa dos componentes.
8. O agente monta os lotes 2, 3 e 4 e atualiza o mapa a cada lote.

### Fluxos alternativos

- FA-01 (desvia no passo 2): o plano aceita o segundo modo. No passo 3, o agente cria também o modo "dark" com os valores de `dark` (RF-21). Se o plano recusar, a entrega segue só com o claro e o escuro fica fora do escopo.
- FA-02 (desvia no passo 1): o plano Free recusa um arquivo novo por limite de arquivos da equipe. O agente para e pergunta qual arquivo existente usar ou se você libera espaço.
- FA-03 (desvia no passo 2): o plano limita o número de páginas. Fundamentos e componentes dividem uma página, e as telas de exemplo e a de produtos ficam nas páginas restantes.
- FA-04 (caminho de volta): você manda o link de um frame. O agente lê o desenho com `get_design_context` e `get_screenshot`, compara com os componentes de `src/` e cria uma spec em rascunho com o link, os componentes usados e as diferenças.

## Casos de borda

| ID | Situação | Comportamento esperado | Requisitos |
|---|---|---|---|
| CB-01 | Um token de `light` não tem tipo de variável no Figma, como a sombra com mais de uma camada. | O token vira estilo de efeito, não variável. | RF-02, RF-05 |
| CB-02 | Um componente não tem prop de variação. | Ele vira um componente simples, sem conjunto de variantes. | RF-10 |
| CB-03 | Um frame do caminho de volta usa um elemento que não é instância de um componente do arquivo. | A spec em rascunho lista o elemento como candidato a componente novo. | RF-18 |
| CB-04 | Um componente muda no código depois de entrar no Figma. | O `docs/figma.md` marca o componente como desatualizado até um lote atualizá-lo. | RF-16 |
| CB-05 | A fonte Outfit ou Inter não está disponível no Figma. | O agente para e avisa antes de criar os estilos de texto. | RF-04 |

## Contratos e interfaces

Nomes das variáveis no Figma, coleção "Vega", modo "light":

```text
color/<token em kebab-case>   ex.: color/bg, color/text-muted, color/primary-soft
radius/<chave de radii>       ex.: radius/sm, radius/md, radius/pill
space/<passo>                 ex.: space/1 = 4, space/4 = 16, space/10 = 40
space/<múltiplo extra>        ex.: space/0_25 = 1, space/0_5 = 2, space/7 = 28, space/-1 = -4 (ponto da fração vira _)
gradient/<nome>-start|end     ex.: gradient/brand-start, gradient/calm-end
item-palette/<n>-start|end    ex.: item-palette/1-start, item-palette/1-end
```

Descrição de cada componente no Figma:

```text
<caminho de import> · <NomeExportado>
src/<pasta>/
```

O caminho de import é `@ishtar-sink/vega`, salvo o Prose, que usa `@ishtar-sink/vega/prose`.

Estilos de texto: `display/<tamanho>`, `display-semibold/<tamanho>`, `display-extrabold/<tamanho>`, `body/<tamanho>` e `body-strong/<tamanho>`, com `<tamanho>` igual à chave de `fontSizes` (ex.: `display/xxl`, `body/md`).

Estrutura de `docs/figma.md`:

```markdown
# Vega no Figma

Arquivo: <link do arquivo "Vega">

## Componentes

| Componente | Lote | Nó no Figma | Estado |
|---|---|---|---|
| Button | 1 | <node-id> | em dia |

## Do Figma para o código

1. Copie o link do frame (botão direito › Copiar link).
2. Envie o link no chat pedindo para criar uma spec a partir do desenho.
3. O agente lê o frame, compara com os componentes e abre a spec em rascunho.
```

## Componentes afetados

| Caminho | Ação | Motivo |
|---|---|---|
| `docs/figma.md` | criar | Link do arquivo, mapa dos componentes e passo a passo do caminho de volta. |
| `README.md` | alterar | Seção "Figma" apontando para `docs/figma.md` (RF-19). |

## Premissas e dependências

- O conector do Figma da sessão tem `create_new_file`, `use_figma`, `get_design_context`, `get_screenshot` e `get_metadata` liberados.
- A equipe "Victor Batalha's team" está no plano Free.
- `src/theme/tokens.ts` e as props dos componentes em `src/` são a referência de valores e variantes no momento de cada lote.
- As fontes Outfit e Inter estão disponíveis no Figma, que as oferece pelo Google Fonts.

## Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| O plano Free limita páginas, arquivos ou modos de variável. | médio | Conferir os limites na primeira tarefa e seguir os fluxos alternativos FA-02 e FA-03. |
| Componentes com muitas variantes (Button, Card, Badge) ficam pesados no Figma. | baixo | Variantes só para props de variação e estados; o resto vira propriedade booleana ou de texto. |
| O Figma fica atrás do código quando um componente muda. | médio | O `docs/figma.md` marca componentes desatualizados (CB-04). |
| O desenho no Figma não bate pixel a pixel com o componente renderizado. | baixo | Comparar o print do Figma com o componente renderizado em cada lote. |

## Casos de teste

| ID | Cenário | Passos | Resultado esperado | Requisitos |
|---|---|---|---|---|
| CT-01 | Arquivo criado | Abrir o link gravado em `docs/figma.md`. | O arquivo "Vega" abre na equipe "Victor Batalha's team". | RF-01, RF-16 |
| CT-02 | Variáveis de cor | Ler a coleção "Vega" com `use_figma` e comparar com `light` de `tokens.ts`. | Uma variável por chave de cor, com o mesmo valor; zero diferenças. | RF-02 |
| CT-03 | Raios e espaço | Ler as variáveis `radius/*` e `space/*`. | Os valores batem com `radii` e com `spacing.steps` vezes 4. | RF-03 |
| CT-21 | Espaços fora da escala | Buscar os múltiplos de `var(--space)` nos `*.module.css` de `src/`, com o critério de RF-22 (`* n`, `/ d` como `1/d`, inclusive dentro de `min()`, `max()` e de somas), e comparar com as variáveis `space/*`. | Todo múltiplo usado tem variável com o valor `múltiplo × 4`. | RF-22 |
| CT-04 | Estilos de texto e efeito | Listar os estilos do arquivo com `use_figma` e comparar com a matriz de RF-04. | Há os 40 estilos de texto com família, peso e altura de linha de RF-04 e os três estilos de sombra. | RF-04, RF-05 |
| CT-05 | Lote 1 completo | Listar os componentes do arquivo e comparar com a lista do lote 1. | Os 19 componentes do lote 1 existem com o nome exportado. | RF-06, RN-03 |
| CT-06 | Variantes de Button | Ler as variantes do conjunto Button. | Há uma variante para cada combinação de `ButtonVariant` × `size` × `state` (5 × 2 × 5 = 50), com o nome `prop=valor`. | RF-10, RN-04 |
| CT-07 | Estados | Ler, com `use_figma`, o eixo `state` de cada componente da lista de RF-11. | Todos têm `default`, `hover`, `focus` e `disabled`; Button e FormActions têm `loading`; os componentes com prop `error` têm `error`. | RF-11 |
| CT-08 | Sem valor solto | Rodar o script de leitura que conta cores, raios e espaços sem variável ligada. | O resultado é 0. | RF-12 |
| CT-09 | Descrição do componente | Ler a descrição de três componentes do lote 1. | Cada descrição cita `@ishtar-sink/vega`, o nome exportado e a pasta em `src/`. | RF-13 |
| CT-10 | Telas de exemplo | Tirar print da página "Telas de exemplo" com `get_screenshot` e listar os nós. | Há uma tela de formulário e uma de listagem, e todo elemento é instância de um componente do arquivo. | RF-14 |
| CT-11 | Página de produtos | Listar as seções da página "Produtos". | Há as seções vazias Nebula, Atria, Flare, Translunar e Synestia. | RF-15 |
| CT-12 | Lote 2 | Listar os componentes depois do lote 2. | Os 10 componentes do lote 2 existem com o nome exportado. | RF-07 |
| CT-13 | Lote 3 | Listar os componentes depois do lote 3. | Os 21 componentes do lote 3 existem com o nome exportado. | RF-08 |
| CT-14 | Lote 4 | Listar os componentes depois do lote 4. | Timer, Countdown e ConnectionStatus existem; cada ícone de interface tem as variantes `size=16`, `20` e `24`; cada ícone de visualização tem 18 px. | RF-09 |
| CT-15 | Caminho de volta documentado | Ler `docs/figma.md`. | Há a seção "Do Figma para o código" com os três passos. | RF-17 |
| CT-16 | Caminho de volta na prática | Duplicar o frame de formulário das telas de exemplo, alterar um botão à mão na cópia e enviar o link da cópia. Depois do teste, apagar a cópia e a spec em rascunho gerada. | A spec em rascunho gerada cita o link, os componentes usados e a diferença no botão; o frame original fica intacto. | RF-18, RN-02 |
| CT-17 | Mapa completo | Comparar a tabela de `docs/figma.md` com os componentes exportados por `src/index.ts` e por `@ishtar-sink/vega/prose`, sem ToastRegion. | Todo componente aparece na tabela, com lote, nó e estado, e cada ícone tem linha própria. | RF-16, RN-05 |
| CT-18 | Seção Figma no README | Ler `README.md`. | Há a seção "Figma" com o link para `docs/figma.md`. | RF-19 |
| CT-19 | Variáveis dos gradientes | Ler as variáveis `gradient/*` e `item-palette/*` e comparar com `gradients` e `itemPalette` de `tokens.ts`. | Uma variável por parada, com o mesmo valor; BrandLogo e ItemSwatch usam essas variáveis. | RF-20 |
| CT-20 | Modo escuro | Se o plano aceitou o segundo modo, ler o modo "dark" da coleção "Vega" e comparar com `dark` de `tokens.ts`, sem as variáveis `gradient/*` e `item-palette/*`; se recusou, conferir que `docs/figma.md` registra a recusa. | Com o modo, zero diferenças; sem o modo, a recusa registrada. | RF-21 |

## Critérios de aceite

- [ ] CA-01: O arquivo "Vega" existe na equipe Free, e o link dele está em `docs/figma.md` (RF-01, RF-16).
- [ ] CA-02: As variáveis e os estilos do arquivo batem com `src/theme/tokens.ts` no tema claro, com zero diferenças (RF-02, RF-03, RF-04, RF-05, RF-20).
- [ ] CA-11: Todo múltiplo de `--space` usado nos CSS de `src/` tem variável de espaço no Figma (RF-22).
- [ ] CA-03: Os componentes dos quatro lotes existem com o nome exportado e uma variante por valor de cada prop de variação (RF-06, RF-07, RF-08, RF-09, RF-10).
- [ ] CA-04: Os componentes da lista de RF-11 têm o eixo `state` com os valores definidos ali (RF-11).
- [ ] CA-05: Nenhum componente do arquivo tem cor, raio ou espaço sem variável ligada (RF-12).
- [ ] CA-06: A descrição de cada componente cita o pacote, o nome exportado e a pasta em `src/` (RF-13).
- [ ] CA-07: As páginas "Telas de exemplo" e "Produtos" existem, e as telas de exemplo usam só instâncias do arquivo (RF-14, RF-15).
- [ ] CA-08: Um link de frame enviado no chat gera uma spec em rascunho com o link, os componentes usados e as diferenças (RF-17, RF-18).
- [ ] CA-09: O `README.md` tem a seção "Figma" apontando para `docs/figma.md` (RF-19).
- [ ] CA-10: Se o plano aceita dois modos, o modo "dark" bate com `dark` de `tokens.ts`; se não aceita, a recusa está registrada em `docs/figma.md` (RF-21).

## Referências

| Tipo | Referência | Uso |
|---|---|---|
| arquivo | `src/theme/tokens.ts` | Cores dos temas claro e escuro, raios, espaço, tamanhos e pesos de fonte e sombras. |
| arquivo | `src/index.ts` | Nomes exportados dos componentes. |
| arquivo | `src/button/button.tsx` | Props de variação (`variant`, `size`, `loading`) como exemplo das variantes. |
| arquivo | `src/card/card.tsx`, `src/callout/callout.types.ts`, `src/toast/toast.tsx` | Uniões de `tone` que viram variantes. |
| arquivo | `README.md` | Grupos de componentes e seção que vai apontar para o Figma. |
| memória | DEC-001 | O código é a fonte de verdade da identidade visual. |
| documentação | Índice de skills do Figma (`figma-generate-library`, `figma-use`, `figma-design-to-code`, `figma-create-new-file`) | Ordem de construção da biblioteca e leitura de um desenho para código. |

## O que mudou

| # | Assunto | Estado no Original | Estado Refinado |
|---|---|---|---|
| 1 | Destino no Figma | Não definido. | Arquivo novo "Vega" na equipe Free. |
| 2 | Entrega | "Todos os componentes". | Tokens e lote 1 primeiro, depois os lotes 2, 3 e 4. |
| 3 | Tema escuro | Não citado. | Entra como segundo modo se o plano Free aceitar; senão, fica fora. |
| 4 | Telas | Planejar mudanças em telas. | Telas de exemplo e uma página para as telas dos produtos, no mesmo arquivo. |
| 5 | Caminho de volta | "Desenho no Figma e implementamos". | O link do frame vira uma spec em rascunho, sem mudar o código direto. |
| 6 | Vínculo com o código | Code Connect citado. | Descrição do componente e mapa em `docs/figma.md`, porque o Free não tem Code Connect. |

## Registro de decisões

| # | Decisão | Alternativa descartada | Motivo | Origem |
|---|---|---|---|---|
| 1 | Arquivo novo "Vega". | Usar um arquivo existente. | Biblioteca isolada e organizada desde o início. | Usuário, rodada 1 |
| 2 | Entrega em lotes, começando por tokens e lote 1. | Os ~50 componentes de uma vez. | Primeiro resultado mais cedo. | Usuário, rodada 1 |
| 3 | Incluir telas de exemplo. | Só a biblioteca. | Validar o conjunto montando telas. | Usuário, rodada 1 |
| 4 | Plano Free. | Professional, Organization ou Enterprise. | Plano atual da equipe, conferido por print. | Usuário, rodada 1 |
| 5 | Só o tema claro se o Free recusar o segundo modo. | Duas coleções; mudar de plano. | O claro é o padrão da Vega e o escuro fica como pendência. | Usuário, rodada 2 |
| 6 | Telas dos produtos no arquivo "Vega". | Só telas de exemplo nesta spec. | Sem publicar a biblioteca, os componentes só são usados no próprio arquivo. | Usuário, rodada 2 |
| 7 | Composição dos lotes 1 a 4. | Outra divisão por grupo. | Inferência A: grupos do README, com ações, campos, estrutura e avisos no lote 1. | Inferência |
| 8 | Vínculo pela descrição do componente e por `docs/figma.md`. | Code Connect. | Inferência B: o Code Connect não existe no Free. | Inferência |
| 9 | O caminho de volta gera uma spec em rascunho. | Implementar direto a partir do desenho. | Inferência C: mantém o código como fonte de verdade (DEC-001) e o fluxo de spec. | Inferência |
| 10 | Nomes de variáveis em `kebab-case` agrupados por tipo. | Nomes em `camelCase` do TypeScript. | Inferência D: espelha as variáveis CSS ([project/naming-convention-10]). | Inferência |
| 11 | Animações fora do escopo. | Representar `motion` no Figma. | Inferência E: o Figma não tem variável de duração nem de curva. | Inferência |
| 12 | Matriz de 40 estilos de texto: Outfit 600, 700 e 800 para títulos, Inter 400 e 600 para corpo. | 48 estilos com todas as combinações de família e peso. | Inferência F: segue `fonts.display` e `fonts.body`, pela revisão. | Inferência |
| 13 | Ícones de interface com `size=16/20/24` e ícones de visualização em 18 px. | Um tamanho só para todos os ícones. | Inferência G: segue os tipos de `icon.types.ts` e o padrão de `view-icons.tsx`, pela revisão. | Inferência |
| 14 | FormGrid e FormActions no lugar de FormLayout. | Manter FormLayout como exceção. | Nomes exportados por `src/form-layout/form-layout.tsx`, pela revisão. | Usuário, revisão |
| 15 | Os exports extras entram no lote da pasta; ToastRegion fica de fora. | Só o componente principal de cada pasta. | O mapa cobre todos os componentes exportados, pela revisão. | Usuário, revisão |
| 16 | Variáveis para as paradas de `gradients` e `itemPalette`. | Valores fixos como exceção. | A regra de nenhuma cor solta vale para todos os componentes, pela revisão. | Usuário, revisão |
| 17 | O tema escuro entra como segundo modo se o plano Free aceitar; senão, fica fora. | Deixar o escuro para uma spec própria. | Aproveitar a checagem do plano para já entregar o escuro quando ele couber. | Usuário, ajuste 3 |
| 18 | Conjunto de variantes é o produto completo dos eixos, com `state` como eixo. | Estados só na combinação padrão. | Inferência H, pela revisão: um só formato de conjunto e verificação direta. | Inferência |
| 19 | Estilos de Outfit 600 e 800 incluídos. | Só Outfit 700. | Os componentes usam os três pesos, e todo texto precisa de estilo. | Usuário, revisão |
| 20 | Variáveis extras para os espaços fora da escala. | Valor solto ou excluir medidas de layout. | Todo espaço do Figma fica ligado a uma variável. | Usuário, revisão |
| 21 | Nas frações de espaço, o ponto vira `_` (ex.: `space/0_25`). | Hífen (`space/0-25`), que se confunde com os negativos; parar e perguntar na execução. | O Figma não aceita ponto no nome de variável. | Usuário, ajuste 6 |

## Pendências

| # | Pendência | Opções em aberto |
|---|---|---|
| - | Nenhuma | - |

## Histórico de ajustes

| # | Data | Origem | Resumo |
|---|---|---|---|
| 1 | 2026-12-05 | revisor | Revisão: matriz dos estilos de texto, ícones por tamanho, subcaminho do Prose, lista de produtos, checagem de páginas no passo 2, CT-16 numa cópia e seção Figma no README (RF-19) |
| 2 | 2026-12-05 | revisor | Revisão, com decisão do usuário: FormGrid e FormActions no lote 3, exports extras nos lotes das pastas (sem ToastRegion) e variáveis para gradientes e paleta de itens (RF-20) |
| 3 | 2026-12-05 | agente | Tema escuro como segundo modo se o plano aceitar (RF-21, CT-20, CA-10); FA-01 e escopo atualizados; pendência 1 resolvida |
| 4 | 2026-12-05 | revisor | Revisão: produto completo dos eixos de variante (RF-10, CT-06); lista de interativos e estados (RF-11, CT-07, CA-04); gradientes repetem o claro no modo dark (RF-21, CT-20); ícones com linha própria no mapa (RN-05, CT-17) |
| 5 | 2026-12-05 | revisor | Revisão, com decisão do usuário: estilos de Outfit 600 e 800 (RF-04, CT-04); variáveis para espaços fora da escala (RF-22, CT-21, CA-11) |
| 6 | 2026-12-05 | agente | RF-22 e contrato das variáveis: frações de espaço com _ no lugar do ponto (space/0_25) |
| 7 | 2026-12-05 | revisor | RF-22 e CT-21: critério de levantamento dos múltiplos (divisão vira 1/d, inclusive dentro de min, max e somas) |
