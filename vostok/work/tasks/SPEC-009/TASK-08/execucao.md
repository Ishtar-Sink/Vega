### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-06, RF-07, RF-21, CT-06, CT-07, CB-01, FA-01, RN-01, RN-03, RNF-01, RNF-02, RNF-04, RNF-05, "Contratos e interfaces": `DataTableColumn` e `DataTableProps`)
- `vostok/work/tasks/SPEC-009/TASK-08/tecnico.md`
- `src/badge/badge.test.tsx` (teste de axe, repasse de props e `ref`, e o teste que lê o `*.module.css` sem cor, px nem ms literais)
- `src/progress-bar/progress-bar.test.tsx` (testes `animates the indeterminate fill with motion tokens` e `stops the indeterminate animation with reduced motion`)
- `src/card-link/card-link.module.css` (hover com `--motion-fast` e foco com `outline` por token)
- `src/chart-frame/chart-frame.module.css` (classe `.srOnly`, texto só para leitor de tela)
- `src/stat-card/stat-card.types.ts` (props com JSDoc em pt-br)
- `src/theme/tokens.css` (`--s3`, `--s4`, `--space`, `--border`, `--surface-hover`, `--primary`, `--text`, `--text-muted`, `--font-size-sm`, `--font-size-md`, `--font-weight-semibold`, `--motion-fast`, `--motion-ease-standard`)

### Mudar

- `src/data-table/data-table.types.ts` (criar): `DataTableColumn<T>` e `DataTableProps<T>` do contrato da spec, estendendo as props nativas da `table`, com JSDoc em pt-br (RF-06, RF-07).
- `src/data-table/data-table.constants.ts` (criar): texto padrão do vazio em pt-br (RN-03, FA-01).
- `src/data-table/data-table.tsx` (criar): componente `DataTable`, com envoltório rolável, legenda, cabeçalho, linhas por `rowKey`, link da linha na primeira coluna e vazio (RF-06, RF-07, CB-01).
- `src/data-table/data-table.module.css` (criar): estilos só com tokens, rolagem lateral no envoltório, células que quebram só entre palavras, área do link que cobre a linha, células interativas acima dela, hover com transição e movimento reduzido (RF-07, RNF-02, RNF-04).
- `src/data-table/data-table.test.tsx` (criar): testes do componente (CT-06, CT-07, CB-01, RNF-01, RNF-02, RNF-04).

### Passos

