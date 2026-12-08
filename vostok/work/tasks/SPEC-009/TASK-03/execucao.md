### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-05, RF-21, RN-02, RNF-01, RNF-02, RNF-05, CT-05, "Contratos e interfaces": `StatCardProps`)
- `vostok/work/tasks/SPEC-009/TASK-03/tecnico.md`
- `src/stat-card/stat-card.tsx`, `src/stat-card/stat-card.types.ts`, `src/stat-card/stat-card.module.css`, `src/stat-card/stat-card.test.tsx` (função `block` e os testes `never relies on status colors` e `colors text only with text tokens`)
- `src/badge/badge.test.tsx` (linha 71: teste que recusa cor, `px` e `ms` literais no `*.module.css`)
- `src/theme/tokens.css` (`--primary`, `--primary-soft`)

### Mudar

- `src/stat-card/stat-card.test.tsx` (alterar): testes do destaque, do padrão sem destaque, do axe com destaque e dos estilos só com tokens (CT-05, RN-02, RNF-01, RNF-02).
- `src/stat-card/stat-card.types.ts` (alterar): `highlight?: boolean` em `StatCardProps`, com JSDoc (RF-05).
- `src/stat-card/stat-card.tsx` (alterar): classe `highlight` na raiz quando `highlight` é verdadeiro (RF-05).
- `src/stat-card/stat-card.module.css` (alterar): classe `.highlight` com fundo `--primary-soft` e borda `--primary` (RF-05, RNF-02).

### Passos

1. `src/stat-card/stat-card.test.tsx` (alterar): no fim do `describe('StatCard', ...)`, acrescente:
   - `it('highlights the card with the primary tone')` (CT-05): `<StatCard label="Sessões" value={1234} highlight data-testid="cartao" />`: a raiz (`getByTestId('cartao')`) tem `className` que casa com `/highlight/`; `block('.highlight')` contém `background: var(--primary-soft)` e `border-color: var(--primary)`.
   - `it('keeps the default design without highlight')` (RN-02): `<StatCard label="Sessões" value={1234} data-testid="cartao" />`: o `className` da raiz não casa com `/highlight/`.
   - `it('has no axe violations when highlighted')` (RNF-01): `<StatCard label="Sessões" value={1234} delta={12} trend={[3, 5, 8]} highlight />` sem violações no `axe`.
   - `it('uses no literal color, size or duration in the styles')` (RNF-02): `css` não contém `rgb(` e não casa com `/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i`.
   Confira: `pnpm vitest run src/stat-card` falha em `highlights the card with the primary tone`.

2. `src/stat-card/stat-card.types.ts` (alterar): em `StatCardProps`, depois de `labels`, acrescente `/** Destaca o cartão com fundo e borda no tom primário. Padrão: false. */` e `highlight?: boolean;`. Confira: `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/stat-card/'` não imprime nada.

3. `src/stat-card/stat-card.tsx` (alterar): desestruture `highlight = false` antes de `className` e troque o `className` da raiz por `[styles.root, highlight && styles.highlight, className].filter(Boolean).join(' ')`. Confira: `pnpm vitest run src/stat-card` passa, salvo o teste que lê `.highlight` no CSS.

4. `src/stat-card/stat-card.module.css` (alterar): logo depois do bloco `.root`, acrescente `.highlight { border-color: var(--primary); background: var(--primary-soft); }`. Não use `color:` nesse bloco (o teste `colors text only with text tokens` aceita só `--text` e `--text-muted`). Rode `pnpm exec prettier --write src/stat-card`. Confira: `pnpm vitest run src/stat-card` passa inteiro.

5. Verificação do código (rodar): rode os comandos da Verificação até a contagem de linhas. Confira: todos com código 0.
