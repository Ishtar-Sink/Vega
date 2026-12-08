### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-08, RF-21, CT-08, RN-01, RN-03, RNF-01, RNF-02, RNF-05, "Contratos e interfaces": `DescriptionListProps`)
- `vostok/work/tasks/SPEC-009/TASK-09/tecnico.md`
- `src/badge/badge.test.tsx` (teste de axe, repasse de props e `ref`, e o teste que lê o `*.module.css` sem cor, px nem ms literais)
- `src/stat-card/stat-card.types.ts` (props com JSDoc em pt-br)
- `src/theme/tokens.css` (`--s3`, `--s4`, `--space`, `--border`, `--text`, `--text-muted`, `--font-size-sm`, `--font-body`)

### Mudar

- `src/description-list/description-list.types.ts` (criar): `DescriptionListItem` e `DescriptionListProps` do contrato da spec, estendendo as props nativas do `dl`, com JSDoc em pt-br (RF-08).
- `src/description-list/description-list.tsx` (criar): componente `DescriptionList`, com um par `dt` e `dd` por item, agrupado numa `div` (RF-08).
- `src/description-list/description-list.module.css` (criar): linhas com rótulo e valor lado a lado e borda entre elas, só com tokens (RF-08, RNF-02).
- `src/description-list/description-list.test.tsx` (criar): testes do componente (CT-08, RNF-01, RNF-02).

### Passos

1. `src/description-list/description-list.test.tsx` (criar): importe `readFileSync`, `join`, `render`, `screen`, `createRef`, `axe` (de `vitest-axe`) e `DescriptionList` de `./description-list`. Constantes: `const css = readFileSync(join(import.meta.dirname, 'description-list.module.css'), 'utf8');` e `const ITEMS = [{ label: 'Status', value: 'Aprovada' }, { label: 'Autor', value: 'Ana' }, { label: 'Atualizada', value: '08/12/2026' }]`. Testes, em `describe('DescriptionList')`:
   - `it('has no axe violations')` (RNF-01): com `ITEMS`, `axe(container)` sem violações.
   - `it('renders one term and one description per item')` (CT-08): o `container.firstElementChild` é um `DL`; `getAllByRole('term')` tem os textos `Status`, `Autor` e `Atualizada`, nessa ordem, e `getAllByRole('definition')` tem `Aprovada`, `Ana` e `08/12/2026`.
   - `it('groups each term with its value')` (CT-08): para cada índice, o `dt` e o `dd` têm o mesmo `parentElement`, que é uma `DIV` filha direta do `dl`; o `dl` tem 3 filhos.
   - `it('accepts rich content as the value')` (RF-08): um item `{ label: 'Spec', value: <a href="/specs/SPEC-001">SPEC-001</a> }`: `getByRole('link', { name: 'SPEC-001' })` fica dentro do `dd`.
   - `it('passes className, style, data attributes and ref to the list')`: `ref` de `createRef<HTMLDListElement>()`, `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="lista"`: a raiz é um `DL` com a classe `extra` e a classe da raiz, `style.marginTop` `4px` e o `ref`.
   - `it('keeps the stylesheet free of literal colors, pixels and durations')` (RNF-02): `expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i)` e `expect(css).not.toMatch(/rgb\(/)`.
   Confira: `pnpm vitest run src/description-list` falha porque `./description-list` não existe.

2. `src/description-list/description-list.types.ts` (criar): `import type { ComponentPropsWithRef, ReactNode } from 'react';`. `export interface DescriptionListItem { label: string; value: ReactNode }`, com JSDoc (`label`: rótulo, desenhado no `dt`; `value`: valor, texto ou elemento, desenhado no `dd`). `export interface DescriptionListProps extends Omit<ComponentPropsWithRef<'dl'>, 'children'> { items: readonly DescriptionListItem[] }`, com JSDoc em `items` ("Pares de rótulo e valor, na ordem de exibição.").

3. `src/description-list/description-list.tsx` (criar): `export function DescriptionList({ items, className, ...rest }: DescriptionListProps)` devolve `<dl {...rest} className={[styles.root, className].filter(Boolean).join(' ')}>` com, para cada item e índice, `<div key={String(index) + '-' + item.label} className={styles.row}><dt className={styles.label}>{item.label}</dt><dd className={styles.value}>{item.value}</dd></div>`. Reexporte `export type { DescriptionListItem, DescriptionListProps } from './description-list.types';`. Confira: `pnpm vitest run src/description-list` passa, salvo o teste de CSS.

4. `src/description-list/description-list.module.css` (criar), só com tokens:
   - `.root { display: grid; margin: 0; color: var(--text); font-family: var(--font-body); font-size: var(--font-size-sm); }`
   - `.row { display: grid; grid-template-columns: calc(var(--space) * 28) minmax(0, 1fr); gap: var(--s4); padding-block: var(--s3); border-bottom: calc(var(--space) / 4) solid var(--border); }`
   - `.label { margin: 0; color: var(--text-muted); }`
   - `.value { margin: 0; color: var(--text); overflow-wrap: anywhere; }`
   Confira: `pnpm vitest run src/description-list` passa inteiro.

5. Rode `pnpm exec prettier --write src/description-list` e os comandos da Verificação até a contagem de linhas. Confira: todos com código 0 e `OK: arquivos de produção com até 200 linhas`.
