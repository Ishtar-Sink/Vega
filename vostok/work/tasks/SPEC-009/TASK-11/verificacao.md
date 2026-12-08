### Baseline

- `grep '^## ' docs/figma.md`
- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'`
- `pnpm exec prettier --check docs/figma-retrato.json`

### Verificação

```bash
# evidência: testes-board-card.txt
pnpm vitest run src/board-card --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/board-card/' || true)"
pnpm exec eslint src/board-card --max-warnings 0
pnpm exec prettier --check src/board-card
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/board-card --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/board-card/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `BoardCard` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-board-card.txt` (automática, da verificação)
  - Título: Cartão do quadro vira link e mostra os fatos
  - Mostra: o cartão do quadro mostra o identificador, a linha auxiliar, o título e os fatos, vira um único link com endereço, fica sem link sem endereço, é alcançado pelo Tab e passa no axe.
  - Cobre: RF-10, CT-10
  - Onde olhar: as linhas `✓` de `board-card.test.tsx` e o resumo no fim do log.
  - Trecho: `renders a link with the eyebrow, the title and the facts`, `makes the whole card a single link`, `renders without a link when href is absent`, `reaches the link with Tab`, `has no axe violations` e `animates only with motion tokens and stops with reduced motion`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, os testes não foram criados.
  - Requer: `src/board-card/board-card.test.tsx`
- `board-card-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-board-card; rm -rf node_modules/.vega-print-board-card; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-board-card' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { BoardCard } from '$R/src/board-card/board-card';" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><BoardCard eyebrow=\"TASK-02\" meta=\"onda 1\" title=\"Recibo\" facts={['padrao', 'desenvolvedor']} href=\"#tarefa-2\" /><BoardCard eyebrow=\"TASK-03\" title=\"Título longo de um cartão de quadro que quebra em mais de uma linha\" facts={['mecanica']} href=\"#tarefa-3\" /><BoardCard title=\"Cartão sem link e só com título\" /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" "setTimeout(() => { document.querySelectorAll('[data-theme=dark] a')[0]?.focus(); }, 300);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,420 --screenshot="$VOSTOK_EVIDENCE/board-card-360.png" "file://$R/$D/out/index.html" )`
  - Título: Cartões do quadro nos dois temas a 360 px
  - Mostra: nos temas claro e escuro, a 360 px, um cartão completo, um com título longo e um sem link, com o anel de foco no primeiro cartão do tema escuro.
  - Cobre: RF-10, CT-10
  - Onde olhar: o primeiro cartão de cada tema, com `TASK-02` em cor primária ao lado de `onda 1`; no escuro, o anel de foco em volta dele.
  - Trecho: `TASK-02`, `onda 1`, `Recibo` e os fatos `padrao` e `desenvolvedor` nos dois temas, o título longo quebrado sem sair do cartão e o anel de foco no tema escuro.
  - Falha: um cartão sem borda ou com texto cortado, o título longo saindo do cartão, cores iguais nos dois temas ou nenhum anel de foco no tema escuro indicam falha.
  - Requer: `src/board-card/board-card.tsx`
  - Depende: `src/`
