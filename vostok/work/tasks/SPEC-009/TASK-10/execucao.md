### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-09, RF-21, CT-09, FA-02, RN-01, RN-03, RN-04, RNF-01, RNF-02, RNF-05, "Contratos e interfaces": `BoardColumnProps`)
- `vostok/work/tasks/SPEC-009/TASK-10/tecnico.md`
- `src/badge/badge.tsx` e `src/badge/badge.test.tsx` (tom por classe, teste do mapa de tons no CSS, axe, repasse de props e `ref`, CSS sem literais)
- `src/stat-card/stat-card.types.ts` (props com JSDoc em pt-br) e `src/stat-card/stat-card.constants.ts` (constantes de padrão)
- `src/theme/tokens.css` (`--s2`, `--s3`, `--s4`, `--space`, `--radius-lg`, `--radius-pill`, `--surface`, `--surface-muted`, `--text`, `--text-muted`, `--text-faint`, `--primary`, `--accent`, `--success`, `--warning`, `--danger`, `--info`, `--font-size-xs`, `--font-size-sm`, `--font-size-md`, `--font-weight-semibold`)

### Mudar

- `src/board-column/board-column.types.ts` (criar): `BoardColumnProps` do contrato da spec, com a união de `tone` escrita na prop e `BoardColumnTone`, estendendo as props nativas da `section`, com JSDoc em pt-br (RF-09).
- `src/board-column/board-column.constants.ts` (criar): tom padrão `neutral` e texto padrão do vazio "Nenhuma" (RN-03, FA-02).
- `src/board-column/board-column.tsx` (criar): componente `BoardColumn`, com o título que nomeia a coluna, o ponto de tom, a contagem opcional, os cartões e o texto de vazio (RF-09, RN-04).
- `src/board-column/board-column.module.css` (criar): coluna, cabeçalho, ponto por tom, contagem em pílula, lista de cartões e vazio, só com tokens (RF-09, RNF-02).
- `src/board-column/board-column.test.tsx` (criar): testes do componente (CT-09, RNF-01, RNF-02).

### Passos

1. `src/board-column/board-column.test.tsx` (criar): importe `readFileSync`, `join`, `render`, `screen`, `within`, `createRef`, `axe` (de `vitest-axe`), `BoardColumn` e o tipo `BoardColumnTone` de `./board-column`. Constantes: `const css = readFileSync(join(import.meta.dirname, 'board-column.module.css'), 'utf8');` e `const TONES: BoardColumnTone[] = ['primary', 'accent', 'success', 'warning', 'danger', 'info', 'neutral'];`. Apoio: `const dot = (region: HTMLElement) => region.querySelector('header [aria-hidden="true"]')`. Testes, em `describe('BoardColumn')`:
   - `it('has no axe violations')` (RNF-01): com `title="Em execução"`, `count={2}` e dois filhos `<p>Cartão A</p>` e `<p>Cartão B</p>`; e, noutro render, sem filhos; `axe(container)` sem violações nos dois.
   - `it('shows the title, the count and the cards')` (CT-09): `getByRole('region', { name: 'Em execução' })`; dentro dela, o texto `2`, `Cartão A` e `Cartão B`, nessa ordem, e nenhum `Nenhuma`.
   - `it('shows the empty text without cards')` (CT-09, FA-02): sem filhos, a região tem o texto `Nenhuma`; com `{null}` e `{false}` como filhos, também; com `labels={{ empty: 'Nada aqui' }}` e sem filhos, `Nada aqui`.
   - `it('hides the count without count and shows zero')` (CT-09): sem `count`, o `textContent` do `header` da região é `Em execução`; com `count={0}`, é `Em execução0` e o texto `0` aparece.
   - `it('uses the neutral dot without tone')` (CT-09, RN-04): sem `tone`, `dot(região)` tem a classe que contém `neutral`; com `tone="success"`, a classe contém `success`; o nome da região continua `Em execução` nos dois.
   - `it('maps each tone to its color')` (RF-09): para cada tom de `TONES` menos `neutral`, o CSS casa com `new RegExp('\\.' + tone + '\\s*\\{[^}]*background:\\s*var\\(--' + tone + '\\)')`, e casa com `/\.neutral\s*\{[^}]*background:\s*var\(--text-faint\)/`; um render com cada tom não tem violação no axe.
   - `it('passes className, style, data attributes and ref to the section')`: `ref` de `createRef<HTMLElement>()`, `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="coluna"`: a raiz é uma `SECTION` com a classe `extra` e a classe da raiz, `style.marginTop` `4px` e o `ref`.
   - `it('keeps the stylesheet free of literal colors, pixels and durations')` (RNF-02): `expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i)` e `expect(css).not.toMatch(/rgb\(/)`.
   Confira: `pnpm vitest run src/board-column` falha porque `./board-column` não existe.

