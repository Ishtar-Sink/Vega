---
id: SPEC-009
title: "Componentes da Vega para o painel do Vostok"
status: implemented
author: "Victor Batalha"
created_at: 2026-12-06T23:28:14Z
updated_at: 2026-12-09T11:21:11Z
tags: []
type: feature
source: "draft/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md"
refined_at: 2026-12-07T00:33:45Z
adjustments: 2
adjusted_at: 2026-12-07T00:38:14Z
content_hash: 543fc382196d6e0079e449728cba6ee740a219faf5def8218fa0102be5608dff
approved_disk: [src/button/button.tsx=existe, src/button/button.module.css=existe, src/button/button.test.tsx=existe, src/progress-bar/progress-bar.tsx=existe, src/progress-bar/progress-bar.module.css=existe, src/progress-bar/progress-bar.test.tsx=existe, src/stat-card/stat-card.tsx=existe, src/stat-card/stat-card.types.ts=existe, src/stat-card/stat-card.module.css=existe, src/stat-card/stat-card.test.tsx=existe, src/app-shell/sidebar.tsx=existe, src/app-shell/sidebar.types.ts=existe, src/app-shell/sidebar.module.css=existe, src/app-shell/sidebar.test.tsx=existe, src/tabs/tabs.tsx=existe, src/tabs/tabs.module.css=existe, src/tabs/tabs.test.tsx=existe, src/data-table=ausente, src/description-list=ausente, src/board-column=ausente, src/board-card=ausente, src/count-strip=ausente, src/pager-nav=ausente, src/theme/tokens.ts=existe, src/theme/tokens.css=existe, src/theme/tokens.test.ts=existe, src/icons/interface-icons.tsx=existe, src/icons/interface-icons.test.tsx=existe, src/icons/index.ts=existe, src/index.ts=existe, src/index.test.ts=existe, README.md=existe, CHANGELOG.md=existe, package.json=existe, docs/figma.md=existe, docs/figma-retrato.json=existe]
approved_at: 2026-12-08T19:50:32Z
approved_hash: 543fc382196d6e0079e449728cba6ee740a219faf5def8218fa0102be5608dff
status_history: 2026-12-08T19:50:32Z approved; 2026-12-08T20:17:44Z planned; 2026-12-09T11:21:11Z implemented
autonomy:
  desde: approved
  ate: implemented
  motivo: "aprovado /conduct-spec 009 até implemented"
  data: 2026-12-08T19:59:22Z
  regra: f45b6ba68ef83d3ac5a3f82689673d67a657f344b3a5c1929dac3f70dc7f907b
  revogado: null
---

# Componentes da Vega para o painel do Vostok - Especificação Refinada

A Vega 0.5.0 cobre as lacunas achadas ao desenhar o painel do Vostok com os componentes dela: cinco componentes genéricos novos, variantes novas em quatro componentes, a fonte mono, dois ícones e componentes do Figma com os slots que o código já tem.

## Objetivo

O piloto do painel do Vostok no Figma precisou de 20 componentes locais e de ajustes à mão em instâncias, porque a Vega não tinha o que ele usa. O resultado esperado é a Vega cobrir essas lacunas, no código e no Figma, para que o painel possa migrar só com componentes da Vega, salvo os três blocos próprios do fluxo do Vostok.

## Escopo

### Dentro do escopo

- Variantes novas em componentes existentes: botão de perigo e com ícone, barra de progresso compacta e com tom de sucesso, cartão de número em destaque.
- Componentes novos e genéricos: tabela de dados, lista de rótulo e valor, coluna e cartão de quadro, faixa de contagem e navegação entre anterior e próximo.
- Token de fonte mono com a pilha do sistema e o estilo de texto mono no Figma.
- Ícones de arquivo e de quadro.
- No Figma, as propriedades e os slots que o código já tem: Sidebar, Topbar, PageHeader, Tabs, Card e a variante múltipla do Autocomplete.
- Troca, na section "Vostok" do Figma, dos componentes locais que ganharem equivalente na Vega.
- Exportação pelo índice, README e CHANGELOG da versão 0.5.0.

### Fora do escopo

