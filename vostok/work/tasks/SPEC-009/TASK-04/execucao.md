### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-25, CT-25, RN-02, RNF-01, RNF-02, RNF-04, RNF-05, "Contratos e interfaces": `TabsProps` e `TabItem`, "Troca dos componentes locais do piloto": linhas `Vostok/Pílula de filtro` e `Vostok/Aba`)
- `vostok/work/tasks/SPEC-009/TASK-04/tecnico.md`
- `src/tabs/tabs.tsx`, `src/tabs/tabs.module.css`, `src/tabs/tabs.test.tsx`
- `src/badge/badge.test.tsx` (teste que lê o `*.module.css` e procura valor literal) e `src/progress-bar/progress-bar.test.tsx` (teste de `--motion-*` e `prefers-reduced-motion`)
- `vostok/work/.archive/SPEC-007/tasks/TASK-08/verificacao.md` (evidência `line-chart-360.png`: o mecanismo do print com Vite e Chromium)

### Mudar

- `src/tabs/tabs.tsx` (alterar): `variant?: 'underline' | 'pill'` em `TabsProps` e `count?: number` em `TabItem`, com JSDoc; classes da variante em pílula e a contagem ao lado do rótulo (RF-25, RN-02).
- `src/tabs/tabs.module.css` (alterar): `.pillList`, `.pill`, `.count` e o bloco de `prefers-reduced-motion`, só com tokens (RF-25, RNF-02, RNF-04).
- `src/tabs/tabs.test.tsx` (alterar): testes da pílula, da contagem, do teclado, do desenho padrão, do axe, dos tokens e do movimento (CT-25, RN-02, RNF-01, RNF-02, RNF-04).

### Passos

1. `src/tabs/tabs.test.tsx` (alterar): acrescente `import { readFileSync } from 'node:fs';` e `import { join } from 'node:path';` no topo, `const css = readFileSync(join(import.meta.dirname, 'tabs.module.css'), 'utf8');` depois dos imports e `const counted = [{ id: 'a', label: 'Resumo', panel: <p>Painel A</p> }, { id: 'b', label: 'Abertas', count: 3, panel: <p>Painel B</p> }, { id: 'c', label: 'Fechadas', count: 0, panel: <p>Painel C</p> }];` depois de `tabs`. Dentro do `describe('Tabs')`, acrescente:
   - `it('renders pill tabs with the count next to the label')` (CT-25): `render(<Tabs label="Filtros" tabs={counted} variant="pill" />)`; `getByRole('tab', { name: 'Abertas 3' })` e `getByRole('tab', { name: 'Fechadas 0' })` existem (a contagem 0 aparece); `getByRole('tab', { name: 'Resumo' })` não contém elemento com classe que casa com `/count/`; cada `tab` tem `className` que casa com `/pill/`; o `tablist` tem `className` que casa com `/pillList/`.
   - `it('moves focus with arrow keys in the pill variant')` (CT-25): com o mesmo render, `await user.tab()` foca `Resumo`; `{ArrowRight}` foca `Abertas 3`; `{End}` foca `Fechadas 0`; `{ArrowRight}` volta a `Resumo`; `{ArrowRight}{Enter}` deixa `Abertas 3` com `aria-selected="true"` e o `tabpanel` com `Painel B`.
   - `it('keeps the underline layout by default')` (RN-02): `render(<Tabs label="Seções" tabs={tabs} />)`: nenhum `tab` tem `className` que casa com `/pill/`, o `tablist` não casa com `/pillList/` e não há elemento com classe que casa com `/count/`.
   - `it('has no axe violations in the pill variant with counts')` (RNF-01): o render do primeiro teste passa no `axe`.
   - `it('styles with tokens only')` (RNF-02): `css` não contém `rgb(` e não casa com `/#[0-9a-f]{3,8}\b|\d+(\.\d+)?px|\d+ms/i`; os blocos `.pillList`, `.pill` e `.count` existem.
   - `it('animates the pill tabs only with motion tokens and stops with reduced motion')` (RNF-04): todo valor de `transition` em `css` (`css.match(/transition:[^;]+;/g)`) só tem `var(--motion-...)`, nomes de propriedade, vírgulas e `none`; `css` casa com `/\.pill\s*\{[^}]*transition:[^;]*var\(--motion-fast\)/` e com `/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.tab\s*\{[^}]*transition:\s*none/`.
   Confira: `pnpm vitest run src/tabs` falha só nos testes novos, salvo `keeps the underline layout by default` e `has no axe violations in the pill variant with counts`, que já passam.

2. `src/tabs/tabs.tsx` (alterar):
   - Em `TabItem`, depois de `label`, `count?: number;` com o JSDoc `/** Contagem opcional, mostrada ao lado do rótulo; 0 também aparece. */`.
   - Em `TabsProps`, depois de `onChange`, `variant?: 'underline' | 'pill';` com o JSDoc `/** Desenho das abas: sublinhado ou em pílula. Padrão: \`underline\`. */`, escrito com a união por extenso nessa forma.
   - Desestruture `variant = 'underline'` e calcule `const pill = variant === 'pill';`.
   - No `div` `role="tablist"`, `className={pill ? [styles.list, styles.pillList].join(' ') : styles.list}`; em cada `button`, `className={pill ? [styles.tab, styles.pill].join(' ') : styles.tab}`.
   - No conteúdo do `button`, depois de `{tab.label}`, `{tab.count === undefined ? null : <span className={styles.count}>{tab.count}</span>}`.
   Não mude o teclado nem os painéis. Confira: `pnpm vitest run src/tabs` falha só em `styles with tokens only` e `animates the pill tabs only with motion tokens and stops with reduced motion`.

3. `src/tabs/tabs.module.css` (alterar): logo antes de `.panel`, acrescente:

   ```css
   /* Pílula: sem a linha de baixo, cada aba com borda e fundo próprios. */
   .pillList {
     gap: var(--s2);
     border-bottom: 0;
   }

   .pill {
     margin-bottom: 0;
     padding: var(--s1) var(--s3);
     border: calc(var(--space) / 4) solid var(--border);
     border-radius: var(--radius-pill);
     font-size: var(--font-size-sm);
     transition:
       color var(--motion-fast) var(--motion-ease-standard),
       background var(--motion-fast) var(--motion-ease-standard),
       border-color var(--motion-fast) var(--motion-ease-standard);
   }

   .pill:hover {
     background: var(--surface-hover);
   }

   .pill[aria-selected='true'] {
     border-color: var(--primary);
     background: var(--primary-soft);
     color: var(--primary);
   }

   .pill:focus-visible {
     outline-offset: calc(var(--space) / 4);
   }

   .count {
     display: inline-block;
     margin-left: var(--s2);
     padding: 0 var(--s2);
     border-radius: var(--radius-pill);
     background: var(--surface-muted);
     color: var(--text-muted);
     font-size: var(--font-size-xs);
     font-weight: var(--font-weight-semibold);
   }

   .tab[aria-selected='true'] .count {
     background: var(--primary);
     color: var(--primary-on);
   }
   ```

   E, no fim do arquivo, depois de `.panel`:

   ```css
   @media (prefers-reduced-motion: reduce) {
     .tab {
       transition: none;
     }
   }
   ```

   Confira: `pnpm vitest run src/tabs` passa inteiro.

4. Rode `pnpm exec prettier --write src/tabs` e os comandos da Verificação até a contagem de linhas. Confira: todos com código 0 e `OK: arquivos de produção com até 200 linhas`.
