### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-03, RF-04, RF-21, RN-02, RNF-01, RNF-02, RNF-05, CT-03, CT-04, CB-02, "Contratos e interfaces": `ProgressBarProps`)
- `vostok/work/tasks/SPEC-009/TASK-02/tecnico.md`
- `src/progress-bar/progress-bar.tsx`, `src/progress-bar/progress-bar.module.css`, `src/progress-bar/progress-bar.test.tsx`
- `src/badge/badge.test.tsx` (linha 71: teste que recusa cor, `px` e `ms` literais no `*.module.css`)
- `src/theme/tokens.css` (`--success`, `--primary`, `--space`, `--s2`)

### Mudar

- `src/progress-bar/progress-bar.test.tsx` (alterar): testes do tom `success`, do formato compacto, da barra compacta com `max` 0, do padrão sem mudança e dos estilos só com tokens (CT-03, CT-04, CB-02, RN-02, RNF-01, RNF-02).
- `src/progress-bar/progress-bar.tsx` (alterar): props `tone?: 'primary' | 'success'` e `size?: 'default' | 'compact'`, com as classes na barra e no envoltório do texto (RF-03, RF-04).
- `src/progress-bar/progress-bar.module.css` (alterar): classes `.success`, `.compact` e `.inline`, só com tokens (RF-03, RF-04, RNF-02).

### Passos

1. `src/progress-bar/progress-bar.test.tsx` (alterar): acrescente um `describe('ProgressBar tone and size', ...)` no fim, com `const css = readFileSync(join(import.meta.dirname, 'progress-bar.module.css'), 'utf8');` (use os imports que o arquivo já tem; acrescente `readFileSync` e `join` se faltarem) e os testes:
   - `it('paints the fill with the success token')` (CT-03): `<ProgressBar label="Tarefas" value={3} max={5} tone="success" />`: o `progressbar` tem `className` que casa com `/success/`; no CSS, o bloco `/\.success \.fill\s*\{([^}]*)\}/` contém `background: var(--success)`.
   - `it('draws a thin bar with the value text on the same line when compact')` (CT-04): `<ProgressBar label="Tarefas" value={3} max={5} size="compact" valueText="3/5" />`: o `progressbar` tem `className` com `/compact/` e `aria-valuetext="3/5"`; o `parentElement` dele tem `className` com `/inline/`; `getByText('3/5')` existe; no CSS, o bloco `/\.compact\s*\{([^}]*)\}/` contém `height: var(--space)` e o bloco `/\.inline\s*\{([^}]*)\}/` contém `flex-direction: row` e `align-items: center`.
   - `it('shows an empty compact bar without dividing by zero')` (CB-02): `<ProgressBar label="Tarefas" value={0} max={0} size="compact" valueText="0/0" />`: o `span` filho do `progressbar` tem `style.width` igual a `'0%'`, o `progressbar` tem `aria-valuemax="0"` e `getByText('0/0')` existe.
   - `it('keeps the primary tone and the default size by default')` (RN-02): `<ProgressBar label="Tarefas" value={3} max={5} valueText="3/5" />`: o `className` do `progressbar` não casa com `/success|compact/` e o do `parentElement` não casa com `/inline/`.
   - `it('has no axe violations as a compact success bar')` (RNF-01): `<ProgressBar label="Tarefas" value={5} max={5} size="compact" tone="success" valueText="5/5" />` sem violações no `axe`.
   - `it('uses no literal color, size or duration in the styles')` (RNF-02): `css` não contém `rgb(` e não casa com `/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i`.
   Confira: `pnpm vitest run src/progress-bar` falha nos testes de tom e de formato.

2. `src/progress-bar/progress-bar.tsx` (alterar):
   - Em `ProgressBarProps`, depois de `indeterminate`: `/** Tom da barra preenchida. Padrão: primary. */ tone?: 'primary' | 'success';` e `/** compact: barra fina com o texto do valor na mesma linha. Padrão: default. */ size?: 'default' | 'compact';`,, em JSDoc de bloco.
   - Desestruture `tone = 'primary'` e `size = 'default'` antes de `className`.
   - `const classes = [styles.root, indeterminate && styles.indeterminate, tone === 'success' && styles.success, size === 'compact' && styles.compact, className].filter(Boolean).join(' ');`
   - No envoltório com texto: `<div className={[styles.labeled, size === 'compact' && styles.inline].filter(Boolean).join(' ')}>`.
   O cálculo de `percent` não muda: com `max` 0 ele já dá 0 (CB-02).
   Confira: `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/progress-bar/'` não imprime nada.

3. `src/progress-bar/progress-bar.module.css` (alterar): logo depois do bloco `.fill`, acrescente `.success .fill { background: var(--success); }` e `.compact { height: var(--space); }`; logo depois do bloco `.labeled`, acrescente `.inline { flex-direction: row; align-items: center; gap: var(--s2); }` e `.inline > .root { flex: 1; }`. Rode `pnpm exec prettier --write src/progress-bar`. Confira: `pnpm vitest run src/progress-bar` passa inteiro.

4. Verificação do código (rodar): rode os comandos da Verificação. Confira: todos com código 0.
