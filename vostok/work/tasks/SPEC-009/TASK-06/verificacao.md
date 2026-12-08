### Baseline

- `pnpm vitest run src/theme --reporter=verbose 2>&1 | grep -E '^\s+(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/theme/' | sort`
- `pnpm exec eslint src/theme --max-warnings 0`
- `pnpm exec prettier --check src/theme docs/figma.md`
- `grep -E '^## ' docs/figma.md` (muda): ganha a seção `## Estilos de texto`.
- `grep -nE -- '--font-(display|body|mono):' src/theme/tokens.css` (muda): ganha a linha `--font-mono`.

### Verificação

```bash
# evidência: testes-fonte-mono.txt
pnpm vitest run src/theme --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/theme/' || true)"
pnpm exec eslint src/theme --max-warnings 0
pnpm exec prettier --check src/theme
( for f in src/theme/tokens.ts src/theme/tokens.css; do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do tema passam, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-fonte-mono.txt` (automática, da verificação)
  - Título: Token de fonte mono no TypeScript e no CSS
  - Mostra: o tema tem a pilha mono do sistema em `fonts.mono` e a mesma pilha em `--font-mono`, e o CSS continua espelhando todas as escalas do TypeScript.
  - Cobre: RF-13, CT-13
  - Onde olhar: as linhas `✓` de `tokens.test.ts` e o resumo no fim do log.
  - Trecho: `fonts.mono and --font-mono use the system mono stack` e `tokens.css mirrors the shared scales of tokens.ts`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `×`, um teste falhou.
- `fonte-mono-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-font-mono; rm -rf node_modules/.vega-print-font-mono; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-font-mono' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 8 }}><strong>{theme + ' · 360 px'}</strong><span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--font-size-sm)' }}>SPEC-009 · TASK-03 · iiii</span><span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--font-size-sm)' }}>SPEC-010 · TASK-12 · MMMM</span><span style={{ fontSize: 'var(--font-size-sm)' }}>Inter SPEC-009 · iiii · MMMM</span></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,200 --screenshot="$VOSTOK_EVIDENCE/fonte-mono-360.png" "file://$R/$D/out/index.html" )`
  - Título: IDs na fonte mono nos dois temas
  - Mostra: nos temas claro e escuro, a 360 px, dois IDs na fonte mono, com as colunas alinhadas, acima de uma linha na fonte Inter para comparar.
  - Cobre: RF-13, CT-13
  - Onde olhar: as duas primeiras linhas de cada painel, onde `iiii` e `MMMM` ocupam a mesma largura.
  - Trecho: `SPEC-009 · TASK-03 · iiii` e `SPEC-010 · TASK-12 · MMMM` com o mesmo comprimento, e a linha `Inter SPEC-009` com `iiii` bem mais estreito que `MMMM`.
  - Falha: as duas linhas mono com comprimentos diferentes, ou as três linhas na mesma fonte.
  - Depende: `src/theme/`
