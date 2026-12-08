### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-12, RF-21, CT-12, CB-05, FA-03, RN-01, RN-03, RNF-01, RNF-02, RNF-05, "Contratos e interfaces": `PagerNavProps`)
- `vostok/work/tasks/SPEC-009/TASK-13/tecnico.md`
- `src/card-link/card-link.test.tsx` (modelo de teste de teclado com `user-event` e de props nativas com `ref`)
- `src/badge/badge.test.tsx` (teste `keeps the stylesheet free of literal colors, pixels and durations`)
- `src/icons/interface-icons.tsx` (`ChevronLeftIcon` e `ChevronRightIcon`, com `size` e `aria-hidden`) e `src/icons/icon.tsx`
- `src/stat-card/stat-card.tsx` (mescla dos textos padrão com `labels`)
- `src/theme/tokens.css` (`--space`, `--s2`, `--s3`, `--radius-md`, `--surface-hover`, `--text`, `--text-muted`, `--primary`)

### Mudar

- `src/pager-nav/pager-nav.types.ts` (criar): `PagerNavLink`, `PagerNavLabels` e `PagerNavProps` do contrato da spec, mais as props nativas do `nav`, com JSDoc em pt-br (RF-12).
- `src/pager-nav/pager-nav.constants.ts` (criar): textos padrão em pt-br de `navigation`, `previous` e `next` (RN-03).
- `src/pager-nav/pager-nav.tsx` (criar): componente `PagerNav`, que desenha só os lados recebidos e nada sem nenhum dos dois (RF-12, CB-05, RN-01).
- `src/pager-nav/pager-nav.module.css` (criar): navegação, links com alvo de 44 px, hover e foco visível, só com tokens (RF-12, RNF-02).
- `src/pager-nav/pager-nav.test.tsx` (criar): testes do componente (CT-12, CB-05, RNF-01, RNF-02).

### Passos

1. `src/pager-nav/pager-nav.test.tsx` (criar): importe `readFileSync`, `join`, `createRef`, `render`, `screen`, `userEvent`, `axe` e `PagerNav` de `./pager-nav`; `const css = readFileSync(join(import.meta.dirname, 'pager-nav.module.css'), 'utf8');`. Dados: `const PREV = { label: 'TASK-01', href: '/tarefas/1' }; const NEXT = { label: 'TASK-03', href: '/tarefas/3' };`. Testes, dentro de `describe('PagerNav', ...)`:
   - `it('has no axe violations')` (RNF-01): `<PagerNav previous={PREV} next={NEXT} />`; `expect(await axe(container)).toHaveNoViolations()`.
   - `it('shows only the next link when there is no previous')` (CT-12): `<PagerNav next={NEXT} />`; `screen.getByRole('navigation', { name: 'Anterior e próximo' })` existe; `screen.getAllByRole('link')` tem 1 item, com nome `Próximo TASK-03`, `href` `/tarefas/3` e `rel` `next`; `screen.queryByText('Anterior')` é `null`.
   - `it('shows only the previous link when there is no next')` (FA-03): `<PagerNav previous={PREV} />`; 1 link, com nome `Anterior TASK-01`, `href` `/tarefas/1` e `rel` `prev`; `screen.queryByText('Próximo')` é `null`.
   - `it('renders nothing without previous and next')` (CB-05): `const { container } = render(<PagerNav />)`; `expect(container).toBeEmptyDOMElement()`.
   - `it('puts previous before next')`: com os dois, `getAllByRole('link')` tem `rel` `prev` no índice 0 e `next` no índice 1.
   - `it('uses the labels passed in place of the default texts')` (RN-03): `labels={{ navigation: 'Tarefas da onda', previous: 'Tarefa anterior', next: 'Próxima tarefa' }}` com os dois lados; existe `navigation` com nome `Tarefas da onda` e os links `Tarefa anterior TASK-01` e `Próxima tarefa TASK-03`.
   - `it('moves between the links with Tab')`: `const user = userEvent.setup()`; com os dois lados, `await user.tab()` foca o link `Anterior TASK-01` e o segundo `await user.tab()`, o link `Próximo TASK-03`.
   - `it('hides the chevrons from assistive technology')`: com os dois lados, `container.querySelectorAll('svg')` tem 2 itens, todos com `aria-hidden="true"`.
   - `it('passes className, style, data attributes and ref to the nav')`: `ref` de `createRef<HTMLElement>()`, `className="extra"`, `style={{ marginTop: '4px' }}`, `data-testid="raiz"` e `next={NEXT}`; a raiz é um `NAV` com a classe `extra`, `style.marginTop` `4px` e `ref.current` igual a ela.
   - `it('keeps a 44px target with hover and a visible focus ring')`: `css` casa com `/\.link\s*\{[^}]*min-height:\s*calc\(var\(--space\)\s*\*\s*11\)/`, com `/\.link:hover\s*\{/` e com `/\.link:focus-visible\s*\{[^}]*outline:/`.
   - `it('keeps the stylesheet free of literal colors, pixels and durations')` (RNF-02): `expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i)` e `expect(css).not.toMatch(/rgb\(/)`.
   Confira: `pnpm vitest run src/pager-nav` falha porque `./pager-nav` não existe.

