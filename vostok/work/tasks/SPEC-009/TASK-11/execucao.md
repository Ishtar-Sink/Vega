### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-10, RF-21, CT-10, RN-01, RN-03, RNF-01, RNF-02, RNF-04, RNF-05, "Contratos e interfaces": `BoardCardProps`)
- `vostok/work/tasks/SPEC-009/TASK-11/tecnico.md`
- `src/card-link/card-link.tsx`, `src/card-link/card-link.types.ts`, `src/card-link/card-link.module.css`, `src/card-link/card-link.test.tsx` (modelo de cartão clicável: props nativas, `ref`, hover e foco visível)
- `src/badge/badge.test.tsx` (teste `keeps the stylesheet free of literal colors, pixels and durations`)
- `src/progress-bar/progress-bar.test.tsx` (testes que leem o `*.module.css` e conferem `--motion-*` e `prefers-reduced-motion`)
- `src/theme/tokens.css` (`--space`, `--s1` a `--s3`, `--radius-md`, `--border`, `--surface`, `--primary`, `--text-muted`, `--shadow-sm`, `--motion-fast`, `--motion-ease-standard`)

### Mudar

- `src/board-card/board-card.types.ts` (criar): `BoardCardProps` do contrato da spec, mais as props nativas do `div`, com JSDoc em pt-br (RF-10).
- `src/board-card/board-card.tsx` (criar): componente `BoardCard`, com identificador, linha auxiliar, título e fatos, e o conteúdo dentro de um link quando há `href` (RF-10, RN-01).
- `src/board-card/board-card.module.css` (criar): cartão, link com foco visível, hover da borda com transição por tokens e bloco de `prefers-reduced-motion` (RF-10, RNF-02, RNF-04).
- `src/board-card/board-card.test.tsx` (criar): testes do componente (CT-10, RNF-01, RNF-02, RNF-04).

### Passos

1. `src/board-card/board-card.test.tsx` (criar): importe `readFileSync`, `join`, `createRef`, `render`, `screen`, `within`, `userEvent`, `axe` e `BoardCard` de `./board-card`; `const css = readFileSync(join(import.meta.dirname, 'board-card.module.css'), 'utf8');`. Dados: `const FULL = { eyebrow: 'TASK-02', meta: 'onda 1', title: 'Recibo', facts: ['padrao', 'desenvolvedor'] } as const;`. Testes, dentro de `describe('BoardCard', ...)`:
   - `it('has no axe violations')` (RNF-01): render de `<><BoardCard {...FULL} href="/tarefas/2" /><BoardCard title="Sem link" /></>`; `expect(await axe(container)).toHaveNoViolations()`.
   - `it('renders a link with the eyebrow, the title and the facts')` (CT-10): `<BoardCard {...FULL} href="/tarefas/2" />`; `const link = screen.getByRole('link')`; `href` igual a `/tarefas/2`; `link` tem o texto `TASK-02`, `onda 1` e `Recibo`; `within(link).getAllByRole('listitem')` tem 2 itens, com os textos `padrao` e `desenvolvedor`.
   - `it('makes the whole card a single link')` (CT-10): mesmo render; `screen.getAllByRole('link')` tem 1 item e `screen.getByText('Recibo').closest('a')` é o link.
   - `it('renders without a link when href is absent')`: `<BoardCard {...FULL} />`; `screen.queryByRole('link')` é `null` e `screen.getByText('Recibo')` existe.
   - `it('omits the top line and the facts when they are not given')`: `<BoardCard title="Só título" data-testid="c" />`; `screen.queryByRole('list')` é `null`; `screen.getByTestId('c').querySelectorAll('p')` tem 1 item (só o título).
   - `it('reaches the link with Tab')`: `const user = userEvent.setup()`; render com `href`; `await user.tab()`; `expect(screen.getByRole('link')).toHaveFocus()`.
   - `it('passes className, style, data attributes and ref to the root')`: `ref` de `createRef<HTMLDivElement>()`, `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="raiz"`; a raiz é um `DIV` com a classe `extra`, `style.marginTop` `4px` e `ref.current` igual a ela.
   - `it('highlights the border on hover and shows a visible focus ring')`: `css` casa com `/\.root:has\(\.link:hover\)\s*\{[^}]*border-color:\s*var\(--primary\)/` e com `/\.link:focus-visible\s*\{[^}]*outline:/`.
   - `it('animates only with motion tokens and stops with reduced motion')` (RNF-04): todo `transition:` de `css` (`css.match(/transition:[^;]+;/g)`) contém `var(--motion-` e não casa com `/\d+m?s\b/`; `css` casa com `/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.root\s*\{[^}]*transition:\s*none/`.
   - `it('keeps the stylesheet free of literal colors, pixels and durations')` (RNF-02): `expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i)` e `expect(css).not.toMatch(/rgb\(/)`.
   Confira: `pnpm vitest run src/board-card` falha porque `./board-card` não existe.

