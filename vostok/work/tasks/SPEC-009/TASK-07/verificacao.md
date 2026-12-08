### Baseline

- `pnpm vitest run src/icons --reporter=verbose 2>&1 | grep -E '^\s+(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort` (muda): o teste `exporta os 36 ícones da primeira leva` passa a se chamar `exporta os 38 ícones de interface`, e entram as linhas de `FileIcon`, `KanbanIcon` e da reexportação pelo índice.
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/icons/' | sort`
- `pnpm exec eslint src/icons --max-warnings 0`
- `pnpm exec prettier --check src/icons docs/figma-retrato.json`
- `grep -cE '^\| (FileIcon|KanbanIcon) \|' docs/figma.md` (muda): passa de `0` para `2`.
- `node -e 'console.log(require("./docs/figma-retrato.json").componentes.filter((c) => ["FileIcon", "KanbanIcon"].includes(c.nome)).length)'` (muda): passa de `0` para `2`.

### Verificação

```bash
# evidência: testes-icones-arquivo-quadro.txt
pnpm vitest run src/icons --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/icons/' || true)"
pnpm exec eslint src/icons --max-warnings 0
pnpm exec prettier --check src/icons
( for f in $(ls src/icons/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes dos ícones passam, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-icones-arquivo-quadro.txt` (automática, da verificação)
  - Título: Ícones de arquivo e de quadro no padrão da Vega
  - Mostra: os ícones de arquivo e de quadro são decorativos, com traço na cor do texto e 20 px por padrão, entram na contagem dos ícones de interface e saem pelo índice dos ícones.
  - Cobre: RF-14, CT-14
  - Onde olhar: as linhas `✓` de `interface-icons.test.tsx` e o resumo no fim do log.
  - Trecho: `FileIcon é decorativo, com traço currentColor e ref`, `KanbanIcon é decorativo, com traço currentColor e ref`, `exporta os 38 ícones de interface` e `reexporta FileIcon e KanbanIcon pelo índice dos ícones`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `×`, um teste falhou.
- `icones-arquivo-quadro-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-icons; rm -rf node_modules/.vega-print-icons; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-icons' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { FileIcon, KanbanIcon, SearchIcon } from '$R/src/icons';" "function Row({ Icon, label }) { return (<div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Icon size={16} /><Icon /><Icon size={24} /><span style={{ color: 'var(--primary)', display: 'inline-flex' }}><Icon /></span><span>{label}</span></div>); }" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><Row Icon={FileIcon} label=\"Arquivo\" /><Row Icon={KanbanIcon} label=\"Quadro\" /><Row Icon={SearchIcon} label=\"Buscar, para comparar\" /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,220 --screenshot="$VOSTOK_EVIDENCE/icones-arquivo-quadro-360.png" "file://$R/$D/out/index.html" )`
  - Título: Ícones de arquivo e de quadro nos dois temas
  - Mostra: nos temas claro e escuro, a 360 px, os ícones de arquivo e de quadro nos tamanhos 16, 20 e 24 e na cor primária, ao lado do ícone de busca para comparar o traço.
  - Cobre: RF-14, CT-14
  - Onde olhar: as linhas `Arquivo` e `Quadro` de cada painel, comparadas com a linha de busca.
  - Trecho: a folha com o canto dobrado na linha `Arquivo`, as três colunas do quadro na linha `Quadro`, o quarto ícone de cada linha na cor primária e o traço da mesma espessura do ícone de busca.
  - Falha: um ícone vazio ou preenchido de cor sólida, um traço mais grosso que o da busca, ou um ícone escuro sobre o fundo escuro.
  - Depende: `src/icons/`, `src/theme/`
