### Baseline

- `pnpm vitest run src/progress-bar --reporter=verbose 2>&1 | grep -E '^\s+(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/progress-bar/' | sort`
- `pnpm exec eslint src/progress-bar --max-warnings 0`
- `pnpm exec prettier --check src/progress-bar docs/figma-retrato.json`
- `grep -E '^\| ProgressBar \|' docs/figma.md` (muda): o nó passa de `32:213` (componente simples) para o id do conjunto de variantes.
- `node -e 'const c = require("./docs/figma-retrato.json").componentes.find((x) => x.nome === "ProgressBar"); console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): a entrada `ProgressBar` passa a apontar o conjunto, com 4 variantes e outra assinatura.

### Verificação

```bash
# evidência: testes-progresso.txt
pnpm vitest run src/progress-bar --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/progress-bar/' || true)"
pnpm exec eslint src/progress-bar --max-warnings 0
pnpm exec prettier --check src/progress-bar
( for f in src/progress-bar/progress-bar.tsx src/progress-bar/progress-bar.module.css; do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `ProgressBar` passam, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-progresso.txt` (automática, da verificação)
  - Título: Barra de sucesso e barra compacta funcionando
  - Mostra: a barra pinta o preenchimento no tom de sucesso, o formato compacto fica fino com o texto na mesma linha, a barra compacta com máximo zero fica vazia sem erro e a barra padrão não muda.
  - Cobre: RF-03, RF-04, CT-03, CT-04, CB-02
  - Onde olhar: as linhas `✓` do grupo `ProgressBar tone and size` e o resumo no fim do log.
  - Trecho: `paints the fill with the success token`, `draws a thin bar with the value text on the same line when compact`, `shows an empty compact bar without dividing by zero`, `keeps the primary tone and the default size by default`, `has no axe violations as a compact success bar` e `uses no literal color, size or duration in the styles`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `×`, um teste falhou.
- `progresso-tom-compacto-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-progress-bar; rm -rf node_modules/.vega-print-progress-bar; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-progress-bar' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { ProgressBar } from '$R/src/progress-bar/progress-bar';" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 14 }}><strong>{theme + ' · 360 px'}</strong><span>Padrão, primário</span><ProgressBar label=\"Padrão\" value={3} max={5} valueText=\"3 de 5\" /><span>Padrão, sucesso</span><ProgressBar label=\"Sucesso\" value={5} max={5} tone=\"success\" valueText=\"5 de 5\" /><span>Compacta, primário</span><ProgressBar label=\"Compacta\" value={3} max={5} size=\"compact\" valueText=\"3/5\" /><span>Compacta, sucesso</span><ProgressBar label=\"Compacta sucesso\" value={5} max={5} size=\"compact\" tone=\"success\" valueText=\"5/5\" /><span>Compacta, máximo zero</span><ProgressBar label=\"Vazia\" value={0} max={0} size=\"compact\" valueText=\"0/0\" /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,420 --screenshot="$VOSTOK_EVIDENCE/progresso-tom-compacto-360.png" "file://$R/$D/out/index.html" )`
  - Título: Barras de sucesso e compactas nos dois temas
  - Mostra: nos temas claro e escuro, a 360 px, a barra padrão, a de sucesso, as compactas com o texto do valor ao lado e a compacta vazia com máximo zero.
  - Cobre: RF-03, RF-04, CB-02
  - Onde olhar: as duas barras de cima, que mantêm o texto embaixo, e as três de baixo, finas e com o texto à direita.
  - Trecho: as barras com `5 de 5` e `5/5` em verde, a com `3 de 5` em roxo, e os textos `3/5`, `5/5` e `0/0` na mesma linha das barras compactas.
  - Falha: uma barra de sucesso roxa, o texto embaixo nas compactas, a compacta tão grossa quanto a padrão ou a barra de máximo zero cheia.
  - Depende: `src/progress-bar/`, `src/theme/`
