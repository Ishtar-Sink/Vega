### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-11, RF-21, CT-11, CB-03, RN-01, RN-03, RNF-01, RNF-02, RNF-05, "Contratos e interfaces": `CountStripProps`)
- `vostok/work/tasks/SPEC-009/TASK-12/tecnico.md`
- `src/card-link/card-link.test.tsx` (modelo de teste de teclado com `user-event` e de props nativas com `ref`)
- `src/badge/badge.test.tsx` (teste `keeps the stylesheet free of literal colors, pixels and durations`)
- `src/chart-core/format.utils.ts` (`defaultFormatValue`, formatação `Intl` em pt-br usada pelo `StatCard`)
- `src/theme/tokens.css` (`--space`, `--s1` a `--s3`, `--radius-sm`, `--radius-md`, `--border`, `--surface`, `--surface-muted`, `--text`, `--text-muted`, `--primary`, `--shadow-sm`)

### Mudar

- `src/count-strip/count-strip.types.ts` (criar): `CountStripItem` e `CountStripProps` do contrato da spec, mais as props nativas do `div`, com JSDoc em pt-br (RF-11).
- `src/count-strip/count-strip.tsx` (criar): componente `CountStrip`, um grupo nomeado com uma lista de rótulos e contagens, cada item botão quando tem `onSelect` (RF-11, CB-03, RN-01).
- `src/count-strip/count-strip.module.css` (criar): faixa, itens, contagem, hover e foco visível dos itens clicáveis, só com tokens (RF-11, RNF-02).
- `src/count-strip/count-strip.test.tsx` (criar): testes do componente (CT-11, CB-03, RNF-01, RNF-02).

### Passos

1. `src/count-strip/count-strip.test.tsx` (criar): importe `readFileSync`, `join`, `createRef`, `render`, `screen`, `userEvent`, `axe` e `CountStrip` de `./count-strip`; `const css = readFileSync(join(import.meta.dirname, 'count-strip.module.css'), 'utf8');`. Apoio: `const items = (onSelect = vi.fn()) => [{ id: 'run', label: 'Em execução', count: 3, onSelect }, { id: 'blocked', label: 'Bloqueadas', count: 0 }];`. Testes, dentro de `describe('CountStrip', ...)`:
   - `it('has no axe violations')` (RNF-01): `<CountStrip label="Contagem do quadro" items={items()} />`; `expect(await axe(container)).toHaveNoViolations()`.
   - `it('names the strip as a group')` (CT-11): `screen.getByRole('group', { name: 'Contagem do quadro' })` existe e contém `getAllByRole('listitem')` com 2 itens.
   - `it('shows each label with its count, including zero')` (CT-11, CB-03): o primeiro `listitem` tem o texto `Em execução 3` e o segundo, `Bloqueadas 0` (`toHaveTextContent('Bloqueadas 0')`).
   - `it('calls onSelect when a clickable item is clicked')` (CT-11): `const onSelect = vi.fn()`; `await user.click(screen.getByRole('button', { name: 'Em execução 3' }))`; `onSelect` chamado 1 vez.
   - `it('activates a clickable item with Enter and Space')`: `await user.tab()` põe o foco no botão `Em execução 3`; `await user.keyboard('{Enter}')` e `await user.keyboard(' ')`; `onSelect` chamado 2 vezes.
   - `it('renders an item without onSelect as text, not a button')`: `screen.getAllByRole('button')` tem 1 item e `screen.queryByRole('button', { name: /Bloqueadas/ })` é `null`.
   - `it('formats the count in pt-BR')`: com `[{ id: 'a', label: 'Concluídas', count: 1200 }]`, `screen.getByText('1.200')` existe.
   - `it('passes className, style, data attributes and ref to the root')`: `ref` de `createRef<HTMLDivElement>()`, `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="raiz"`; a raiz é um `DIV` com a classe `extra`, `style.marginTop` `4px` e `ref.current` igual a ela.
   - `it('shows hover and a visible focus ring on clickable items')`: `css` casa com `/\.button:hover\s*\{/` e com `/\.button:focus-visible\s*\{[^}]*outline:/`.
   - `it('keeps the stylesheet free of literal colors, pixels and durations')` (RNF-02): `expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i)` e `expect(css).not.toMatch(/rgb\(/)`.
   Confira: `pnpm vitest run src/count-strip` falha porque `./count-strip` não existe.

2. `src/count-strip/count-strip.types.ts` (criar):
   ```ts
   import type { ComponentPropsWithRef } from 'react';

   export interface CountStripItem {
     /** Chave estável do item. */
     id: string;
     /** Rótulo visível do item. */
     label: string;
     /** Contagem mostrada ao lado do rótulo, inclusive 0. */
     count: number;
     /** Com a função, o item vira um botão que a chama. */
     onSelect?: () => void;
   }

   export interface CountStripProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
     /** Itens da faixa, na ordem. */
     items: readonly CountStripItem[];
     /** Nome acessível do grupo, lido antes dos itens. */
     label: string;
   }
   ```

3. `src/count-strip/count-strip.tsx` (criar): `const formatCount = defaultFormatValue();` no módulo (importado de `../chart-core/format.utils`). `export function CountStrip({ items, label, className, ...rest }: CountStripProps)` retorna `<div {...rest} role="group" aria-label={label} className={[styles.root, className].filter(Boolean).join(' ')}>` com `<ul className={styles.list}>` e, para cada item, `<li key={item.id}>` com o conteúdo `const content = (<><span>{item.label}</span> <span className={styles.count}>{formatCount(item.count)}</span></>)` (com o espaço literal `{' '}` entre os dois `span`, que forma o nome `Em execução 3`): com `item.onSelect`, `<button type="button" className={[styles.item, styles.button].join(' ')} onClick={item.onSelect}>{content}</button>`; sem, `<span className={styles.item}>{content}</span>`. No fim, `export type { CountStripItem, CountStripProps } from './count-strip.types';`. Confira: `pnpm vitest run src/count-strip` passa, salvo os dois testes que leem o CSS.

4. `src/count-strip/count-strip.module.css` (criar), exatamente estas regras, só com tokens:
   ```css
   .root {
     box-sizing: border-box;
     max-width: 100%;
     overflow-x: auto;
     padding: var(--s1);
     border: calc(var(--space) / 4) solid var(--border);
     border-radius: var(--radius-md);
     background: var(--surface);
     box-shadow: var(--shadow-sm);
     font-family: var(--font-body);
   }

   .list {
     display: flex;
     gap: var(--s1);
     margin: 0;
     padding: 0;
     list-style: none;
   }

   .item {
     display: inline-flex;
     align-items: center;
     gap: var(--s2);
     min-height: var(--s8);
     padding: 0 var(--s3);
     border: 0;
     border-radius: var(--radius-sm);
     background: transparent;
     color: var(--text-muted);
     font: inherit;
     font-size: var(--font-size-sm);
     white-space: nowrap;
   }

   .button {
     cursor: pointer;
   }

   .button:hover {
     background: var(--surface-muted);
     color: var(--text);
   }

   .button:focus-visible {
     outline: calc(var(--space) / 2) solid var(--primary);
     outline-offset: 0;
   }

   .count {
     color: var(--text);
     font-weight: var(--font-weight-semibold);
     font-variant-numeric: tabular-nums;
   }
   ```
   Confira: `pnpm vitest run src/count-strip` passa inteiro.

5. Rode `pnpm exec prettier --write src/count-strip` e os comandos da Verificação até a contagem de linhas. Confira: todos com código 0 e `OK: arquivos de produção com até 200 linhas`.