2. `src/pager-nav/pager-nav.types.ts` (criar):
   ```ts
   import type { ComponentPropsWithRef } from 'react';

   export interface PagerNavLink {
     /** Nome do item de destino, como o título ou o código dele. */
     label: string;
     /** Endereço do item de destino. */
     href: string;
   }

   export interface PagerNavLabels {
     /** Nome acessível da navegação. Padrão: "Anterior e próximo". */
     navigation: string;
     /** Texto acima do item anterior. Padrão: "Anterior". */
     previous: string;
     /** Texto acima do próximo item. Padrão: "Próximo". */
     next: string;
   }

   export interface PagerNavProps extends Omit<ComponentPropsWithRef<'nav'>, 'children'> {
     /** Item anterior; sem ele, o lado esquerdo não aparece. */
     previous?: PagerNavLink;
     /** Próximo item; sem ele, o lado direito não aparece. */
     next?: PagerNavLink;
     /** Textos da navegação, para traduzir ou trocar. */
     labels?: Partial<PagerNavLabels>;
   }
   ```

3. `src/pager-nav/pager-nav.constants.ts` (criar): `import type { PagerNavLabels } from './pager-nav.types';` e `export const DEFAULT_PAGER_NAV_LABELS: PagerNavLabels = { navigation: 'Anterior e próximo', previous: 'Anterior', next: 'Próximo' };`.

4. `src/pager-nav/pager-nav.tsx` (criar): `export function PagerNav({ previous, next, labels, className, ...rest }: PagerNavProps)`. Retorno antecipado `if (!previous && !next) return null;`. `const texts = { ...DEFAULT_PAGER_NAV_LABELS, ...labels };`. Retorne `<nav {...rest} aria-label={texts.navigation} className={[styles.root, className].filter(Boolean).join(' ')}>` com, na ordem:
   - `{previous ? <a href={previous.href} rel="prev" className={styles.link}><ChevronLeftIcon size={16} className={styles.icon} /><span className={styles.text}><span className={styles.direction}>{texts.previous}</span> <span className={styles.label}>{previous.label}</span></span></a> : null}`;
   - `{next ? <a href={next.href} rel="next" className={[styles.link, styles.next].join(' ')}><span className={styles.text}><span className={styles.direction}>{texts.next}</span> <span className={styles.label}>{next.label}</span></span><ChevronRightIcon size={16} className={styles.icon} /></a> : null}`.
   O espaço literal `{' '}` entre o `span` da direção e o do rótulo forma o nome `Anterior TASK-01`. Ícones de `../icons/interface-icons`. No fim, `export type { PagerNavLabels, PagerNavLink, PagerNavProps } from './pager-nav.types';`. Confira: `pnpm vitest run src/pager-nav` passa, salvo os dois testes que leem o CSS.

5. `src/pager-nav/pager-nav.module.css` (criar), exatamente estas regras, só com tokens:
   ```css
   .root {
     display: flex;
     flex-wrap: wrap;
     justify-content: space-between;
     gap: var(--s2);
     font-family: var(--font-body);
   }

   .link {
     display: inline-flex;
     align-items: center;
     gap: var(--s2);
     box-sizing: border-box;
     min-height: calc(var(--space) * 11);
     max-width: 100%;
     padding: var(--s2) var(--s3);
     border-radius: var(--radius-md);
     color: var(--text);
     text-decoration: none;
   }

   .link:hover {
     background: var(--surface-hover);
   }

   .link:focus-visible {
     outline: calc(var(--space) / 2) solid var(--primary);
     outline-offset: calc(var(--space) / 2);
   }

   .next {
     margin-inline-start: auto;
     text-align: end;
   }

   .text {
     display: grid;
     min-width: 0;
   }

   .direction {
     color: var(--text-muted);
     font-size: var(--font-size-xs);
   }

   .label {
     font-size: var(--font-size-sm);
     font-weight: var(--font-weight-semibold);
     overflow-wrap: anywhere;
   }

   .icon {
     flex: none;
     color: var(--text-muted);
   }
   ```
   Confira: `pnpm vitest run src/pager-nav` passa inteiro.

6. Rode `pnpm exec prettier --write src/pager-nav` e os comandos da Verificação até a contagem de linhas. Confira: todos com código 0 e `OK: arquivos de produção com até 200 linhas`.