- A migração do código do painel do Vostok para a Vega, que fica no repositório ai-hub.
- Os blocos próprios do fluxo do Vostok: ordem das specs, tarefa que falta, spec em andamento e chip de link de documento. Eles ficam no painel, montados com Card, Badge, ProgressBar e links.
- Um componente MultiSelect novo: o filtro usa o Autocomplete com seleção múltipla.
- Arquivo de fonte mono no pacote.
- O tema escuro no Figma, que tem um modo só de variáveis.
- As telas do painel que não foram desenhadas no piloto e os componentes do painel fora dele (visualizador de imagem, de vídeo, diálogo dividido).

## Requisitos funcionais

| ID | Requisito |
|---|---|
| RF-01 | O `Button` deve aceitar a variante `danger`, com texto e borda no tom de perigo. |
| RF-02 | O `Button` deve aceitar a prop `icon`, desenhada antes do rótulo, com `aria-hidden`; com `loading`, o indicador de carregamento ocupa o lugar do ícone. |
| RF-03 | O `ProgressBar` deve aceitar `tone` com `primary` (padrão) e `success`. |
| RF-04 | O `ProgressBar` deve aceitar `size="compact"`, com a barra fina e o texto do valor na mesma linha. |
| RF-05 | O `StatCard` deve aceitar `highlight`, com fundo e borda no tom primário. |
| RF-06 | O `DataTable` deve desenhar uma tabela com legenda, colunas declaradas (cabeçalho, célula, alinhamento, largura) e uma linha por item, com chave estável. |
| RF-07 | O `DataTable` deve, com `rowHref`, tornar a linha inteira um link e, sem linhas, mostrar o conteúdo de `empty`. O link é uma âncora em volta do conteúdo da primeira coluna, com um `::after` que cobre a linha; os elementos interativos das demais células ficam acima dele, com `position: relative` e `z-index`. A primeira coluna não pode ter elemento interativo. |
| RF-08 | O `DescriptionList` deve desenhar pares de rótulo e valor numa lista de descrição (`dl`). |
| RF-09 | O `BoardColumn` deve desenhar uma coluna de quadro com título, ponto de tom, contagem, os cartões recebidos e um texto de vazio. |
| RF-10 | O `BoardCard` deve desenhar um cartão de quadro com identificador, linha auxiliar, título e fatos, e virar link com `href`. |
| RF-11 | O `CountStrip` deve desenhar uma faixa de rótulos com contagem, cada item opcionalmente clicável. |
| RF-12 | O `PagerNav` deve desenhar a navegação para o item anterior e o próximo, cada um opcional, com rótulo e endereço. |
| RF-13 | O tema deve ter o token `fonts.mono` e a variável `--font-mono`, com a pilha `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`, e o arquivo "Vega" do Figma deve ter o estilo de texto `mono/sm`, com uma fonte mono disponível no Figma. |
| RF-14 | A Vega deve exportar `FileIcon` e `KanbanIcon` no mesmo padrão dos ícones de interface. |
| RF-15 | A Sidebar do Figma deve ter até 8 itens de navegação, cada um ligado por uma propriedade booleana de visibilidade, com texto, ícone trocável (instance swap) ou oculto e a variante atual, e um rodapé com até 3 itens no mesmo formato. |
| RF-16 | O Topbar do Figma deve ter um slot no fim (instance swap com um componente de espaço reservado), onde cabe o `ConnectionStatus`, e o texto do título configurável. |
| RF-17 | O PageHeader do Figma deve ter o link de voltar opcional e até 3 ações, cada uma ligada por uma propriedade booleana e com um botão trocável (instance swap). |
| RF-18 | O Tabs do Figma deve ter 6 abas, cada uma ligada por uma propriedade booleana de visibilidade e com texto próprio, e a aba ativa escolhida pela propriedade de variante `ativa` (1 a 6). |
| RF-19 | O Card do Figma deve ter um slot de conteúdo livre (instance swap com um componente de espaço reservado). |
| RF-20 | O Autocomplete do Figma deve ter a variante de seleção múltipla. |
| RF-26 | A `Sidebar` deve aceitar `children` opcional, desenhado entre os itens e o rodapé, e a Sidebar do Figma deve ter o mesmo slot (instance swap com um componente de espaço reservado). |
| RF-25 | O `Tabs` deve aceitar `variant="pill"` e um `count` opcional por aba, mostrado ao lado do rótulo, no código e no Figma. |
| RF-21 | Cada componente criado ou alterado deve ser atualizado no arquivo "Vega" do Figma, em `docs/figma.md` e em `docs/figma-retrato.json`. |
| RF-22 | A section "Vostok" do Figma deve trocar por instâncias da Vega os componentes locais que ganharam equivalente. |
| RF-23 | Os componentes, os ícones e os tipos das props novos devem ser exportados pelo `src/index.ts`. |
| RF-24 | O README deve documentar os componentes novos e o CHANGELOG deve registrar a versão 0.5.0. |

