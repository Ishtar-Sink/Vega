### Baseline

- `pnpm vitest run src/stat-card --reporter=verbose 2>&1 | grep -E '^\s+(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/stat-card/' | sort`
- `pnpm exec eslint src/stat-card --max-warnings 0`
- `pnpm exec prettier --check src/stat-card docs/figma-retrato.json`
- `grep -E '^\| StatCard \|' docs/figma.md` (muda): o nó passa de `46:354` (componente simples) para o id do conjunto de variantes.
- `node -e 'const c = require("./docs/figma-retrato.json").componentes.find((x) => x.nome === "StatCard"); console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): a entrada `StatCard` passa a apontar o conjunto, com 2 variantes e outra assinatura.

### Verificação

```bash
# evidência: testes-cartao-destaque.txt
pnpm vitest run src/stat-card --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/stat-card/' || true)"
pnpm exec eslint src/stat-card --max-warnings 0
pnpm exec prettier --check src/stat-card
( for f in $(ls src/stat-card/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `StatCard` passam, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-cartao-destaque.txt` (automática, da verificação)
  - Título: Cartão de número em destaque funcionando
  - Mostra: o cartão em destaque ganha fundo e borda no tom primário, passa no axe, usa só tokens, e o cartão sem destaque não muda.
  - Cobre: RF-05, CT-05
  - Onde olhar: as linhas `✓` de `stat-card.test.tsx` e o resumo no fim do log.
  - Trecho: `highlights the card with the primary tone`, `keeps the default design without highlight`, `has no axe violations when highlighted`, `uses no literal color, size or duration in the styles` e `colors text only with text tokens`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `×`, um teste falhou.
- `cartao-destaque-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-stat-card; rm -rf node_modules/.vega-print-stat-card; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-stat-card' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { StatCard } from '$R/src/stat-card/stat-card';" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><StatCard label=\"Specs em andamento\" value={3} delta={1} trend={[1, 2, 2, 3]} highlight /><StatCard label=\"Tarefas concluídas\" value={42} delta={-2} trend={[40, 44, 43, 42]} /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,500 --screenshot="$VOSTOK_EVIDENCE/cartao-destaque-360.png" "file://$R/$D/out/index.html" )`
  - Título: Cartão em destaque ao lado do comum nos dois temas
  - Mostra: nos temas claro e escuro, a 360 px, o cartão em destaque com fundo lilás e borda roxa acima do cartão comum, com textos legíveis.
  - Cobre: RF-05, CT-05
  - Onde olhar: o primeiro cartão de cada painel, comparado com o segundo.
  - Trecho: o cartão `Specs em andamento` com fundo e borda no tom primário e o cartão `Tarefas concluídas` com fundo da superfície e borda neutra.
  - Falha: os dois cartões iguais, o destaque com borda cinza, ou o texto ilegível sobre o fundo do destaque no tema escuro.
  - Depende: `src/stat-card/`, `src/sparkline/`, `src/chart-core/`, `src/icons/`, `src/theme/`