1. `src/data-table/data-table.test.tsx` (criar): importe `readFileSync`, `join`, `render`, `screen`, `within`, `userEvent`, `createRef`, `vi`, `axe` (de `vitest-axe`) e `DataTable` de `./data-table`. Constantes: `const css = readFileSync(join(import.meta.dirname, 'data-table.module.css'), 'utf8');`, `type Row = { id: string; title: string; status: string; done: number }`, `const ROWS: Row[] = [{ id: 'SPEC-001', title: 'Catálogo', status: 'Aprovada', done: 3 }, { id: 'SPEC-002', title: 'Busca', status: 'Em execução', done: 1 }]` e `const COLUMNS = [{ id: 'spec', header: 'Spec', cell: (r: Row) => r.id + ' ' + r.title }, { id: 'status', header: 'Status', cell: (r: Row) => r.status }, { id: 'done', header: 'Tarefas', cell: (r: Row) => r.done, align: 'end' as const, width: '25%' }]`. Testes, em `describe('DataTable')`:
   - `it('has no axe violations')` (RNF-01): três renders, cada um com `axe(container)` sem violações: com `ROWS`; com `ROWS`, `rowHref={(r) => '/specs/' + r.id}` e uma 4ª coluna `{ id: 'acao', header: 'Ação', cell: () => <button type="button">Arquivar</button> }`; com `rows={[]}`.
   - `it('renders the caption, the headers and the rows in order')` (CT-06): `getByRole('table', { name: 'Specs' })`; 3 `columnheader` com os nomes `Spec`, `Status` e `Tarefas`, nessa ordem; `getAllByRole('row')` tem 3 itens (cabeçalho e duas linhas); as células da 2ª linha são `SPEC-001 Catálogo`, `Aprovada` e `3`, e as da 3ª, `SPEC-002 Busca`, `Em execução` e `1`.
   - `it('applies the column alignment and width')` (RF-06): o `columnheader` `Tarefas` tem a classe `alignEnd` e `style.width` `25%`; a célula `3` tem a classe `alignEnd`; o `columnheader` `Spec` tem a classe `alignStart` e `style.width` vazio.
   - `it('keeps each row element when the rows are reordered')` (RF-06): guarde o `tr` que contém `SPEC-001 Catálogo` (`getByText(...).closest('tr')`), faça `rerender` com `[ROWS[1], ROWS[0]]` e confira que o `tr` de `SPEC-001 Catálogo` é o mesmo objeto e agora é a 3ª linha.
   - `it('turns the row into a link on the first column')` (CT-07): com `rowHref`, `getAllByRole('link')` tem 2 itens; o link `SPEC-001 Catálogo` tem `href` `/specs/SPEC-001`, fica dentro da 1ª célula da linha e o `tr` dele tem a classe `linkRow`; sem `rowHref`, `queryAllByRole('link')` é vazio e nenhum `tr` tem a classe `linkRow`.
   - `it('keeps buttons of the other cells out of the link')` (CB-01, CT-07): com `rowHref` e a 4ª coluna `Ação` com `<button type="button" onClick={onArchive}>Arquivar</button>` (`onArchive = vi.fn()`); `const link = getByRole('link', { name: 'SPEC-001 Catálogo' })`; `const linkClick = vi.fn(); link.addEventListener('click', (e) => { e.preventDefault(); linkClick(); })`; o 1º botão `Arquivar` não está dentro do link (`link.contains(button)` é `false`); `await user.click(button)`: `onArchive` chamado 1 vez e `linkClick` nenhuma; teclado: o 1º `await user.tab()` põe o foco no envoltório rolável (`region` `Specs`), o seguinte no link `SPEC-001 Catálogo`, o próximo `await user.tab()` no 1º `Arquivar`, e `await user.keyboard('{Enter}')` chama `onArchive` de novo (2 vezes no total) sem chamar `linkClick`.
   - `it('shows the empty content in place of the body')` (CT-07, FA-01): `rows={[]}` e `empty="Nenhuma spec."`: os 3 `columnheader` continuam, existe uma só `cell`, com o texto `Nenhuma spec.` e `colSpan` 3; sem `empty`, a célula tem `Nenhum item.`.
   - `it('passes className, style, data attributes and ref to the table')`: `ref` de `createRef<HTMLTableElement>()`, `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="tabela"`: a raiz é um `TABLE` com a classe `extra` e a classe da raiz, `style.marginTop` `4px` e o `ref`.
   - `it('stacks the interactive cells above the row link')` (RF-07, CB-01): o CSS casa com `/\.rowLink::after\s*\{[^}]*position:\s*absolute;[^}]*inset:\s*0/`, com `/\.linkRow\s*\{[^}]*position:\s*relative/` e com uma regra iniciada por `.linkRow td:not(:first-child) :is(a, button, input, select, textarea, [tabindex])` cujo bloco tem `position: relative` e `z-index`.
   - `it('animates the row hover only with motion tokens and stops with reduced motion')` (RNF-04): todo valor de `transition` do CSS tem só `var(--motion-...)` e nomes de propriedade (nenhum `\d`), e o CSS casa com `/@media \(prefers-reduced-motion: reduce\)\s*\{[^}]*\.linkRow[^{]*\{[^}]*transition:\s*none/`.
   - `it('breaks the cells only between words and scrolls sideways')` (RF-06): `expect(css).not.toMatch(/overflow-wrap:\s*anywhere/)`; o CSS casa com `/\.scroll\s*\{[^}]*overflow-x:\s*auto/` e com `/\.scroll\s*\{[^}]*max-inline-size:\s*100%/`.
  - `it('wraps the table in a focusable, named scroll region')` (RF-06, RNF-01): a `table` `Specs` tem como pai um `div` com a classe `scroll`; esse `div` tem `role` `region`, `tabindex` `0` e `aria-labelledby` igual ao `id` do `caption` da tabela (`getByRole('region', { name: 'Specs' })` o encontra); `await user.tab()` põe o foco nele quando a tabela não tem link.
  - `it('keeps the stylesheet free of literal colors, pixels and durations')` (RNF-02): `expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i)` e `expect(css).not.toMatch(/rgb\(/)`.
   O `has no axe violations` continua com os três renders (regra `scrollable-region-focusable` inclusa). Confira: `pnpm vitest run src/data-table` falha porque `./data-table` não existe.

2. `src/data-table/data-table.types.ts` (criar): `import type { ComponentPropsWithRef, ReactNode } from 'react';`. `export interface DataTableColumn<T>` com `id: string` (chave estável da coluna), `header: string` (texto do cabeçalho), `cell: (row: T) => ReactNode` (conteúdo da célula), `align?: 'start' | 'center' | 'end'` (padrão `start`) e `width?: string` (largura CSS da coluna, como `25%`). `export interface DataTableProps<T> extends Omit<ComponentPropsWithRef<'table'>, 'children'>` com `caption: string` (legenda, lida por leitor de tela e escondida da tela), `columns: readonly DataTableColumn<T>[]`, `rows: readonly T[]`, `rowKey: (row: T) => string`, `rowHref?: (row: T) => string` (com ele, a linha inteira vira link; a primeira coluna não pode ter elemento interativo) e `empty?: ReactNode` (padrão `Nenhum item.`). Cada campo com JSDoc em pt-br dizendo isso.