## Requisitos não funcionais

| ID | Requisito | Como verificar |
|---|---|---|
| RNF-01 | Todo componente novo ou alterado passa no axe sem violações. | Teste `has no axe violations` em cada `*.test.tsx`. |
| RNF-02 | Nenhuma cor, raio ou espaço literal nos estilos novos: só tokens. | Teste de cada componente que lê o `*.module.css` e não acha `rgb(` nem casa com `/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i`, como em `src/badge/badge.test.tsx`. |
| RNF-03 | Nenhuma dependência de runtime nova. | Comparar `dependencies` do `package.json` com a tag `v0.4.0`. |
| RNF-04 | As transições novas (hover da linha do `DataTable`, hover do `BoardCard` e troca de aba em pílula) usam só tokens `--motion-*` e param com `prefers-reduced-motion`. | Teste de movimento no `DataTable`, no `BoardCard` e no `Tabs`. |
| RNF-05 | Os nós próprios dos componentes no Figma não têm cor fixa fora de variável. | Varredura de `boundVariables` nos nós da section e dos componentes, com 0 valores soltos. |

## Regras de negócio

| ID | Regra |
|---|---|
| RN-01 | Nenhum componente novo conhece spec, tarefa, onda ou outro conceito do Vostok: os nomes e os textos vêm por props ([project/architecture-04]). |
| RN-02 | Props novas em componentes existentes são opcionais e o padrão mantém o desenho atual, sem quebra de API (versão minor). |
| RN-03 | Todo texto visível dos componentes novos é prop sobrescrevível, com padrão em pt-br ([project/language-06]). |
| RN-04 | Um tom nunca é a única pista: o botão de perigo tem rótulo, a coluna do quadro tem título além do ponto ([project/theme-06]). |

## Fluxos

### Fluxo principal

1. O produto importa os componentes de `@ishtar-sink/vega`.
2. Monta a tela com `PageHeader`, `CountStrip`, `BoardColumn` com `BoardCard`, `DataTable`, `DescriptionList` e `PagerNav`, passando os textos e os endereços.
3. Usa `Button variant="danger"`, `ProgressBar size="compact" tone="success"` e `StatCard highlight` onde precisar.
4. Mostra os IDs com a fonte `--font-mono`.
5. No Figma, o designer monta a tela com as instâncias, preenchendo slots e propriedades.

### Fluxos alternativos

- FA-01 (passo 2): sem linhas, o `DataTable` mostra o conteúdo de `empty` no lugar do corpo.
- FA-02 (passo 2): sem cartões, o `BoardColumn` mostra o texto de vazio (padrão "Nenhuma").
- FA-03 (passo 2): no primeiro ou no último item, o `PagerNav` mostra só o lado que existe.

## Casos de borda

| ID | Situação | Comportamento esperado | Requisitos |
|---|---|---|---|
| CB-01 | `DataTable` com `rowHref` e uma célula com botão | O clique no botão não navega; a linha continua link pelo teclado. | RF-07 |
| CB-02 | `ProgressBar` compacta com `max` 0 | Barra vazia e o texto do valor sem divisão por zero. | RF-04 |
| CB-03 | `CountStrip` com contagem 0 | O item aparece com 0, sem sumir. | RF-11 |
| CB-04 | `Button danger` com `loading` | Mantém o tom de perigo e o rótulo acessível. | RF-01 |
| CB-05 | `PagerNav` sem anterior nem próximo | Não desenha nada. | RF-12 |

## Contratos e interfaces

