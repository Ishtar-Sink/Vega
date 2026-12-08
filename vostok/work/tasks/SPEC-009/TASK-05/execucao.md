### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-15, RF-21, RF-26, CT-15, CT-26, RN-02, RNF-01, RNF-02, RNF-05, "Contratos e interfaces": `SidebarProps`, "Troca dos componentes locais do piloto": linha `Vostok/Sidebar`)
- `vostok/work/tasks/SPEC-009/TASK-05/tecnico.md`
- `src/app-shell/sidebar.tsx`, `src/app-shell/sidebar.types.ts`, `src/app-shell/sidebar.module.css`, `src/app-shell/sidebar.test.tsx`
- `src/app-shell/nav.types.ts` e `src/app-shell/nav-link.tsx` (formato do item da navegação)
- `src/badge/badge.test.tsx` (teste que lê o `*.module.css` e procura valor literal, modelo do teste de tokens)
- `vostok/work/.archive/SPEC-007/tasks/TASK-08/verificacao.md` (evidência `line-chart-360.png`: o mecanismo do print com Vite e Chromium que esta tarefa reaproveita)

### Mudar

- `src/app-shell/sidebar.types.ts` (alterar): `children?: ReactNode` em `SidebarProps`, com JSDoc em pt-br (RF-26, RN-02).
- `src/app-shell/sidebar.tsx` (alterar): desenha `children` num `div` próprio, depois da `nav` e antes do rodapé, só quando ele existe (RF-26, CT-26).
- `src/app-shell/sidebar.module.css` (alterar): classes `navWithSlot` e `slot`, só com tokens, para o slot ficar logo depois dos itens e o rodapé continuar no fim (RF-26, RNF-02).
- `src/app-shell/sidebar.test.tsx` (alterar): testes da posição do slot, do desenho sem `children`, do axe com o slot e dos tokens do CSS (CT-26, RNF-01, RNF-02).

### Passos

1. `src/app-shell/sidebar.test.tsx` (alterar): acrescente `import { readFileSync } from 'node:fs';` e `import { join } from 'node:path';` no topo e, dentro do `describe('Sidebar')`, os testes:
   - `it('draws children after the items and before the footer')` (CT-26): `render(<Sidebar brand="Synestia" items={items} footer={<span>Rodapé</span>}><section aria-label="Em andamento"><a href="#spec-1">SPEC-001</a></section></Sidebar>)`. Com `const nav = screen.getByRole('navigation', { name: 'Principal' })`, `const slot = screen.getByRole('region', { name: 'Em andamento' })` e `const footer = screen.getByText('Rodapé')`: `nav.contains(slot)` é `false`; `nav.compareDocumentPosition(slot) & Node.DOCUMENT_POSITION_FOLLOWING` é diferente de 0; `slot.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING` é diferente de 0; `slot.parentElement` não é o `aside` (o slot fica num `div` próprio, filho do `aside`) e `slot.parentElement?.parentElement?.tagName.toLowerCase()` é `'aside'`.
   - `it('keeps the layout without children')` (RN-02): sem `children`, o `aside` tem exatamente 3 filhos (`brand`, `nav` e rodapé, com `footer`), e a `nav` não tem a classe que contém `navWithSlot` (`expect(nav.className).not.toMatch(/navWithSlot/)`); com `children`, a `nav` tem essa classe.
   - `it('has no axe violations with children')` (RNF-01): o render do primeiro teste passa no `axe`.
   - `it('styles the slot only with tokens')` (RNF-02): `const css = readFileSync(join(import.meta.dirname, 'sidebar.module.css'), 'utf8')`; os blocos `.navWithSlot` e `.slot` existem (`/\.navWithSlot\s*\{[^}]*flex:\s*0 1 auto/` e `/\.slot\s*\{[^}]*overflow-y:\s*auto/`); o texto inteiro não contém `rgb(` e não casa com `/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i`.
   Confira: `pnpm vitest run src/app-shell/sidebar.test.tsx` falha só nos testes `draws children after the items and before the footer`, `keeps the layout without children`, `has no axe violations with children` e `styles the slot only with tokens`.

2. `src/app-shell/sidebar.types.ts` (alterar): em `SidebarProps`, depois de `footer`, acrescente `children?: ReactNode;` com o JSDoc `/** Conteúdo livre entre os itens da navegação e o rodapé (ex.: um grupo de atalhos). */`. Confira: `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/app-shell/' || true` não imprime nada.

3. `src/app-shell/sidebar.tsx` (alterar): desestruture `children` logo depois de `footer`. Na `nav`, troque `className={styles.nav}` por `className={children === undefined ? styles.nav : [styles.nav, styles.navWithSlot].join(' ')}`. Entre o fechamento da `nav` e a linha do rodapé, acrescente `{children === undefined ? null : <div className={styles.slot}>{children}</div>}`. Não mude o resto do componente. Confira: `pnpm vitest run src/app-shell/sidebar.test.tsx` falha só em `styles the slot only with tokens`.

4. `src/app-shell/sidebar.module.css` (alterar): logo depois do bloco `.nav`, acrescente:

   ```css
   /* Com o slot, a lista ocupa só o que precisa e o slot fica logo abaixo dela. */
   .navWithSlot {
     flex: 0 1 auto;
   }

   .slot {
     flex: 1 1 auto;
     min-height: 0;
     overflow-y: auto;
   }
   ```

   Confira: `pnpm vitest run src/app-shell/sidebar.test.tsx src/app-shell/app-shell.test.tsx` passa inteiro.

5. Rode `pnpm exec prettier --write src/app-shell` e os comandos da Verificação até a contagem de linhas. Confira: todos com código 0 e `OK: arquivos de produção com até 200 linhas`.
