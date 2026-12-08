### Baseline

- `grep '^## ' docs/figma.md`
- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'`
- `pnpm exec prettier --check docs/figma-retrato.json`

### Verificação

```bash
# evidência: testes-count-strip.txt
pnpm vitest run src/count-strip --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/count-strip/' || true)"
pnpm exec eslint src/count-strip --max-warnings 0
pnpm exec prettier --check src/count-strip
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/count-strip --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/count-strip/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `CountStrip` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`. A checagem do Figma sai desta tarefa e vem no lote da TASK-14.

### Evidências

- `testes-count-strip.txt` (automática, da verificação)
  - Título: Faixa mostra cada contagem, inclusive o zero
  - Mostra: a faixa de contagem é um grupo com nome, mostra cada rótulo com a contagem, inclusive 0, chama a ação no clique, no Enter e no Espaço, deixa como texto o item sem ação e passa no axe.
  - Cobre: RF-11, CT-11, CB-03
  - Onde olhar: as linhas `✓` de `count-strip.test.tsx` e o resumo no fim do log.
  - Trecho: `names the strip as a group`, `shows each label with its count, including zero`, `calls onSelect when a clickable item is clicked`, `activates a clickable item with Enter and Space`, `renders an item without onSelect as text, not a button` e `has no axe violations`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, os testes não foram criados.
  - Requer: `src/count-strip/count-strip.test.tsx`
- `count-strip-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-count-strip; rm -rf node_modules/.vega-print-count-strip; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-count-strip' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { CountStrip } from '$R/src/count-strip/count-strip';" "const go = () => undefined;" "const ITEMS = [{ id: 'run', label: 'Em execução', count: 3, onSelect: go }, { id: 'review', label: 'Para conferir', count: 1, onSelect: go }, { id: 'blocked', label: 'Bloqueadas', count: 0, onSelect: go }, { id: 'done', label: 'Concluídas', count: 1200 }];" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><CountStrip label=\"Contagem do quadro\" items={ITEMS} /><CountStrip label=\"Contagem curta\" items={ITEMS.slice(1, 3)} /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" "setTimeout(() => { document.querySelectorAll('[data-theme=dark] button')[2]?.focus(); }, 300);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,220 --screenshot="$VOSTOK_EVIDENCE/count-strip-360.png" "file://$R/$D/out/index.html" )`
  - Título: Faixas de contagem nos dois temas a 360 px
  - Mostra: nos temas claro e escuro, a 360 px, uma faixa com quatro itens que rola na horizontal e uma faixa curta, com o item de contagem zero visível e o anel de foco num item do tema escuro.
  - Cobre: RF-11, CT-11, CB-03
  - Onde olhar: o item `Bloqueadas` com `0` nas duas faixas; no escuro, o anel de foco em `Bloqueadas` da primeira faixa.
  - Trecho: `Em execução 3`, `Para conferir 1` e `Bloqueadas 0` nos dois temas, a contagem em negrito ao lado do rótulo e o anel de foco no tema escuro.
  - Falha: o item de contagem zero sumido ou sem o número, a faixa vazando o painel sem rolagem, cores iguais nos dois temas ou nenhum anel de foco no tema escuro indicam falha.
  - Requer: `src/count-strip/count-strip.tsx`
  - Depende: `src/`
