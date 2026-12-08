### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-13, CT-13, RN-02, "Contratos e interfaces": `fonts` e `--font-mono`)
- `vostok/work/tasks/SPEC-009/TASK-06/tecnico.md`
- `src/theme/tokens.ts` (`fonts`, `fontSizes`), `src/theme/tokens.css` (bloco `:root` comum, `--font-display` e `--font-body`)
- `src/theme/tokens.test.ts` (funções `normalize`, `block` e `sharedScales`, e o teste `tokens.css mirrors the shared scales of tokens.ts`)

### Mudar

- `src/theme/tokens.test.ts` (alterar): teste da pilha mono no TypeScript e no CSS (CT-13).
- `src/theme/tokens.ts` (alterar): `fonts.mono` com a pilha mono do sistema (RF-13).
- `src/theme/tokens.css` (alterar): `--font-mono` no bloco `:root` comum, logo depois de `--font-body` (RF-13).

### Passos

1. `src/theme/tokens.test.ts` (alterar): no `describe('tokens', ...)`, depois do teste `tokens.css mirrors the shared scales of tokens.ts`, acrescente `it('fonts.mono and --font-mono use the system mono stack')` (CT-13): `expect(fonts.mono).toBe('ui-monospace, SFMono-Regular, Menlo, Consolas, monospace')` e `expect(block(':root')['--font-mono']).toBe(normalize(fonts.mono))`. Confira: `pnpm vitest run src/theme/tokens.test.ts` falha em `fonts.mono and --font-mono use the system mono stack`.

2. `src/theme/tokens.ts` (alterar): em `fonts`, depois de `body`, acrescente `mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',`, sem aspas internas, e mantenha o `as const`. Confira: `pnpm vitest run src/theme/tokens.test.ts` ainda falha, agora só por `--font-mono` ausente no CSS.

3. `src/theme/tokens.css` (alterar): no bloco `:root` comum, logo depois da linha `--font-body: ...;`, acrescente `--font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;`. Rode `pnpm exec prettier --write src/theme`. Confira: `pnpm vitest run src/theme` passa inteiro, inclusive `tokens.css mirrors the shared scales of tokens.ts`.

4. Verificação (rodar): rode o bloco inteiro da Verificação. Confira: todos com código 0.