```ts
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'muted' | 'success' | 'danger';
interface ButtonProps { icon?: ReactNode }
interface ProgressBarProps { tone?: 'primary' | 'success'; size?: 'default' | 'compact' }
interface StatCardProps { highlight?: boolean }
interface SidebarProps { children?: ReactNode }
interface TabsProps { variant?: 'underline' | 'pill' }
interface TabItem { count?: number }

interface DataTableColumn<T> { id: string; header: string; cell: (row: T) => ReactNode; align?: 'start' | 'center' | 'end'; width?: string }
interface DataTableProps<T> { caption: string; columns: readonly DataTableColumn<T>[]; rows: readonly T[]; rowKey: (row: T) => string; rowHref?: (row: T) => string; empty?: ReactNode }

interface DescriptionListProps { items: readonly { label: string; value: ReactNode }[] }

interface BoardColumnProps { title: string; /** Padrão: `neutral`. */ tone?: 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'; /** Sem `count`, a contagem não aparece. */ count?: number; children?: ReactNode; labels?: Partial<{ empty: string }> }
interface BoardCardProps { eyebrow?: string; meta?: string; title: string; facts?: readonly string[]; href?: string }

interface CountStripProps { items: readonly { id: string; label: string; count: number; onSelect?: () => void }[]; label: string }

interface PagerNavProps { previous?: { label: string; href: string }; next?: { label: string; href: string }; labels?: Partial<{ navigation: string; previous: string; next: string }> }

// src/theme/tokens.ts
export const fonts = { display: '…', body: '…', mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" };
// src/theme/tokens.css
--font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
```

### Troca dos componentes locais do piloto

| Componente local | Nó | Passa a ser |
|---|---|---|
| Vostok/Item de navegação | `59:390` | Item da Sidebar |
| Vostok/Spec em andamento | `59:403` | Fica local |
| Vostok/Sidebar | `61:525` | Sidebar, com o grupo "Em andamento" local no slot entre os itens e o rodapé |
| Vostok/Barra superior | `61:536` | Topbar |
| Vostok/Voltar | `59:409` | Voltar do PageHeader |
| Vostok/Pílula de filtro | `59:418` | Tabs em pílula |
| Vostok/Aba | `59:425` | Tabs |
| Vostok/Célula de ID e título | `59:429` | DataTable |
| Vostok/Tabela · cabeçalho | `59:432` | DataTable |
| Vostok/Tabela · célula | `59:435` | DataTable |
| Vostok/Progresso compacto | `59:440` | ProgressBar compacta |
| Vostok/Linha de metadado | `59:444` | DescriptionList |
| Vostok/Cartão de tarefa | `61:387` | BoardCard |
| Vostok/Cabeçalho de raia | `61:418` | BoardColumn |
| Vostok/Item da faixa de contagem | `61:422` | CountStrip |
| Vostok/Link de documento | `61:425` | Fica local |
| Vostok/Navegação entre tarefas | `61:431` | PagerNav |
| Vostok/Item da ordem das specs | `61:438` | Fica local |
| Vostok/Item de tarefa que falta | `61:447` | Fica local |
| Vostok/Cartão de spec em andamento | `61:468` | Fica local, montado com o slot do Card |

## Componentes afetados

| Caminho | Ação | Motivo |
|---|---|---|
| `src/button/button.tsx` | alterar | Variante `danger` e prop `icon`. |
| `src/button/button.module.css` | alterar | Estilos da variante e do ícone. |
| `src/button/button.test.tsx` | alterar | Testes da variante e do ícone. |
| `src/progress-bar/progress-bar.tsx` | alterar | Props `tone` e `size`. |
| `src/progress-bar/progress-bar.module.css` | alterar | Formato compacto e tom de sucesso. |
| `src/progress-bar/progress-bar.test.tsx` | alterar | Testes do tom e do formato. |
| `src/stat-card/stat-card.tsx` | alterar | Prop `highlight`. |
| `src/stat-card/stat-card.types.ts` | alterar | Tipo de `highlight`. |
| `src/stat-card/stat-card.module.css` | alterar | Estilo do destaque. |
| `src/stat-card/stat-card.test.tsx` | alterar | Teste do destaque. |
| `src/app-shell/sidebar.tsx` | alterar | Slot `children` entre os itens e o rodapé. |
| `src/app-shell/sidebar.types.ts` | alterar | Tipo de `children`. |
| `src/app-shell/sidebar.module.css` | alterar | Espaço do slot. |
| `src/app-shell/sidebar.test.tsx` | alterar | Teste do slot. |
| `src/tabs/tabs.tsx` | alterar | Variante `pill` e `count` por aba. |
| `src/tabs/tabs.module.css` | alterar | Estilo das abas em pílula. |
| `src/tabs/tabs.test.tsx` | alterar | Testes da variante e da contagem. |
| `src/data-table` | criar | Componente `DataTable`. |
| `src/description-list` | criar | Componente `DescriptionList`. |
| `src/board-column` | criar | Componente `BoardColumn`. |
| `src/board-card` | criar | Componente `BoardCard`. |
| `src/count-strip` | criar | Componente `CountStrip`. |
| `src/pager-nav` | criar | Componente `PagerNav`. |
| `src/theme/tokens.ts` | alterar | Token `fonts.mono`. |
| `src/theme/tokens.css` | alterar | Variável `--font-mono`. |
| `src/theme/tokens.test.ts` | alterar | Teste do token mono. |
| `src/icons/interface-icons.tsx` | alterar | `FileIcon` e `KanbanIcon`. |
| `src/icons/interface-icons.test.tsx` | alterar | Testes dos ícones novos. |
| `src/icons/index.ts` | alterar | Exportação dos ícones novos. |
| `src/index.ts` | alterar | Exportação dos componentes e dos tipos novos. |
| `src/index.test.ts` | alterar | Conferência das exportações novas. |
| `README.md` | alterar | Documentação dos componentes novos. |
| `CHANGELOG.md` | alterar | Entrada da versão 0.5.0. |
| `package.json` | alterar | Versão 0.5.0. |
| `docs/figma.md` | alterar | Linhas dos componentes novos e alterados. |
| `docs/figma-retrato.json` | alterar | Retrato dos componentes novos e alterados. |

