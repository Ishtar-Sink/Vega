# Vega

Biblioteca de componentes React e temas do ecossistema [Ishtar Sink](https://github.com/Ishtar-Sink). Todo produto da organização monta a interface com as mesmas peças (botões, campos, diálogos, avisos, abas, cartões) e recebe daqui o tema. O tema do Ishtar Sink é o padrão: quando ele muda aqui, todos os produtos que o usam acompanham na próxima atualização. Quem precisar pode trocar a paleta pela sua.

Código aberto (AGPL-3.0) e aberto a qualquer projeto, dentro ou fora do ecossistema.

A Vega nasce da extração do `@atria/ui` e do `@atria/theme`, a biblioteca e o tema que o [Atria](https://github.com/Ishtar-Sink/Atria) construiu para a própria interface, e é publicada como `@ishtar-sink/vega`. As mudanças de cada versão estão no [CHANGELOG](CHANGELOG.md).

## Temas

- **Tema Ishtar Sink, padrão.** É a paleta das [diretrizes do ecossistema](https://github.com/Ishtar-Sink/.github/blob/main/docs/identidade-ecossistema.md), nos temas claro e escuro, junto com a tipografia (Outfit e Inter), os raios, o espaço e o movimento.
- **Paleta própria.** Uma aplicação cria o próprio tema com a API de tema da Vega, preenchendo os mesmos tokens (`bg`, `surface`, `primary`, `success`, os `*Soft`…) nos dois temas, e passa esse tema para os componentes. Nenhum componente tem cor fixa.
- **Contraste verificado.** A Vega traz as verificações de contraste que o tema padrão usa (AA para texto), para que um tema próprio passe pelas mesmas regras nos testes da aplicação.
- **Troca em tempo de execução.** A camada de marca pode ser sobrescrita sem rebuild, o que permite o white label por instância nos produtos que o oferecem.
- **Paleta de gráficos.** Oito cores categóricas nos dois temas, a escura ainda provisória. Ela é opcional num tema próprio e, para trocá-la, basta sobrescrever as variáveis `--chart-*`, sem rebuild.
- **Fonte mono.** A variável `--font-mono` e o token `fonts.mono` usam a pilha mono do sistema (`ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, 'Liberation Mono', monospace`, desde a 0.6.0), para identificadores e códigos, sem arquivo de fonte no pacote.

## Componentes

| Grupo | Componentes e funções |
|---|---|
| Ações | `Button` (com `size` e `block` desde a 0.2.0 e `variant="danger"` e `icon` desde a 0.5.0), `IconButton`, `MenuButton` |
| Campos | `TextField`, `SelectField`, `Checkbox`, `SegmentedField` (com `tone` por opção desde a 0.6.0), `Autocomplete`, `TagField`, `ColorField`, `ColorPicker`, `DEFAULT_COLOR_FIELD_LABELS`, `hexToRgb`, `rgbToHex`, `hslToRgb`, `rgbToHsl`; na 0.2.0, `Switch`, `RadioGroup`, `TextAreaField`; na 0.6.0, `NumberField`, `MultiSelect`, `FileDrop` |
| Data e hora | `Calendar`, `DateField`, `TimeField`, `DateTimeField`, `PeriodField`, `parseTime`, `maskTime`, `resolvePeriod` |
| Dinheiro | `MoneyField`, `maskMoneyInput`, `parseMoneyInput`, `formatCents` |
| Estrutura | `Card`, `PageHeader`, `Toolbar`, `Tabs` (com `variant="pill"` e `count` desde a 0.5.0), `ViewSwitcher`, `FormGrid`, `FormActions`; na 0.2.0, `CardLink`, `CardButton`, `FocusHeader`, `Disclosure`, `Accordion` |
| Diálogos e avisos | `Dialog`, `ConfirmDialog`, `Toast` (com `onDismiss` e `dismissLabel` desde a 0.6.0), `ToastRegion`; na 0.2.0, `BottomSheet`, `Callout`; na 0.6.0, `Popover`, `Tooltip`, `ConfirmPopover`, `SplitDialog` |
| Estados | `EmptyState`, `LoadingState`, `Skeleton`, `ErrorState`, `ProgressBar` (com `valueText` e `indeterminate` desde a 0.2.0 e `tone` e `size="compact"` desde a 0.5.0) |
| Marca e itens | `BrandLogo`, `Badge`, `ItemSwatch`, `ListIcon`, `GridIcon`, `ShelfIcon`, `TableIcon`, `DayIcon`, `TimelineIcon` |
| Ícones de interface | Os 38 da seção [Ícones](#ícones), na 0.2.0; `FileIcon` e `KanbanIcon` na 0.5.0 |
| Navegação | `AppShell` (com `aside`, `asideMode`, `onAsideModeChange` e `asideLabel` desde a 0.6.0), `Sidebar` (com `children` desde a 0.5.0), `BottomNav`, `Topbar`, na 0.2.0; na 0.6.0, `Breadcrumbs`, `TreeView` |
| Conteúdo | `Prose`, na 0.2.0, pela entrada `@ishtar-sink/vega/prose` |
| Tempo e conexão | `Timer`, `Countdown`, `ConnectionStatus`, `formatDuration`, `daysBetween`, na 0.3.0 |
| Gráficos | `BarChart`, `LineChart`, `DonutChart`, `ScatterChart`, `Heatmap`, `StatCard` (com `highlight` desde a 0.5.0), `Sparkline`, `ChartLegend`, `ChartTooltip`, `ChartFrame`, `checkChartPalette`, `CHART_TOKENS`, na 0.4.0 |
| Dados e quadro | `DataTable` (com `sort` e `hideHeader` por coluna, `groups`, `onRowActivate` e `rowExpanded` desde a 0.6.0), `DescriptionList`, `BoardColumn`, `BoardCard`, `CountStrip`, `PagerNav`, na 0.5.0 |
| Andamento e conferência | `StepList`, `Timeline`, `SegmentedProgress`, `CheckList`, `ReviewChecklist`, na 0.6.0 |
| Código e atalhos | `CodeBlock`, `CodeCompare`, `CopyButton`, `Kbd`, `ShortcutLegend`, na 0.6.0 |
| Arquivos e mídia | `AttachmentList`, `ImageViewer`, `VideoPlayer`, na 0.6.0 |

Os grupos Ações, Campos, Data e hora, Dinheiro, Estrutura, Diálogos e avisos, Estados e Marca e itens entraram na 0.1.0; o que a tabela marca com 0.2.0, e os grupos Ícones de interface, Navegação e Conteúdo, entraram na 0.2.0; o grupo Tempo e conexão entrou na 0.3.0; o grupo Gráficos entrou na 0.4.0; o grupo Dados e quadro entrou na 0.5.0; os grupos Andamento e conferência, Código e atalhos e Arquivos e mídia entraram na 0.6.0.

## Princípios

- **Uma fonte para a identidade.** Os componentes leem os tokens do tema e não declaram cor, raio, espaço nem fonte próprios.
- **Acessível por padrão.** Cada componente é testado com axe e com navegação por teclado, e o contraste dos tokens é verificado em AA.
- **Tema claro e escuro.** Os dois funcionam sem configuração, com o claro como padrão.
- **Sem dependência de serviço externo.** Fontes e ícones vêm junto com o pacote, nunca de um CDN em tempo de execução.
- **Nenhum produto do ecossistema recria um componente que já existe aqui.** Se faltar algo, o componente entra na Vega, não no produto.

## Instalação

```bash
pnpm add @ishtar-sink/vega react react-dom
```

`react` e `react-dom` `^19.3.1` são peer dependencies.

## Estilos

```ts
import '@ishtar-sink/vega/tokens.css';
import '@ishtar-sink/vega/styles.css';
```

O `tokens.css` traz as variáveis dos dois temas e as fontes; o `styles.css`, o CSS dos componentes. Importe os dois uma vez, na entrada da aplicação, nessa ordem.

O tema claro é o padrão. Para o escuro, use `data-theme="dark"` num elemento ancestral, como o `<html>`. A marca pode ser sobrescrita por variáveis como `--primary` num contêiner, sem rebuild.

## Uso

```tsx
import { Button, Card } from '@ishtar-sink/vega';

export function Exemplo() {
  return (
    <Card>
      <Button variant="primary">Salvar</Button>
    </Card>
  );
}
```

## Ícones

Os 38 ícones de interface vêm do [Lucide](https://lucide.dev), pelo pacote `lucide-react` (licença ISC), com os nomes da Vega: `HomeIcon`, `BookOpenIcon`, `LayersIcon`, `TimerIcon`, `UsersIcon`, `MenuIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ChevronDownIcon`, `ArrowLeftIcon`, `CloseIcon`, `PlusIcon`, `MinusIcon`, `DownloadIcon`, `UploadIcon`, `FlagIcon`, `RefreshIcon`, `EyeIcon`, `CheckIcon`, `CircleCheckIcon`, `InfoIcon`, `AlertTriangleIcon`, `CircleAlertIcon`, `WifiOffIcon`, `CloudCheckIcon`, `UserIcon`, `SettingsIcon`, `LogOutIcon`, `SunIcon`, `MoonIcon`, `LightbulbIcon`, `ClockIcon`, `CalendarIcon`, `PencilIcon`, `SearchIcon`, `TrashIcon`, `FileIcon` e `KanbanIcon`.

Os ícones são sempre decorativos (`aria-hidden`), usam a cor do texto (`currentColor`) e têm tamanho 16, 20 ou 24, com 20 por padrão. O nome acessível fica no elemento que contém o ícone.

```tsx
import { Button, HomeIcon } from '@ishtar-sink/vega';

export function Inicio() {
  return (
    <Button variant="primary">
      <HomeIcon size={16} />
      Início
    </Button>
  );
}
```

## Texto formatado (Prose)

O `Prose` sai numa entrada própria, `@ishtar-sink/vega/prose`, para que quem não usa Markdown não carregue o parser. O HTML cru do texto é ignorado, e links com `javascript:`, `data:` ou `vbscript:` são bloqueados.

```tsx
import { Prose } from '@ishtar-sink/vega/prose';

export function Licao({ texto }: { texto: string }) {
  return <Prose markdown={texto} size="reading" />;
}
```

Extensões do produto, como fórmulas de matemática, entram por `remarkPlugins` (sintaxe nova) e `components` (como cada elemento é renderizado), sem mudar a Vega.

## Tempo e conexão

O `Timer` calcula o tempo pelo relógio, e não por ticks. Ele funciona como regressivo, com `endsAt`, ou como progressivo, com `direction="up"` e `startedAt`.

O `Countdown` conta os dias de calendário entre `today` e `target`. O produto passa `today` já no fuso do usuário.

O `ConnectionStatus` mostra o estado em `chip` ou `detail`. Ele não consulta a rede: o produto informa o `state`.

```tsx
import { ConnectionStatus, Countdown, Timer } from '@ishtar-sink/vega';

export function Simulado({ fim, hoje, entregar }: { fim: number; hoje: string; entregar: () => void }) {
  return (
    <>
      <Timer endsAt={fim} warnAt={[30, 10, 5]} onExpire={entregar} />
      <Countdown target="2026-12-20" today={hoje} caption="para a prova" />
      <ConnectionStatus state="syncing" progress={{ done: 3, total: 8 }} />
    </>
  );
}
```

## Gráficos

Os gráficos são SVG próprio, sem dependência nova. A cor de cada série vem da paleta categórica, que tem oito posições nos dois temas. A escura é provisória até a spec do novo tema escuro.

| Token | Variável CSS | Claro | Escuro (provisório) |
|---|---|---|---|
| `chart1` | `--chart-1` | `#6D4CE2` | `#9887EF` |
| `chart2` | `--chart-2` | `#F47230` | `#E76624` |
| `chart3` | `--chart-3` | `#0891B2` | `#06A3C4` |
| `chart4` | `--chart-4` | `#F2A600` | `#D28E05` |
| `chart5` | `--chart-5` | `#EE7FAC` | `#E24D8B` |
| `chart6` | `--chart-6` | `#008A17` | `#0AAC23` |
| `chart7` | `--chart-7` | `#257DE0` | `#338CED` |
| `chart8` | `--chart-8` | `#EC4647` | `#EB6263` |

Regras de uso:

- A cor segue a posição da série em `series`, nunca o valor. Esconder uma série não muda a cor das outras.
- O limite é de oito cores: da 9ª série em diante, o excedente vira "Outros", na cor neutra.
- Gráfico com duas ou mais séries fica dentro de um `ChartFrame`, que garante a legenda e a tabela, porque três das cores claras ficam abaixo de 3:1 contra o fundo.
- As cores de estado (`success`, `warning`, `danger`, `info`) nunca viram série.
- Nada de dois eixos verticais no mesmo gráfico.

```tsx
import { BarChart, ChartFrame } from '@ishtar-sink/vega';

const series = [
  { key: 'aprovadas', name: 'Aprovadas' },
  { key: 'recusadas', name: 'Recusadas' },
] as const;

const dados = [
  { dia: 'Seg', aprovadas: 12, recusadas: 3 },
  { dia: 'Ter', aprovadas: 18, recusadas: 5 },
  { dia: 'Qua', aprovadas: 9, recusadas: 2 },
];

const colunas = [
  { key: 'dia', header: 'Dia', value: (d: (typeof dados)[number]) => d.dia },
  { key: 'aprovadas', header: 'Aprovadas', value: (d: (typeof dados)[number]) => d.aprovadas },
  { key: 'recusadas', header: 'Recusadas', value: (d: (typeof dados)[number]) => d.recusadas },
];

export function Pedidos() {
  return (
    <ChartFrame title="Pedidos por dia" series={series} data={dados} columns={colunas}>
      {({ hiddenKeys }) => (
        <BarChart
          aria-label="Pedidos por dia"
          data={dados}
          series={series}
          x={(d) => d.dia}
          value={(d, k) => d[k]}
          layout="stacked"
          hiddenKeys={hiddenKeys}
        />
      )}
    </ChartFrame>
  );
}
```

A paleta é opcional num tema próprio: sem ela, vale a do Ishtar Sink. Para trocá-la, o produto sobrescreve `--chart-1` a `--chart-8` nos dois temas, com valores de exemplo como estes, e declara os mesmos valores no objeto do tema.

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

Um teste da aplicação confere que a paleta própria passa nas mesmas regras da padrão:

```ts
import { checkChartPalette } from '@ishtar-sink/vega';
import { meuTema } from './tema';

it('a paleta de gráficos do tema próprio passa na checagem', () => {
  expect(checkChartPalette(meuTema)).toEqual([]);
});
```

## Dados e quadro

Componentes para listas, tabelas e quadros de qualquer produto. Todos os textos vêm por props, com padrão em pt-br, e o tom do `BoardColumn` vem sempre acompanhado do título, nunca sozinho como cor.

```tsx
import {
  BoardCard,
  BoardColumn,
  CountStrip,
  DataTable,
  DescriptionList,
  PagerNav,
} from '@ishtar-sink/vega';

interface Tarefa {
  id: string;
  titulo: string;
  estado: string;
}

export function Painel({ tarefas }: { tarefas: readonly Tarefa[] }) {
  return (
    <>
      <CountStrip
        label="Tarefas por estado"
        items={[
          { id: 'abertas', label: 'Abertas', count: tarefas.length },
          { id: 'feitas', label: 'Feitas', count: 0 },
        ]}
      />
      <DataTable
        caption="Tarefas"
        columns={[
          { id: 'titulo', header: 'Título', cell: (t) => t.titulo },
          { id: 'estado', header: 'Estado', cell: (t) => t.estado, align: 'end' },
        ]}
        rows={tarefas}
        rowKey={(t) => t.id}
        rowHref={(t) => `/tarefas/${t.id}`}
        empty="Nenhuma tarefa."
      />
      <BoardColumn title="Em andamento" tone="info" count={1}>
        <BoardCard
          eyebrow="TASK-01"
          title="Montar o painel"
          facts={['2 arquivos', '3 testes']}
          href="/tarefas/TASK-01"
        />
      </BoardColumn>
      <DescriptionList
        items={[
          { label: 'Responsável', value: 'Desenvolvedor' },
          { label: 'Estado', value: 'Em andamento' },
        ]}
      />
      <PagerNav next={{ label: 'Próxima tarefa', href: '/tarefas/TASK-02' }} />
    </>
  );
}
```

Na `DataTable`, o link da linha fica na primeira coluna, que não pode ter elemento interativo; um botão nas outras células não navega. Para uma ação em vez de um link, use `onRowActivate` no lugar de `rowHref`: ela responde ao clique, ao Enter e ao espaço, e não dispara quando o usuário seleciona o texto da linha.

### Densidade

Sem nenhum atributo, as linhas da `DataTable` usam a fonte `md` e o espaço `--s4`. Com `data-density="compact"` num elemento ancestral, como a página ou só o contêiner da tabela, elas passam à fonte `sm` e ao espaço `--s3`.

```tsx
<div data-density="compact">
  <DataTable caption="Tarefas" columns={colunas} rows={tarefas} rowKey={(t) => t.id} />
</div>
```

## Arquivos e código

O `FileDrop` valida o tipo (`accept`) e o tamanho (`maxSize`) e entrega só os arquivos aceitos. Sem `multiple`, ele entrega o primeiro e mostra um aviso para cada um dos demais, por passar da quantidade; o texto vem de `labels.rejectedCount`.

No `CodeCompare`, cada lado tem o rótulo visível (`label`) e aceita `blockLabel`, o nome acessível do código quando ele rola (`maxLines`) e não tem `caption`. Sem `blockLabel`, o nome é "Código: " seguido do rótulo.

## Tema próprio

```ts
import { dark, defineTheme, light } from '@ishtar-sink/vega';

export const meuTema = defineTheme({
  light: { ...light, primary: '#115e59' },
  dark: { ...dark, primary: '#5eead4' },
});
```

Um teste da aplicação confere que o tema passa nas mesmas regras de contraste do tema padrão:

```ts
import { checkThemeContrast } from '@ishtar-sink/vega';
import { meuTema } from './tema';

it('o tema próprio passa no contraste AA', () => {
  expect(checkThemeContrast(meuTema)).toEqual([]);
});
```

## Figma

Os tokens e os componentes da Vega também estão no Figma, no arquivo "Vega", para desenhar telas e propor mudanças sem escrever código. O link do arquivo, o mapa de cada componente e o caminho de um desenho até uma spec estão em [docs/figma.md](docs/figma.md).

## Sobre o nome

Vega, a estrela mais brilhante da Lira, é a referência de brilho da astronomia: por séculos, o brilho de todas as outras estrelas foi medido em relação a ela, que é o ponto zero da escala de magnitude. A biblioteca é a referência visual contra a qual todos os produtos do Ishtar Sink se medem, mesmo os que escolhem uma cor própria.

## Licença

[AGPL-3.0](LICENSE).