2. `src/board-card/board-card.types.ts` (criar):
   ```ts
   import type { ComponentPropsWithRef } from 'react';

   export interface BoardCardProps extends Omit<ComponentPropsWithRef<'div'>, 'title' | 'children'> {
     /** Identificador curto no topo, como o código do item. */
     eyebrow?: string;
     /** Linha auxiliar ao lado do identificador. */
     meta?: string;
     /** Título do cartão. */
     title: string;
     /** Fatos curtos abaixo do título, um por item da lista. */
     facts?: readonly string[];
     /** Com endereço, o cartão inteiro vira um link. */
     href?: string;
   }
   ```

3. `src/board-card/board-card.tsx` (criar): `export function BoardCard({ eyebrow, meta, title, facts, href, className, ...rest }: BoardCardProps)`. Monte `const body = (<>…</>)` com, na ordem: `{eyebrow || meta ? <p className={styles.top}>{eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}{meta ? <span className={styles.meta}>{meta}</span> : null}</p> : null}`, `<p className={styles.title}>{title}</p>` e `{facts && facts.length > 0 ? <ul className={styles.facts}>{facts.map((fact) => <li key={fact}>{fact}</li>)}</ul> : null}`. Retorne `<div {...rest} className={[styles.root, className].filter(Boolean).join(' ')}>` com `{href ? <a href={href} className={[styles.content, styles.link].join(' ')}>{body}</a> : <div className={styles.content}>{body}</div>}`. No fim, `export type { BoardCardProps } from './board-card.types';`. Confira: `pnpm vitest run src/board-card` passa, salvo os três testes que leem o CSS.

4. `src/board-card/board-card.module.css` (criar), exatamente estas regras, só com tokens:
   ```css
   .root {
     box-sizing: border-box;
     border: calc(var(--space) / 4) solid var(--border);
     border-radius: var(--radius-md);
     background: var(--surface);
     box-shadow: var(--shadow-sm);
     color: var(--text);
     font-family: var(--font-body);
     transition: border-color var(--motion-fast) var(--motion-ease-standard);
   }

   .root:has(.link:hover) {
     border-color: var(--primary);
   }

   .content {
     display: grid;
     gap: var(--s2);
     padding: var(--s3);
   }

   .link {
     border-radius: inherit;
     color: inherit;
     text-decoration: none;
   }

   .link:focus-visible {
     outline: calc(var(--space) / 2) solid var(--primary);
     outline-offset: calc(var(--space) / 2);
   }

   .top {
     display: flex;
     flex-wrap: wrap;
     align-items: baseline;
     gap: var(--s2);
     margin: 0;
     font-size: var(--font-size-xs);
   }

   .eyebrow {
     color: var(--primary);
     font-weight: var(--font-weight-semibold);
   }

   .meta {
     color: var(--text-muted);
   }

   .title {
     margin: 0;
     font-size: var(--font-size-sm);
     font-weight: var(--font-weight-semibold);
   }

   .facts {
     display: flex;
     flex-wrap: wrap;
     gap: var(--s1);
     margin: 0;
     padding: 0;
     list-style: none;
     color: var(--text-muted);
     font-size: var(--font-size-xs);
   }

   .facts li + li::before {
     content: '·' / '';
     margin-inline-end: var(--s1);
   }

   @media (prefers-reduced-motion: reduce) {
     .root {
       transition: none;
     }
   }
   ```
   Confira: `pnpm vitest run src/board-card` passa inteiro.

5. Rode `pnpm exec prettier --write src/board-card` e os comandos da Verificação até a contagem de linhas. Confira: todos com código 0 e `OK: arquivos de produção com até 200 linhas`.