2. `src/board-column/board-column.types.ts` (criar): `import type { ComponentPropsWithRef, ReactNode } from 'react';`. `export interface BoardColumnLabels { empty: string }` (JSDoc: texto mostrado sem cartões). `export interface BoardColumnProps extends Omit<ComponentPropsWithRef<'section'>, 'title' | 'children'>` com `title: string` (título da coluna, que também nomeia a região), `tone?: 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';` (escrita assim, por extenso; JSDoc: "Tom do ponto ao lado do título; o título continua sendo a pista principal. Padrão: `neutral`."), `count?: number` (JSDoc: "Sem `count`, a contagem não aparece; `0` aparece."), `children?: ReactNode` (os cartões) e `labels?: Partial<BoardColumnLabels>`. Depois, `export type BoardColumnTone = NonNullable<BoardColumnProps['tone']>;`.

3. `src/board-column/board-column.constants.ts` (criar): `import type { BoardColumnLabels, BoardColumnTone } from './board-column.types';`, `export const DEFAULT_BOARD_COLUMN_TONE: BoardColumnTone = 'neutral';` e `export const DEFAULT_BOARD_COLUMN_LABELS: BoardColumnLabels = { empty: 'Nenhuma' };`.

4. `src/board-column/board-column.tsx` (criar): `export function BoardColumn({ title, tone = DEFAULT_BOARD_COLUMN_TONE, count, children, labels, className, ...rest }: BoardColumnProps)`, com `const titleId = useId();`, `const texts = { ...DEFAULT_BOARD_COLUMN_LABELS, ...labels };` e `const hasCards = Children.toArray(children).length > 0;`. Devolve `<section aria-labelledby={titleId} {...rest} className={[styles.root, className].filter(Boolean).join(' ')}>` com:
   - `<header className={styles.header}>` com `<span aria-hidden="true" className={[styles.dot, styles[tone]].join(' ')} />`, `<span id={titleId} className={styles.title}>{title}</span>` e, só com `count !== undefined`, `<span className={styles.count}>{count}</span>`.
   - Com `hasCards`, `<div className={styles.cards}>{children}</div>`; senão, `<p className={styles.empty}>{texts.empty}</p>`.
   Reexporte `export type { BoardColumnLabels, BoardColumnProps, BoardColumnTone } from './board-column.types';`. Confira: `pnpm vitest run src/board-column` passa, salvo os testes de CSS.

5. `src/board-column/board-column.module.css` (criar), só com tokens:
   - `.root { display: flex; flex-direction: column; gap: var(--s3); min-width: 0; padding: var(--s4); border-radius: var(--radius-lg); background: var(--surface-muted); color: var(--text); font-family: var(--font-body); }`
   - `.header { display: flex; align-items: center; gap: var(--s2); }`
   - `.dot { flex: none; width: var(--s2); height: var(--s2); border-radius: var(--radius-pill); }` e um bloco por tom: `.primary { background: var(--primary); }`, `.accent { background: var(--accent); }`, `.success { background: var(--success); }`, `.warning { background: var(--warning); }`, `.danger { background: var(--danger); }`, `.info { background: var(--info); }` e `.neutral { background: var(--text-faint); }`.
   - `.title { flex: 1; min-width: 0; font-size: var(--font-size-md); font-weight: var(--font-weight-semibold); overflow-wrap: anywhere; }`
   - `.count { flex: none; padding: calc(var(--space) / 2) var(--s2); border-radius: var(--radius-pill); background: var(--surface); color: var(--text); font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); font-variant-numeric: tabular-nums; }`
   - `.cards { display: flex; flex-direction: column; gap: var(--s2); }`
   - `.empty { margin: 0; color: var(--text-muted); font-size: var(--font-size-sm); }`
   Confira: `pnpm vitest run src/board-column` passa inteiro.

6. Rode `pnpm exec prettier --write src/board-column` e os comandos da Verificação até a contagem de linhas. Confira: todos com código 0 e `OK: arquivos de produção com até 200 linhas`.