## Premissas e dependências

- A Vega 0.4.0 está publicada e é a base desta versão.
- O arquivo "Vega" do Figma tem a section "Vostok" (nó `59:378`) e os componentes locais em `59:379`, criados no piloto.
- O conector do Figma segue com escrita liberada na página "Produtos" e na página de componentes.
- O plano gratuito do Figma continua com 3 páginas e um modo de variáveis.

## Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| Slots do Figma (instance swap) mudam a estrutura dos componentes existentes e quebram instâncias já usadas nas telas de exemplo | médio | Conferir as telas de exemplo e a section Vostok com `get_screenshot` depois de cada componente alterado. |
| `DataTable` com linha-link fica inacessível com elementos interativos dentro | médio | Link no primeiro campo com área estendida, e não `onClick` na linha; teste de teclado e axe. |
| A lista de entregas é grande para uma versão | médio | Dividir em ondas por componente, independentes entre si. |

## Casos de teste

| ID | Cenário | Passos | Resultado esperado | Requisitos |
|---|---|---|---|---|
| CT-01 | Botão de perigo | Renderizar `Button variant="danger"`, depois com `loading` | Classe de perigo, cor só por token, axe sem violação; com `loading`, o tom de perigo e o nome acessível continuam | RF-01 |
| CT-02 | Botão com ícone | Renderizar `Button icon={<SearchIcon />}`, depois com `loading` | Ícone antes do rótulo, com `aria-hidden`; com `loading`, o indicador no lugar do ícone | RF-02 |
| CT-03 | Progresso com tom | Renderizar `ProgressBar tone="success"` | Barra no tom de sucesso | RF-03 |
| CT-04 | Progresso compacto | Renderizar `ProgressBar size="compact" valueText="3/5"`, depois com `max` 0 | Barra fina com o texto na mesma linha; com `max` 0, barra vazia sem erro | RF-04 |
| CT-05 | Cartão em destaque | Renderizar `StatCard highlight` | Fundo e borda no tom primário | RF-05 |
| CT-06 | Tabela | Renderizar `DataTable` com 3 colunas e 2 linhas | `caption`, 3 `th` e 2 linhas na ordem | RF-06 |
| CT-07 | Tabela com link e vazia | Passar `rowHref` com um botão numa célula, clicar no botão e depois passar `rows` vazio | Linha navegável pelo teclado; o clique no botão não navega; sem linhas, o `empty` aparece | RF-07 |
| CT-08 | Lista de rótulo e valor | Renderizar `DescriptionList` com 3 itens | Um `dt` e um `dd` por item | RF-08 |
| CT-09 | Coluna do quadro | Renderizar `BoardColumn` com 2 cartões e `count`, depois sem cartões, sem `count` e sem `tone` | Título, contagem e cartões; sem cartões, "Nenhuma"; sem `count`, sem contagem; sem `tone`, ponto neutro | RF-09 |
| CT-10 | Cartão do quadro | Renderizar `BoardCard` com `href` | Link com identificador, título e fatos | RF-10 |
| CT-11 | Faixa de contagem | Renderizar `CountStrip` com um item clicável e um item com contagem 0 | Cada rótulo com a contagem, inclusive o 0; o clique chama `onSelect` | RF-11 |
| CT-12 | Navegação anterior e próxima | Renderizar `PagerNav` só com `next`, depois sem `previous` nem `next` | Só o link do próximo, numa `nav` com nome; sem os dois, nada desenhado | RF-12 |
| CT-13 | Fonte mono | Ler `fonts.mono` e `--font-mono` e o estilo `mono/sm` no Figma | Mesma pilha no TypeScript e no CSS; o estilo existe no Figma com fonte mono | RF-13 |
| CT-14 | Ícones novos | Renderizar `FileIcon` e `KanbanIcon` | SVG com `aria-hidden` e `currentColor` | RF-14 |
| CT-15 | Sidebar no Figma | Criar instância com 5 itens, um atual e rodapé | Instância sem override à mão, com variáveis da Vega | RF-15 |
| CT-16 | Topbar no Figma | Pôr o `ConnectionStatus` no slot do fim | Sem sobreposição | RF-16 |
| CT-17 | PageHeader no Figma | Ligar o voltar e pôr 2 botões nas ações | Os dois botões no slot | RF-17 |
| CT-18 | Tabs no Figma | Trocar para 4 abas e ativar a 2ª | 4 abas, a 2ª ativa, sem aba oculta | RF-18 |
| CT-19 | Card no Figma | Pôr ID, título, badge e progresso no slot | Conteúdo livre dentro do cartão | RF-19 |
| CT-20 | Autocomplete múltiplo no Figma | Escolher a variante múltipla | Campo com valores escolhidos | RF-20 |
| CT-21 | Retrato do Figma | Rodar a conferência do retrato | Componentes novos e alterados com 0 diferenças | RF-21 |
| CT-22 | Section Vostok | Conferir cada linha da tabela de troca dos componentes locais | Cada componente local trocado pela instância indicada; só os 5 marcados "fica local" continuam no frame `59:379` | RF-22 |
| CT-23 | Exportações | Rodar `pnpm vitest run src/index.test.ts` | Componentes, ícones e tipos novos exportados | RF-23 |
| CT-24 | Documentação | Ler o README e o CHANGELOG | Seção dos componentes novos e entrada 0.5.0 | RF-24 |
| CT-25 | Abas em pílula | Renderizar `Tabs variant="pill"` com `count` numa aba | Abas em pílula, a contagem ao lado do rótulo e as setas do teclado funcionando | RF-25 |
| CT-26 | Slot da Sidebar | Renderizar `Sidebar` com `children` e `footer` | O conteúdo aparece depois do último item e antes do rodapé; no Figma, o slot recebe o grupo "Em andamento" | RF-26 |

