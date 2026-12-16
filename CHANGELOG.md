# Changelog

Este arquivo segue o [versionamento semântico](https://semver.org/lang/pt-BR/): cada versão agrupa as mudanças em Adicionado, Alterado, Corrigido e Removido, com o motivo de cada uma.

## [0.6.0] - 2026-12-16

Identidade visual nova nos temas claro e escuro e os 22 componentes que nasceram com ela, genéricos para qualquer produto do ecossistema. A versão não traz dependência nova e é compatível com a 0.5.0 no código: toda prop nova é opcional, e nenhuma prop nem exportação saiu. A aparência muda em todos os componentes, mesmo nos que não ganharam nada, porque eles leem a identidade dos tokens. As cores, os raios, a pilha mono e os componentes desta versão ainda não estão na biblioteca do Figma.

### Adicionado

- **Componentes de texto e código:** para identificadores, comandos e trechos de código.
  - `Kbd`, a tecla, e `ShortcutLegend`, a legenda de atalhos com `layout` `inline` ou `grid`.
  - `CopyButton`, que copia `text` e avisa quando copiou ou falhou.
  - `CodeBlock`, o bloco de código com `caption`, `lineNumbers`, `highlightLines`, `wrap`, `maxLines` e o botão de copiar.
  - `CodeCompare`, com `before` opcional e `after`, lado a lado ou empilhados por `layout`. Cada lado aceita `blockLabel`, o nome acessível do código rolável, para o leitor de tela distinguir os dois.
- **Componentes de caixa flutuante e diálogo:**
  - `Popover`, a caixa junto de um elemento (`anchor`), com `placement`; em tela estreita, ela fica no rodapé da janela. Dentro de um `Dialog` ou `BottomSheet`, a caixa abre por cima dele, e o Esc fecha só a caixa.
  - `Tooltip`, a dica que abre no mouse e no foco.
  - `ConfirmPopover`, a confirmação com um campo de texto, sem cobrir a tela. Com `keyHints`, Ctrl+Enter ou ⌘+Enter confirma.
  - `SplitDialog`, o diálogo com dois painéis, que viram abas no celular.
- **Componentes de arquivo e mídia:**
  - `AttachmentList`, os anexos com miniatura, tamanho e os botões de abrir e remover.
  - `FileDrop`, a área de soltar, escolher ou colar arquivos, com `accept` e `maxSize`. Sem `multiple`, ela entrega o primeiro arquivo aceito e mostra um aviso para cada um que ficou de fora por passar da quantidade, com o texto de `labels.rejectedCount`.
  - `ImageViewer`, a miniatura que abre a imagem em tela cheia, com zoom por clique, roda e teclado.
  - `VideoPlayer`, com quadro a quadro, velocidade e tela cheia.
- **Componentes de andamento e conferência:**
  - `StepList`, as etapas agrupadas com estado, e `mode="rail"`, que deixa só as marcas.
  - `Timeline`, a linha do tempo, com `tone` por item.
  - `SegmentedProgress`, a barra dividida em segmentos com legenda, clicáveis com `onSegmentClick`.
  - `CheckList`, a lista de resultados, e `ReviewChecklist`, a lista a conferir com passou, falhou e não se aplica.
- **Componentes de navegação e campo:**
  - `Breadcrumbs`, a trilha que guarda os níveis do meio num botão quando passam de `maxItems`.
  - `TreeView`, a árvore com setas, Home, End e busca pela letra.
  - `NumberField`, com `unit` e, com `step`, botões de diminuir e aumentar.
  - `MultiSelect`, o filtro de várias opções, com `shortcuts` para marcar um conjunto de uma vez.
- **Props novas nos componentes existentes**, todas opcionais:
  - `AppShell` com a coluna à direita: `aside`, `asideMode` (`full`, `rail` ou `hidden`), `onAsideModeChange` e `asideLabel`. Abaixo de 720 px, ela não aparece.
  - `DataTable` com `sort` e `hideHeader` por coluna, `groups`, `onRowActivate` e `rowExpanded`. Selecionar o texto da linha não a aciona.
  - `SegmentedField` com `tone` por opção (`neutral`, `success` ou `danger`).
  - `Toast` com `onDismiss`, que mostra o botão de fechar, e `dismissLabel`.
- **Medidas de estrutura:** o objeto `sizes` e as variáveis `--target-min` (alvo mínimo, 24 px), `--tap-min` (alvo de toque, 32 px, e 44 px abaixo de 720 px) e `--sidebar-w` (largura da `Sidebar`), para o produto alinhar o próprio layout às medidas da Vega.
- **Densidade das linhas:** `data-density="compact"` num elemento ancestral reduz a fonte e o espaço das linhas da `DataTable`, pelas variáveis `--row-fs` e `--row-pad-y`.
- **Tipos públicos:** as props de cada componente novo (`KbdProps`, `PopoverProps` e os demais), os tipos de item, tom e textos que elas usam, e, nos componentes existentes, `AsideMode`, `SegmentedTone`, `DataTableGroups` e `DataTableSort`.

### Alterado

- **Cores dos dois temas.** O claro fica com fundo e superfícies mais neutros e contorno mais forte; o escuro, com superfícies mais separadas entre si e cores de estado mais claras. O motivo é a leitura: o contorno `borderStrong` agora passa de 3:1 sobre `bg` e `surface` nos dois temas.
- **`textFaint` passa de 4,5:1** sobre o fundo e a superfície, nos dois temas. Ele continua só para detalhe decorativo, fora de texto de leitura; para isso, use `textMuted`.
- **Raios menores:** `md` de 12 para 10 px, `lg` de 18 para 14 px e `xl` de 26 para 20 px, para os cantos acompanharem telas mais densas.
- **Pilha mono:** `ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, 'Liberation Mono', monospace`, para o Windows e o Linux também usarem uma fonte de código do sistema, ainda sem arquivo de fonte no pacote.
- **Alvo de toque de 44 px abaixo de 720 px** em `IconButton`, `MenuButton` e nas opções do `SegmentedField`. Acima disso, o tamanho é o mesmo de antes.
- **`Sidebar`** de 240 para 264 px de largura, agora pela variável `--sidebar-w`.
- **`Tabs` com `variant="pill"`** com 36 px de altura mínima.
- **Algarismos de largura fixa** em `Badge` e na contagem de `Tabs`, para o número não mexer na largura ao mudar.
- A `DataTable` sem `data-density` mantém a fonte e o espaço da linha.

### Corrigido

- Nenhuma correção nesta versão.

### Removido

- Nada removido nesta versão.

## [0.5.0] - 2026-12-08

Componentes e variantes pedidos pelo painel do Vostok, genéricos para qualquer produto do ecossistema. A versão não traz dependência nova e é compatível com a 0.4.0: toda prop nova é opcional e o padrão mantém o desenho, então nenhum componente existente muda sem que o produto peça. Os componentes, as variantes e o estilo de texto mono desta versão ainda não estão na biblioteca do Figma e ficam para uma versão seguinte.

### Adicionado

- **Componentes de dados e quadro:** seis componentes, todos com os textos por props e padrão em pt-br.
  - `DataTable`, a tabela com legenda (`caption`), colunas com `header`, `cell`, `align` e `width`, `rowKey`, `rowHref`, que torna a linha inteira um link pela primeira coluna, e `empty` para o aviso de lista vazia.
  - `DescriptionList`, os pares de rótulo e valor num `dl`, para os detalhes de um item.
  - `BoardColumn`, a coluna do quadro com título, ponto de `tone`, `count` opcional e o texto de vazio "Nenhuma", trocável por `labels`.
  - `BoardCard`, o cartão do quadro com `eyebrow`, `meta`, `title`, `facts` e `href`.
  - `CountStrip`, a faixa de contagens com `label` e itens com contagem, inclusive 0, e `onSelect` opcional para filtrar.
  - `PagerNav`, a navegação entre páginas com `previous` e `next` opcionais e `labels`; sem os dois, nada é desenhado.
- **Ícones:** `FileIcon` e `KanbanIcon`, para documentos e quadros nos menus e nos cabeçalhos, no mesmo traço dos demais.
- **Fonte mono:** o token `fonts.mono` e a variável `--font-mono`, com a pilha `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`, para identificadores e códigos, sem arquivo de fonte no pacote.
- **Props novas nos componentes existentes**, todas opcionais:
  - `Button` com `variant="danger"` e `icon`.
  - `ProgressBar` com `tone` (`primary` ou `success`) e `size="compact"`.
  - `StatCard` com `highlight`.
  - `Tabs` com `variant="pill"` e `count` em `TabItem`.
  - `Sidebar` com `children` entre os itens e o rodapé.
- **Tipos públicos:** `DataTableProps`, `DataTableColumn`, `DescriptionListProps`, `DescriptionListItem`, `BoardColumnProps`, `BoardColumnLabels`, `BoardColumnTone`, `BoardCardProps`, `CountStripProps`, `CountStripItem`, `PagerNavProps`, `PagerNavLink` e `PagerNavLabels`, para tipar o que o produto passa a cada componente.

### Alterado

- `ButtonVariant` ganhou `'danger'`, para a ação destrutiva sem depender de estilo próprio do produto.
- O índice passa a reexportar o barril dos ícones inteiro (`export * from './icons'`), sem mudar a lista pública além dos dois ícones novos, para que um ícone novo não dependa de edição manual do índice.

### Corrigido

- Nenhuma correção nesta versão.

### Removido

- Nada removido nesta versão.

## [0.4.0] - 2026-12-06

Paleta categórica de oito cores e dez componentes de gráfico em SVG próprio, pedidos pelo monitor de uso dos agentes, mas genéricos para qualquer produto do ecossistema. A versão não traz dependência nova e é compatível com a 0.3.0: nenhum componente existente perdeu prop nem mudou o padrão, e um tema próprio sem a paleta de gráficos continua compilando.

### Adicionado

- **Paleta de gráficos:** os tokens `chart1` a `chart8` em `light` e `dark` e as variáveis `--chart-1` a `--chart-8` do `tokens.css`, para que toda série de gráfico tenha cor própria, separada da marca e dos estados.
  - A ordem é fixa e a primeira cor é o violeta da marca. No tema claro, as oito são `#6D4CE2`, `#F47230`, `#0891B2`, `#F2A600`, `#EE7FAC`, `#008A17`, `#257DE0` e `#EC4647`.
  - A paleta do tema escuro é provisória: ela será revista na spec do novo tema escuro, e os valores podem mudar até lá sem aviso de quebra.
- **Checagem da paleta:** `checkChartPalette`, `CHART_TOKENS`, `ChartToken`, `ChartPaletteViolation` e `ChartVision`, para que um tema próprio passe nos testes pelas mesmas regras da paleta padrão.
  - Cada cor precisa de luminosidade dentro da faixa (0,43 a 0,78 no claro; 0,48 a 0,70 no escuro) e de croma mínimo de 0,10, ambos em OKLCH.
  - As cores vizinhas precisam de separação mínima de 15 na visão normal e de 8 com protanopia e deuteranopia simuladas, porque o gráfico não pode depender só do matiz.
- **Componentes de gráfico:** dez componentes, todos com `aria-label` obrigatório, textos trocáveis por `labels` e sem cor fixa.
  - `BarChart`, com `orientation` (`vertical` ou `horizontal`), `layout` (`single`, `stacked` ou `grouped`) e `timeBucket` para eixos de hora ou dia.
  - `LineChart`, com `variant` `line`, `area` ou `stacked-area` e uma linha-guia que acompanha o ponteiro e a dica.
  - `DonutChart`, com até 6 fatias, "Outros" para as excedentes e o total no centro.
  - `ScatterChart`, para pontos em dois eixos numéricos, com uma cor por série.
  - `Heatmap`, com a intensidade derivada de `chart1`, para cruzar duas categorias, como dia e hora.
  - `StatCard`, com o número, a variação com ícone e texto (nunca só a cor) e uma tendência opcional.
  - `Sparkline`, o traço pequeno para dentro de tabelas e cartões.
  - `ChartLegend`, que liga e desliga séries sem mudar a cor das outras.
  - `ChartTooltip`, a dica que os gráficos mostram ao passar o ponteiro ou navegar pelo teclado.
  - `ChartFrame`, o quadro com título, legenda, alternância para tabela e aviso de vazio. Gráfico com duas ou mais séries fica dentro dele.
- **Regras comuns dos gráficos:** valem para todos os componentes, para que o produto não decida cor nem acessibilidade caso a caso.
  - A cor vem da posição da série em `series`, ou de `colorSlot`, nunca do valor. Da 9ª série em diante, o excedente vira "Outros", na cor neutra.
  - Cada gráfico tem uma parada de Tab, e as setas movem o foco entre as marcas.
  - `labels` troca os textos e `formatValue` formata os números. `hiddenKeys` esconde séries sem mudar as cores das outras.
- **Tipos públicos:** `BarChartProps`, `LineChartProps`, `DonutChartProps`, `ScatterChartProps`, `HeatmapProps`, `StatCardProps`, `SparklineProps`, `ChartLegendProps`, `ChartTooltipProps`, `ChartFrameProps`, `ChartSeries` e `ChartLabels`.

### Alterado

- **`ThemeTokens` aceita a paleta de gráficos inteira ou ausente.** Um tema próprio sem `chart1` a `chart8` continua compilando e usa a paleta do Ishtar Sink; uma paleta parcial é recusada pelo tipo. Assim, quem já tem tema próprio não precisa mudar nada para atualizar.
- **Como trocar a paleta:** o produto sobrescreve `--chart-1` a `--chart-8` no próprio CSS, nos dois temas, e declara os mesmos valores no objeto do tema, para a checagem conferir o que o CSS mostra. Os valores abaixo são de exemplo, não os da Vega.

```css
[data-theme='light'] {
  --chart-1: #1d4ed8;
  --chart-2: #c2410c;
  --chart-3: #0e7490;
  --chart-4: #a16207;
  --chart-5: #be185d;
  --chart-6: #15803d;
  --chart-7: #6d28d9;
  --chart-8: #b91c1c;
}

[data-theme='dark'] {
  --chart-1: #60a5fa;
  --chart-2: #fb923c;
  --chart-3: #22d3ee;
  --chart-4: #facc15;
  --chart-5: #f472b6;
  --chart-6: #4ade80;
  --chart-7: #a78bfa;
  --chart-8: #f87171;
}
```

```ts
import { checkChartPalette } from '@ishtar-sink/vega';
import { meuTema } from './tema';

it('a paleta de gráficos do tema próprio passa na checagem', () => {
  expect(checkChartPalette(meuTema)).toEqual([]);
});
```

- **Regra de tema da Vega:** a exigência de todos os tokens nos dois temas ganhou a exceção da paleta de gráficos, que é inteira ou ausente.

### Corrigido

- Nenhuma correção nesta versão.

### Removido

- Nada removido nesta versão.

## [0.3.0] - 2026-11-10

Componentes de tempo e conexão, pedidos pelo Synestia (KT-002) para simulados, contagem até a prova e uso sem internet, mas genéricos para qualquer produto do ecossistema. A versão é compatível com a 0.2.0: nenhum componente existente perdeu prop nem mudou o padrão.

### Adicionado

- **`Timer`:** cronômetro em pílula, para provas e sessões com tempo.
  - Funciona como regressivo, com `endsAt`, ou como progressivo, com a prop `direction` em `up` e `startedAt`, porque a mesma pílula serve a um simulado com prazo e a uma sessão livre.
  - O tempo vem sempre do relógio (`now`, injetável), e não de uma contagem de ticks. Assim, uma aba em segundo plano não atrasa o número.
  - No regressivo, `warnAt` define os minutos restantes que geram aviso: o aviso é anunciado ao leitor de tela, e a pílula muda para o tom de aviso. `onExpire` é chamado uma única vez quando o tempo chega a zero.
  - `hideable` mostra o botão de ocultar o tempo, para quem se distrai com o número. Esse estado pode ser controlado pelo produto, com `hidden` e `onHiddenChange`.
- **`Countdown`:** número grande de dias até uma data, para contagens como "faltam 40 dias para a prova".
  - Conta dias de calendário entre `today` e `target`, as duas em `AAAA-MM-DD`. O produto passa `today` no fuso do usuário, então o componente não depende do fuso de quem renderiza.
  - Tem os tamanhos `display` e `inline` e uma legenda opcional (`caption`).
- **`ConnectionStatus`:** selo do estado da conexão e da sincronização, para produtos que funcionam sem internet.
  - Mostra os cinco estados de `ConnectionState`: `online`, `offline`, `syncing`, `synced` e `error`. Também mostra o progresso (`progress`), os itens na fila (`pending`) e a última sincronização (`lastSyncedAt`).
  - Tem as variantes `chip`, que some quando está `online`, e `detail`, para a tela de configurações.
  - Uma `action` opcional transforma o selo inteiro num botão discreto, com o texto da ação no fim (como "Tentar de novo"). Assim, a ação não destoa das pílulas.
  - A região viva anuncia só a troca de estado. O componente não consulta a rede: o produto informa o `state`.
- **Utilitários:**
  - `formatDuration` formata milissegundos como `mm:ss`, abaixo de uma hora, ou `h:mm:ss`, o mesmo formato do `Timer`.
  - `daysBetween` conta os dias de calendário entre duas datas `AAAA-MM-DD`, a mesma conta do `Countdown`.
  - Os dois ficam disponíveis para o produto repetir o cálculo fora dos componentes.
- **Tipos públicos:** `TimerProps`, `TimerCountdownProps`, `TimerElapsedProps`, `TimerLabels`, `DurationParts`, `CountdownProps`, `CountdownLabels`, `ConnectionStatusProps`, `ConnectionStatusLabels`, `ConnectionStatusAction` e `ConnectionState`.
  - Todo texto visível pode ser trocado por `labels`, com padrão em pt-br.
  - Nenhum componente traz regra de produto: os limites, as datas e o estado vêm do produto.

### Alterado

- Nenhuma mudança em componentes existentes; compatível com a 0.2.0.

### Corrigido

- Nenhuma correção nesta versão.

### Removido

- Nada removido nesta versão.

## [0.2.0] - 2026-11-10

Lote 1 de componentes, pedido pelo Synestia (KT-001) para começar o produto, mas genérico para qualquer produto do ecossistema: ícones de interface, campos, estrutura, avisos, navegação da aplicação e texto formatado. A versão é compatível com a 0.1.0: nenhum componente existente perdeu prop nem mudou o padrão.

### Adicionado

- **Ícones de interface:** 36 ícones sobre o `lucide-react`, para que os produtos não desenhem nem importem ícones por conta própria: `HomeIcon`, `BookOpenIcon`, `LayersIcon`, `TimerIcon`, `UsersIcon`, `MenuIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ChevronDownIcon`, `ArrowLeftIcon`, `CloseIcon`, `PlusIcon`, `MinusIcon`, `DownloadIcon`, `UploadIcon`, `FlagIcon`, `RefreshIcon`, `EyeIcon`, `CheckIcon`, `CircleCheckIcon`, `InfoIcon`, `AlertTriangleIcon`, `CircleAlertIcon`, `WifiOffIcon`, `CloudCheckIcon`, `UserIcon`, `SettingsIcon`, `LogOutIcon`, `SunIcon`, `MoonIcon`, `LightbulbIcon`, `ClockIcon`, `CalendarIcon`, `PencilIcon`, `SearchIcon` e `TrashIcon`. São sempre decorativos (`aria-hidden` fixo), com traço `currentColor` e tamanho 16, 20 ou 24 (padrão 20), e têm o tipo `IconProps`.
- **Campos:**
  - `Switch`, um `button` com `role="switch"`, para ligar e desligar uma opção com efeito imediato.
  - `RadioGroup`, um `fieldset` com rádios nativos, nas variantes `default` e `card` (com marcador, descrição e tom com ícone), `readOnly`, ajuda e erro, para escolhas únicas como as alternativas de uma questão.
  - `TextAreaField`, com o mesmo visual do `TextField`, contador montado pelo produto (`counter`) e `autoResize`, para textos longos.
- **Estrutura:**
  - `CardLink` e `CardButton`, cartões inteiros clicáveis sobre o visual do `Card`, com destaque no hover e foco visível, para índices e menus.
  - `FocusHeader`, o cabeçalho das telas de foco (uma lição, um simulado), com botão de sair (`Sair` por padrão), título com reticências, posição e progresso opcional.
  - `Disclosure`, sobre o `<details>` nativo, e `Accordion`, nos modos `single` e `multiple`, para mostrar e esconder conteúdo sem JavaScript de abertura.
- **Diálogos e avisos:**
  - `BottomSheet`, uma folha sobre o `<dialog>` nativo com `showModal()`, com foco preso, fechamento por Esc, pelo fundo e pelo botão (`Fechar` por padrão), rodapé fixo, área segura, e as posições `auto`, `bottom` e `side` (no `auto`, vira painel lateral a partir de 720 px).
  - `Callout`, o aviso dentro da página, em seis tons com ícone trocável (ou removido com `icon={false}`), ação opcional no fim e `live="polite"` para anunciar mudanças.
- **Navegação:** `AppShell`, `Sidebar`, `BottomNav` e `Topbar`, para que todo produto tenha a mesma casca:
  - `AppShell` com link para pular ao conteúdo e troca abaixo de 720 px entre gaveta (`drawer`) e barra inferior (`bottom`).
  - `Sidebar` com marca, navegação "Principal", rodapé e gaveta com foco preso, Esc e `inert` quando fechada.
  - `BottomNav` de 3 a 5 destinos, com selo de contagem e aviso no console fora de produção quando a contagem sai da faixa.
  - `Topbar` com os espaços de início, centro e fim.
  - O link é do roteador do produto, por `renderLink` (`RenderNavLink`); sem ele, são `<a>` comuns. Os itens são `NavItem`.
- **Texto formatado:** `Prose`, na entrada própria `@ishtar-sink/vega/prose`, para que quem não usa Markdown não carregue o parser.
  - Renderiza a prop `markdown` com `react-markdown` e `remark-gfm`, ou estiliza os `children`, nos tamanhos `base` e `reading` (medida de 68 caracteres), com tabelas que rolam na horizontal.
  - É seguro com Markdown de qualquer origem: HTML cru é ignorado, o `rehype-sanitize` aplica a lista do que é permitido e URLs `javascript:`, `data:` e `vbscript:` são bloqueadas. Links externos saem com `rel="noopener noreferrer"` e imagens com `loading="lazy"`.
  - O produto estende por `components` e `remarkPlugins` (por exemplo, matemática). Os tipos são `ProseProps`, `ProseComponents`, `ProsePlugin` e `ProseSize`.
- **Tipos públicos:** `IconProps`, `SwitchProps`, `RadioOption`, `RadioGroupProps`, `TextAreaFieldProps`, `DisclosureProps`, `AccordionProps`, `CalloutProps`, `BottomSheetProps`, `CardLinkProps`, `CardButtonProps`, `FocusHeaderProps`, `NavItem`, `RenderNavLink`, `TopbarProps`, `SidebarProps`, `BottomNavProps` e `AppShellProps`.
- **Dependências:** `lucide-react` (ícones, licença ISC), `react-markdown`, `remark-gfm` e `rehype-sanitize` (o `Prose`). Entram em `dependencies` e ficam externas no build, para que o projeto que instala a Vega receba uma única cópia de cada uma.

### Alterado

- **`Button`:** ganha `size` (`md` ou `lg`, com 48 px de altura mínima e fonte base) e `block` (largura total do contêiner), para as ações principais das telas de celular. O padrão continua `md` e em linha.
- **`ProgressBar`:** ganha `valueText`, o texto visível e anunciado ao lado da barra (ex.: `3 de 8`), e `indeterminate`, para quando o fim não é conhecido; nesse modo o `value` é ignorado. Sem as props novas, a barra é a mesma da 0.1.0.
- **`package.json`:** o `exports` de `.` passa a declarar `types` e `import`, e ganha `./prose`, para que o TypeScript encontre os tipos das duas entradas.

### Corrigido

- Nenhuma correção nesta versão.

### Removido

- Nada removido nesta versão.

## [0.1.0] - 2026-11-10

Primeira versão da Vega, extraída do `@atria/ui` e do `@atria/theme` do Atria (commit `139d036`) e adequada às regras da biblioteca: props nativas, textos sobrescrevíveis com padrão em pt-br, estilos só com tokens e componentes sem nada fixo de um produto.

### Adicionado

- **Ações:** `Button`, `IconButton` e `MenuButton`, para que todo produto use os mesmos botões e menus, com o `aria-label` obrigatório no tipo do `IconButton`.
- **Campos:** `TextField`, `SelectField`, `Checkbox`, `SegmentedField`, `Autocomplete`, `TagField`, `ColorField` e `ColorPicker`, com `DEFAULT_COLOR_FIELD_LABELS` e as conversões `hexToRgb`, `rgbToHex`, `hslToRgb` e `rgbToHsl`, para formulários com o mesmo comportamento de erro, ajuda e teclado.
- **Data e hora:** `Calendar`, `DateField`, `TimeField`, `DateTimeField` e `PeriodField`, com `parseTime`, `maskTime` e `resolvePeriod`, com datas formatadas pelo `Intl` no locale recebido e o relógio injetável pela prop `today`, para testes determinísticos.
- **Dinheiro:** `MoneyField`, com `maskMoneyInput`, `parseMoneyInput` e `formatCents`, que guarda o valor exato em centavos e segue o locale e a moeda recebidos.
- **Estrutura:** `Card`, `PageHeader`, `Toolbar`, `Tabs`, `ViewSwitcher`, `FormGrid` e `FormActions`, para montar telas com a mesma estrutura.
- **Diálogos e avisos:** `Dialog`, `ConfirmDialog`, `Toast` e `ToastRegion`. O diálogo usa o `<dialog>` nativo com `showModal()`, e o aviso indica o tom também por ícone, não só pela cor.
- **Estados:** `EmptyState`, `LoadingState`, `Skeleton`, `ErrorState` e `ProgressBar`, com o carregamento anunciado por `aria-busy`.
- **Marca e itens:** `BrandLogo`, `Badge`, `ItemSwatch` e os ícones de visualização `ListIcon`, `GridIcon`, `ShelfIcon`, `TableIcon`, `DayIcon` e `TimelineIcon`, para que cada produto mostre a própria marca com as mesmas peças.
- **Tema Ishtar Sink:**
  - Tokens `light` e `dark`, mais `radii`, `space`, `spacing`, `fontSizes`, `motion`, `gradients`, `fonts` e `breakpoints`, espelhados em `tokens.css`, para uma única fonte da identidade.
  - Tokens novos `fontWeights`, `lineHeights` e `zIndices`, para que os componentes não tenham peso, entrelinha nem camada literais.
  - `itemPalette`, a paleta dos itens como token, no lugar da paleta fixa do Atria.
  - `--deep-gradient`.
  - `defineTheme` e `ishtarSinkTheme`, para criar um tema próprio com os mesmos tokens.
  - `checkThemeContrast`, `contrastRatio` e `CONTRAST_REQUIREMENTS`, para que um tema próprio passe pelas mesmas regras de contraste AA nos testes da aplicação.
  - Camada de marca sobrescrevível por variáveis CSS num contêiner, sem rebuild.
  - Fontes Outfit e Inter no pacote, com as licenças OFL, sem CDN em tempo de execução.
- **Tipos públicos:** os tipos das props de cada componente (como `ButtonProps` e os `AutocompleteProps`, `AutocompleteOption`, `AutocompleteSingleProps` e `AutocompleteMultipleProps` do `Autocomplete`), `PeriodRule` e os tipos do tema `Theme`, `ThemeName`, `ThemeTokens`, `ContrastRequirement` e `ContrastViolation`, para tipar wrappers e temas próprios.
- **CI e publicação:**
  - Workflow `CI` com lint, typecheck, testes e `pnpm audit --audit-level high` a cada push e pull request.
  - Workflow `Release`, que publica no npm com provenance a partir de uma tag `v*`, só pela CI, para que cada versão publicada seja rastreável até o commit que a gerou.

### Alterado (em relação ao @atria/ui)

- **Props nativas:** os componentes passam a estender as props nativas do elemento (`ComponentPropsWithRef`) e a repassar `className`, `style`, `...rest` e `ref`. Antes, a maioria aceitava só `className`. O motivo é permitir atributos `data-*`, `aria-*` e `ref` de formulário.
- **Props nativas nos campos:** `className`, `style`, `...rest` e `ref` vão para o controle, não para o invólucro.
  - O controle é o `input` em `TextField`, `TimeField`, `MoneyField`, `Autocomplete` e `TagField`; o botão gatilho em `SelectField`, `DateField`, `PeriodField` e `ColorField`; e o `fieldset` no `DateTimeField`.
  - O motivo é que o `ref` do `register` de formulário e os atributos de teste chegam ao elemento que guarda o valor.
  - Quem posicionava o campo pelo `className` precisa envolvê-lo num elemento próprio.
- **Textos visíveis viram props com padrão em pt-br:** antes, alguns eram obrigatórios e outros, fixos. Exemplos: `searchLabel` do `Toolbar` (`Buscar`), `label` do `LoadingState` (`Carregando`), e `title` (`Não foi possível carregar.`) e `retryLabel` (`Tentar de novo`) do `ErrorState`. O motivo é permitir traduzir sem mudar o componente.
- **`Autocomplete` e `TagField`:** `empty_text`, `list_label` e `remove_label` viram `emptyText`, `listLabel` e `removeLabel`, opcionais e com padrão em pt-br, porque as props seguem `camelCase`.
- **`MoneyField`:** `value_cents` vira `valueCents`, e o `onBlur` passa a ser o nativo do campo, chamado com o evento. Moedas sem duas casas decimais (como `JPY`) continuam sem suporte, como no Atria.
- **`FormActions`:** `cancel_label`, `submit_label` e `submit_disabled` viram `cancelLabel` (padrão `Cancelar`), `submitLabel` (padrão `Salvar`) e `submitDisabled`.
- **`Dialog`:** `close_on_backdrop` vira `closeOnBackdrop`, e `described_by` sai em favor do `aria-describedby` nativo, que evita duas props para a mesma coisa.
- **`ColorField` e `ColorPicker`:** `labels` vira `Partial<ColorFieldLabels>`, com padrão em pt-br. O texto da roda vem de `labels.wheelValue(hue, saturation)`, porque antes "graus" era fixo em português. A chave `hex_invalid` vira `hexInvalid`.
- **`PeriodField` e `resolvePeriod`:** os períodos rápidos deixam de ser uma lista fixa do componente.
  - `presets` é obrigatório e cada `PeriodPreset` é `{ id, label, range }`, com `range` do tipo `PeriodRule`: um inteiro de dias ou uma função que recebe `today` e devolve o intervalo.
  - `resolvePeriod(value, today, presets)` ganha o terceiro parâmetro.
  - O motivo é que o componente não fixa formatos de um produto.
- **`ErrorState`:** o botão de nova tentativa aparece sempre que há `onRetry`. No Atria, ele exigia também `retryLabel`, que agora tem padrão.
- **`BrandLogo`:** recebe a marca por `name` e `mark` (o símbolo como `ReactNode`). O "A" do Atria deixa de ser fixo no componente, para que cada produto mostre a própria marca.
- **`ItemSwatch`:** aceita `palette`. Sem ela, usa a paleta padrão do tema, gerada do token `itemPalette`, com a mesma escolha de par por `id` que o Atria.
- **`IconButton`:** o tipo passa a ter `ref` e mantém o `aria-label` obrigatório.
- **Fontes:** os arquivos são renomeados para `kebab-case`: `InterVariable.woff2` vira `inter-variable.woff2` e `Outfit-Variable.ttf` vira `outfit-variable.ttf`.
- **Estilos:** cores, raios, espaços, fontes, pesos, entrelinhas, camadas e durações literais viram tokens, para que uma marca sobrescrita alcance todos os componentes.
  - O título compacto do `PageHeader` passa de 24 px para `--font-size-xl` (21 px), e o nome do `BrandLogo` passa de 22 px para 21 px, porque o tema não tem esses tamanhos.

### Removido

- **`paletteFor` e `artPalettes` do `@atria/theme`:** substituídos pelo token `itemPalette` e pela paleta padrão do `ItemSwatch`, porque eram cores literais fora do tema.

Nenhum componente do `@atria/ui` ficou de fora.

### Corrigido

- **`Calendar`:** o título do mês saía com todas as palavras em maiúscula ("Novembro De 2026"), por causa do `text-transform: capitalize`. Agora só a primeira letra sobe.
- **`Skeleton` e `ProgressBar`:** as linhas do esqueleto e o trilho vazio da barra quase sumiam no tema escuro, com `--surface-muted` sobre o fundo. Agora usam `--surface-hover`, com contraste maior nos dois temas.
- **`TextField`, `TagField`, `SelectField` e `SegmentedField`:** os controles de largura total com `padding` estouravam o contêiner sem um reset global. Agora têm `box-sizing: border-box`.

### Migração do @atria/ui

1. Troque a dependência: remova `@atria/ui` e `@atria/theme` e instale `@ishtar-sink/vega`.
2. Importe os estilos uma vez, na entrada da aplicação: primeiro `@ishtar-sink/vega/tokens.css` (variáveis dos dois temas e fontes) e depois `@ishtar-sink/vega/styles.css` (CSS dos componentes).
3. Troque os imports de `@atria/ui` e `@atria/theme` por `@ishtar-sink/vega`.
4. Renomeie as props listadas em "Alterado": `emptyText`, `listLabel`, `removeLabel`, `valueCents`, `cancelLabel`, `submitLabel`, `submitDisabled`, `closeOnBackdrop` e `aria-describedby` no lugar de `described_by`.
5. Passe `name` e `mark` ao `BrandLogo`, e os `presets` ao `PeriodField`.
6. Troque `paletteFor` pelo `ItemSwatch` ou pelo token `itemPalette`.
7. Onde um campo era posicionado pelo `className`, envolva-o num elemento próprio.

`BrandLogo`, antes e depois:

```tsx
// Antes (@atria/ui)
<BrandLogo name="Atria" />

// Depois (@ishtar-sink/vega)
<BrandLogo
  name="Atria"
  mark={
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor">
      <path d="M3 20L12 4l9 16" />
      <path d="M8 20l4-7 4 7" />
    </svg>
  }
/>
```

`TagField` com props renomeadas, antes e depois:

```tsx
// Antes (@atria/ui)
<TagField
  label="Etiquetas"
  value={tags}
  onChange={setTags}
  list_label="Etiquetas adicionadas"
  remove_label={(tag) => `Remover ${tag}`}
/>

// Depois (@ishtar-sink/vega): os dois textos são opcionais e têm esses padrões
<TagField label="Etiquetas" value={tags} onChange={setTags} />
```
