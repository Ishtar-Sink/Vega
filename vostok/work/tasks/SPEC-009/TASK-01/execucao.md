### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-01, RF-02, RF-21, RN-02, RN-04, RNF-01, RNF-02, RNF-05, CT-01, CT-02, CB-04, "Contratos e interfaces": `ButtonVariant` e `ButtonProps`)
- `vostok/work/tasks/SPEC-009/TASK-01/tecnico.md`
- `src/button/button.tsx`, `src/button/button.module.css`, `src/button/button.test.tsx`
- `src/badge/badge.test.tsx` (linha 71: teste que lê o `*.module.css` e recusa cor, `px` e `ms` literais)
- `src/icons/interface-icons.tsx` (`SearchIcon`, `TrashIcon`, `PlusIcon`) e `src/icons/icon.types.ts` (`size` 16, 20 ou 24)
- `src/theme/tokens.css` (`--danger`, `--danger-soft`, `--surface`, `--space`)

### Mudar

- `src/button/button.test.tsx` (alterar): testes da variante `danger`, do `icon`, do ícone trocado pelo indicador com `loading`, do desenho padrão sem mudança e dos estilos só com tokens (CT-01, CT-02, CB-04, RN-02, RNF-01, RNF-02).
- `src/button/button.tsx` (alterar): `'danger'` em `ButtonVariant` e a prop `icon?: ReactNode`, desenhada antes do rótulo num `span` com `aria-hidden`, e trocada pelo indicador com `loading` (RF-01, RF-02).
- `src/button/button.module.css` (alterar): classes `.danger`, `.danger:hover`, `.danger[aria-busy='true']` e `.icon`, só com tokens (RF-01, RF-02, RNF-02).

### Passos

1. `src/button/button.test.tsx` (alterar): acrescente `import { SearchIcon } from '../icons/interface-icons';` e, no `describe('Button', ...)`, os testes:
   - `it('has no axe violations in the danger variant, also loading')` (CT-01, RNF-01): `<><Button variant="danger">Excluir</Button><Button variant="danger" loading>Excluindo</Button></>` sem violações no `axe`.
   - `it('applies the danger variant with danger tokens')` (CT-01): `Button variant="danger"` com nome `Excluir` tem `className` que casa com `/danger/`; no CSS, o bloco `/\.danger\s*\{([^}]*)\}/` contém `border-color: var(--danger)`, `background: var(--surface)` e `color: var(--danger)`.
   - `it('keeps the danger tone and the accessible name while loading')` (CB-04): `Button variant="danger" loading` com o texto `Excluir`: `getByRole('button', { name: 'Excluir' })` existe, tem `aria-busy="true"` e `className` com `/danger/`; no CSS, o bloco `/\.danger\[aria-busy='true'\]\s*\{([^}]*)\}/` contém `border-color: var(--danger)`, `background: var(--surface)` e `color: var(--danger)`, e esse bloco vem depois de `.root:disabled` no arquivo (`css.indexOf(...)` maior).
   - `it('draws the icon before the label, hidden from assistive tech')` (CT-02): `<Button icon={<SearchIcon size={16} data-testid="icone" />}>Buscar</Button>`: o botão de nome `Buscar` tem como `firstElementChild` um `span` com `data-button-icon`, `aria-hidden="true"` e a classe que casa com `/icon/`, que contém `getByTestId('icone')`.
   - `it('shows the spinner in place of the icon while loading')` (CT-02): `<Button loading icon={<SearchIcon size={16} />}>Buscar</Button>`: não existe `[data-button-icon]` e o `firstElementChild` do botão tem `data-button-spinner`.
   - `it('keeps the default design without icon or danger')` (RN-02): `<Button>Salvar</Button>` não tem `[data-button-icon]` e o `className` não casa com `/danger/`.
   No `describe('Button styles', ...)`:
   - `it('uses no literal color, size or duration in the styles')` (RNF-02): `css` não contém `rgb(` e não casa com `/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i`.
   Confira: `pnpm vitest run src/button` falha nos testes novos de `danger` e de ícone.

2. `src/button/button.tsx` (alterar):
   - `import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';`.
   - `export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'muted' | 'success' | 'danger';` (escrita nessa forma, numa linha).
   - Em `ButtonProps`, depois de `block`: `/** Ícone desenhado antes do rótulo, escondido do leitor de tela; carregando, o indicador ocupa o lugar dele. */ icon?: ReactNode;`, em JSDoc de bloco no mesmo estilo das outras props.
   - Desestruture `icon` junto das outras props (antes de `...rest`), para ele não ir ao `button`.
   - No JSX, troque o bloco do indicador por: `{loading ? (<span className={styles.spinner} aria-hidden="true" data-button-spinner="" />) : icon !== undefined && icon !== null ? (<span className={styles.icon} aria-hidden="true" data-button-icon="">{icon}</span>) : null}` e depois `{children}`. Se o ESLint pedir, extraia a condição para uma constante `const leading = ...` antes do `return`, com o mesmo resultado.
   Confira: `pnpm vitest run src/button` passa, salvo os testes que leem `.danger` e `.icon` no CSS.

3. `src/button/button.module.css` (alterar): logo depois do bloco `.success[aria-pressed='true']:hover:not(:disabled)`, acrescente `.danger { border-color: var(--danger); background: var(--surface); color: var(--danger); }` e `.danger:hover:not(:disabled) { background: var(--danger-soft); }`; logo depois de `.spinner { ... }` e antes de `@keyframes`, `.icon { display: inline-flex; flex: none; }`; e no fim do arquivo, depois de `.primary[aria-busy='true']`, `.danger[aria-busy='true'] { border-color: var(--danger); background: var(--surface); color: var(--danger); }`. Rode `pnpm exec prettier --write src/button`. Confira: `pnpm vitest run src/button` passa inteiro e `wc -l < src/button/button.module.css` fica em até 200.

4. Verificação do código (rodar): rode os comandos da Verificação até a contagem de linhas. Confira: todos com código 0.