## Critérios de aceite

- [ ] CA-01: Botão, barra de progresso e cartão de número ganham as variantes novas sem mudar o desenho padrão (RF-01, RF-02, RF-03, RF-04, RF-05, RF-25).
- [ ] CA-02: Tabela, lista de rótulo e valor, coluna e cartão de quadro, faixa de contagem e navegação funcionam com mouse e teclado e passam no axe (RF-06, RF-07, RF-08, RF-09, RF-10, RF-11, RF-12).
- [ ] CA-03: A fonte mono e os dois ícones novos existem no código e no Figma (RF-13, RF-14).
- [ ] CA-04: Sidebar, Topbar, PageHeader, Tabs, Card e Autocomplete no Figma montam as telas do piloto sem override à mão (RF-15, RF-16, RF-17, RF-18, RF-19, RF-20, RF-26).
- [ ] CA-05: O Figma, o mapa e o retrato estão em dia, e na section Vostok só ficam locais os blocos próprios do Vostok (RF-21, RF-22).
- [ ] CA-06: A versão 0.5.0 sai com exportações, README e CHANGELOG, sem dependência nova (RF-23, RF-24).

## Referências

| Tipo | Referência | Uso |
|---|---|---|
| arquivo | `src/app-shell/sidebar.types.ts`, `src/app-shell/topbar.types.ts` | Confirmar que itens, rodapé e slot do fim já existem no código. |
| arquivo | `src/page-header/page-header.tsx`, `src/tabs/tabs.tsx`, `src/card/card.tsx` | Confirmar voltar, ações livres, abas variáveis e conteúdo livre. |
| arquivo | `src/button/button.tsx`, `src/progress-bar/progress-bar.tsx`, `src/stat-card/stat-card.types.ts` | Levantar as props atuais e o que falta. |
| arquivo | `src/autocomplete/autocomplete.tsx` | Confirmar a seleção múltipla. |
| arquivo | `src/theme/tokens.ts`, `src/icons/index.ts` | Fontes e ícones existentes. |
| arquivo | `docs/figma.md` | Nós dos componentes no Figma. |
| arquivo | `../../ai-hub/apps/painel/src/ui/data-table/data-table.tsx` | Contrato da tabela usada pelo painel. |
| arquivo | `../../ai-hub/apps/painel/src/features/board/board.tsx` | Estrutura da coluna e do cartão do quadro. |
| documentação | Figma "Vega", section Vostok `59:378` e componentes locais `59:379` | Lacunas levantadas no piloto. |
| memória | DEC-001 | A Vega é a fonte da identidade visual. |
| memória | KNW-002 | Cuidados com `combineAsVariants` e leitura de páginas no conector. |