3. `src/data-table/data-table.constants.ts` (criar): `export const DEFAULT_EMPTY = 'Nenhum item.';`.

4. `src/data-table/data-table.tsx` (criar): importe `useId` de `react`. `export function DataTable<T>({ caption, columns, rows, rowKey, rowHref, empty = DEFAULT_EMPTY, className, ...rest }: DataTableProps<T>)`. Mapa local `const ALIGN = { start: styles.alignStart, center: styles.alignCenter, end: styles.alignEnd };`. Dentro da função, `const captionId = useId();`. Estrutura (o `CountStrip` não tem padrão de região rolável com teclado, então vale o padrão abaixo):
   - `<div className={styles.scroll} role="region" tabIndex={0} aria-labelledby={captionId}>` envolvendo a tabela; só ele recebe esses atributos.
   - `<table {...rest} className={[styles.root, className].filter(Boolean).join(' ')}>` dentro do envoltório (o `ref`, o `style` e os `data-*` vêm no `rest` e ficam na `<table>`).
   - `<caption id={captionId} className={styles.caption}>{caption}</caption>`.
   - `<thead><tr>` com um `<th scope="col" key={column.id} className={[styles.header, ALIGN[column.align ?? 'start']].join(' ')} style={column.width ? { width: column.width } : undefined}>{column.header}</th>` por coluna.
   - `<tbody>`: sem linhas, `<tr><td className={styles.empty} colSpan={columns.length}>{empty}</td></tr>`; com linhas, um `<tr key={rowKey(row)} className={href ? styles.linkRow : undefined}>` por linha, com `href = rowHref?.(row)`, e um `<td key={column.id} className={[styles.cell, ALIGN[column.align ?? 'start']].join(' ')}>` por coluna; na coluna de índice 0 com `href`, o conteúdo vai dentro de `<a className={styles.rowLink} href={href}>{column.cell(row)}</a>`; nas demais, `column.cell(row)` direto.
   - Reexporte `export type { DataTableColumn, DataTableProps } from './data-table.types';`.
   Confira: `pnpm vitest run src/data-table` passa, salvo os testes de CSS.

5. `src/data-table/data-table.module.css` (criar), só com tokens:
   - `.root { width: 100%; border-collapse: collapse; color: var(--text); font-family: var(--font-body); font-size: var(--font-size-md); }`
   - `.caption` com o mesmo bloco de `.srOnly` de `src/chart-frame/chart-frame.module.css` (posição absoluta, largura e altura `calc(var(--space) / 4)`, `clip-path: inset(50%)`, `white-space: nowrap`).
   - `.header { padding: var(--s3) var(--s4); border-bottom: calc(var(--space) / 4) solid var(--border); color: var(--text-muted); font-size: var(--font-size-sm); font-weight: var(--font-weight-semibold); }`
   - `.scroll { max-inline-size: 100%; overflow-x: auto; }` e `.scroll:focus-visible { outline: calc(var(--space) / 2) solid var(--primary); outline-offset: calc(var(--space) / -2); }`
   - `.cell { padding: var(--s4); border-bottom: calc(var(--space) / 4) solid var(--border); vertical-align: middle; }` (sem `overflow-wrap`: a célula quebra só entre palavras) e `.empty { padding: var(--s4); color: var(--text-muted); text-align: center; }`
   - `.alignStart { text-align: start; }`, `.alignCenter { text-align: center; }`, `.alignEnd { text-align: end; }`
   - `.linkRow { position: relative; transition: background-color var(--motion-fast) var(--motion-ease-standard); }` e `.linkRow:hover { background: var(--surface-hover); }`
   - `.rowLink { color: inherit; text-decoration: none; }`, `.rowLink::after { content: ''; position: absolute; inset: 0; }` e `.rowLink:focus-visible { outline: none; }` com `.rowLink:focus-visible::after { outline: calc(var(--space) / 2) solid var(--primary); outline-offset: calc(var(--space) / -2); }`
   - `.linkRow td:not(:first-child) :is(a, button, input, select, textarea, [tabindex]) { position: relative; z-index: 1; }`
   - `@media (prefers-reduced-motion: reduce) { .linkRow { transition: none; } }`
   Confira: `pnpm vitest run src/data-table` passa inteiro.

6. Rode `pnpm exec prettier --write src/data-table` e os comandos da Verificação até a contagem de linhas. Confira: todos com código 0 e `OK: arquivos de produção com até 200 linhas`.
