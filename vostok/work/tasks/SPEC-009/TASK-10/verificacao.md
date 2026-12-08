### Baseline

- `grep '^## ' docs/figma.md`
- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'`
- `pnpm exec prettier --check docs/figma-retrato.json`

### Verificação

```bash
# evidência: testes-board-column.txt
pnpm vitest run src/board-column --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/board-column/' || true)"
pnpm exec eslint src/board-column --max-warnings 0
pnpm exec prettier --check src/board-column
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/board-column --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/board-column/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `BoardColumn` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-board-column.txt` (automática, da verificação)
  - Título: Coluna com título, contagem, cartões e vazio
  - Mostra: a coluna do quadro mostra o título, que também a nomeia, a contagem só quando informada, os cartões recebidos, "Nenhuma" sem cartões e o ponto neutro sem tom.
  - Cobre: RF-09, CT-09, FA-02
  - Onde olhar: as linhas `✓` de `board-column.test.tsx` e o resumo no fim do log.
  - Trecho: `shows the title, the count and the cards`, `shows the empty text without cards`, `hides the count without count and shows zero`, `uses the neutral dot without tone`, `maps each tone to its color` e `has no axe violations`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, os testes não foram criados.
  - Requer: `src/board-column/board-column.test.tsx`
- `board-column-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-board-column; rm -rf node_modules/.vega-print-board-column; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-board-column' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { BoardColumn } from '$R/src/board-column/board-column';" "import { Card } from '$R/src/card/card';" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><BoardColumn title=\"Em execução\" tone=\"info\" count={2}><Card>TASK-03 · Tabela de dados</Card><Card>TASK-04 · Abas em pílula</Card></BoardColumn><BoardColumn title=\"Bloqueadas\" tone=\"danger\" count={0} /><BoardColumn title=\"Na fila\" /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,560 --screenshot="$VOSTOK_EVIDENCE/board-column-360.png" "file://$R/$D/out/index.html" )`
  - Título: Colunas do quadro com cartões e vazias
  - Mostra: nos temas claro e escuro, a 360 px, uma coluna com ponto azul, contagem 2 e dois cartões, uma coluna vermelha com contagem 0 e "Nenhuma", e uma coluna sem tom nem contagem, com ponto neutro e "Nenhuma".
  - Cobre: RF-09, CT-09, FA-02
  - Onde olhar: o ponto ao lado de cada título, a pílula da contagem à direita e o texto "Nenhuma" nas duas colunas vazias.
  - Trecho: os títulos `Em execução`, `Bloqueadas` e `Na fila`, as contagens `2` e `0` e os cartões `TASK-03 · Tabela de dados` e `TASK-04 · Abas em pílula`.
  - Falha: uma pílula de contagem na terceira coluna, a segunda coluna sem a pílula da contagem zero, pontos da mesma cor nas três colunas ou cores iguais nos dois temas indicam falha.
  - Requer: `src/board-column/board-column.tsx`
  - Depende: `src/`