## O que mudou

| # | Assunto | Estado no Original | Estado Refinado |
|---|---|---|---|
| 1 | Tipo das lacunas | Uma lista única de lacunas | Separadas entre o que falta no código e o que falta só no Figma |
| 2 | Blocos do Vostok | Todos como lacunas da Vega | Genéricos na Vega; ordem das specs, tarefa que falta, spec em andamento e chip de documento ficam no painel |
| 3 | Fonte mono | Estilo mono pedido | Token com a pilha do sistema, sem arquivo de fonte |
| 4 | Seleção múltipla | MultiSelect novo | Autocomplete com seleção múltipla |
| 5 | Requisitos e testes | Ausentes | 26 RF, 5 RNF, 4 RN, 26 CT e 6 CA |

## Registro de decisões

| # | Decisão | Alternativa descartada | Motivo | Origem |
|---|---|---|---|---|
| 1 | Os componentes já flexíveis no código ganham slots e propriedades no Figma nesta spec | Spec separada para o Figma | O piloto só troca os componentes locais quando o Figma acompanhar o código | resposta 1A |
| 2 | Tabela, lista de rótulo e valor, quadro, faixa de contagem e navegação entram como genéricos | Só os básicos; todos na Vega | A Vega não carrega regra de negócio de um produto, mas esses formatos servem a qualquer produto | resposta 2A |
| 3 | Fonte mono pela pilha do sistema | Fonte mono no pacote | Evita aumentar o pacote só para IDs | resposta 3A |
| 4 | Seleção múltipla pelo Autocomplete | MultiSelect novo | O Autocomplete já tem `multiple` | resposta 4A |
| 5 | Tipo feature | improvement | A maior parte da entrega é componente novo | inferência A |
| 6 | Versão 0.5.0 | 0.4.1 | Componentes e props novos sem quebra são versão minor | inferência B |
| 7 | Nomes `DataTable`, `DescriptionList`, `BoardColumn`, `BoardCard`, `CountStrip`, `PagerNav`, `FileIcon` e `KanbanIcon` | Nomes do painel | Nomes genéricos, sem conceito do Vostok | inferência C |
| 8 | O chip de link de documento fica no painel | Componente na Vega | Cabe num link com ícone e não estava entre os genéricos escolhidos | inferência D |
| 10 | A Sidebar ganha um slot de conteúdo entre os itens e o rodapé | Pôr o grupo no rodapé | O grupo "Em andamento" fica no lugar em que o painel o mostra hoje | resposta 5A |
| 9 | A section Vostok troca os componentes locais pelas instâncias novas | Deixar o piloto como está | O piloto é o lugar onde o usuário edita o painel | inferência E |

## Pendências

| # | Pendência | Opções em aberto |
|---|---|---|
| - | Nenhuma | - |

## Histórico de ajustes

| # | Data | Origem | Resumo |
|---|---|---|---|
| 1 | 2026-12-07 | revisor | Revisão: verificação de tokens com px e ms, link da linha do DataTable, casos de borda nos testes, ícone com loading, padrões do BoardColumn, estilo mono no Figma, mecanismo da Sidebar, do Tabs, do PageHeader e dos slots no Figma, tabela de troca dos componentes locais, transições delimitadas e abas em pílula do rascunho |
| 2 | 2026-12-07 | agente | Slot de conteúdo na Sidebar, entre os itens e o rodapé, no código e no Figma (RF-26, CT-26) |
