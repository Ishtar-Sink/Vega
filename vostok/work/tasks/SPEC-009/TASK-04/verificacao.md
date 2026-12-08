### Baseline

- `pnpm vitest run src/tabs --reporter=verbose 2>&1 | grep -E '^ +(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/tabs/' | sort || true`
- `pnpm exec eslint src/tabs --max-warnings 0`
- `pnpm exec prettier --check src/tabs`
- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): a entrada `Tabs` passa de 4 para 12 variantes, com a assinatura nova

### Verificação

```bash
# evidência: testes-tabs.txt
pnpm vitest run src/tabs --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/tabs/' || true)"
pnpm exec eslint src/tabs --max-warnings 0
pnpm exec prettier --check src/tabs
test -z "$(grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/tabs/tabs.tsx src/tabs/tabs.module.css || true)"
( for f in src/tabs/tabs.tsx src/tabs/tabs.module.css; do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `Tabs` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-tabs.txt` (automática, da verificação)
  - Título: Abas em pílula com contagem e setas do teclado
  - Mostra: as abas em pílula mostram a contagem ao lado do rótulo, inclusive o zero, as setas e Home e End funcionam, e sem a variante o desenho sublinhado continua igual.
  - Cobre: RF-25, CT-25
  - Onde olhar: as linhas `✓` de `tabs.test.tsx` e o resumo no fim do log.
  - Trecho: `renders pill tabs with the count next to the label`, `moves focus with arrow keys in the pill variant`, `keeps the underline layout by default`, `has no axe violations in the pill variant with counts` e `animates the pill tabs only with motion tokens and stops with reduced motion`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, o filtro não achou os testes.
- `tabs-pill.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { Tabs } from '$R/src/tabs/tabs';" "const T = [{ id: 'a', label: 'Todas', count: 12, panel: <p>Todas as specs</p> }, { id: 'b', label: 'Abertas', count: 3, panel: <p>Specs abertas</p> }, { id: 'c', label: 'Fechadas', count: 0, panel: <p>Specs fechadas</p> }];" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 400, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · sublinhado e pílula'}</strong><Tabs label=\"Seções\" tabs={T} defaultValue=\"b\" /><Tabs label=\"Filtros\" tabs={T} variant=\"pill\" defaultValue=\"b\" /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=800,320 --screenshot="$VOSTOK_EVIDENCE/tabs-pill.png" "file://$R/$D/out/index.html" )`
  - Título: Abas sublinhadas e em pílula nos dois temas
  - Mostra: nos temas claro e escuro, as abas sublinhadas e as abas em pílula, com a aba "Abertas" ativa e as contagens 12, 3 e 0 ao lado dos rótulos.
  - Cobre: RF-25, CT-25
  - Onde olhar: na segunda linha de abas de cada tema, a pílula "Abertas" com o fundo e a borda do tom primário e a contagem em destaque.
  - Trecho: as pílulas `Todas 12`, `Abertas 3` e `Fechadas 0`, a ativa no tom primário, e as abas sublinhadas iguais às de antes, nos dois temas.
  - Falha: pílulas sem borda arredondada, contagem ausente ou o 0 sumido, a aba ativa sem destaque, texto ilegível no tema escuro ou as abas sublinhadas com borda de pílula.
  - Depende: `src/tabs/`, `src/theme/`
