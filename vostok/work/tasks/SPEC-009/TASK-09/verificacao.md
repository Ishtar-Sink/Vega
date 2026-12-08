### Baseline

- `grep '^## ' docs/figma.md`
- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'`
- `pnpm exec prettier --check docs/figma-retrato.json`

### Verificação

```bash
# evidência: testes-description-list.txt
pnpm vitest run src/description-list --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/description-list/' || true)"
pnpm exec eslint src/description-list --max-warnings 0
pnpm exec prettier --check src/description-list
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/description-list --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/description-list/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `DescriptionList` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-description-list.txt` (automática, da verificação)
  - Título: Lista com um rótulo e um valor por item
  - Mostra: a lista desenha um rótulo e um valor por item, na ordem, cada par agrupado, aceita um link como valor e passa na checagem de acessibilidade.
  - Cobre: RF-08, CT-08
  - Onde olhar: as linhas `✓` de `description-list.test.tsx` e o resumo no fim do log.
  - Trecho: `renders one term and one description per item`, `groups each term with its value`, `accepts rich content as the value`, `has no axe violations` e `keeps the stylesheet free of literal colors, pixels and durations`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, os testes não foram criados.
  - Requer: `src/description-list/description-list.test.tsx`
- `description-list-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-description-list; rm -rf node_modules/.vega-print-description-list; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-description-list' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { DescriptionList } from '$R/src/description-list/description-list';" "const items = [{ label: 'Status', value: 'Aprovada' }, { label: 'Autor', value: 'Ana Souza' }, { label: 'Atualizada', value: '08/12/2026' }, { label: 'Documento', value: <a href=\"#doc\">Especificação refinada</a> }, { label: 'Resumo', value: 'Componentes genéricos para montar o painel com tabela, quadro e navegação' }];" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><DescriptionList items={items} /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,400 --screenshot="$VOSTOK_EVIDENCE/description-list-360.png" "file://$R/$D/out/index.html" )`
  - Título: Rótulo e valor lado a lado nos dois temas
  - Mostra: nos temas claro e escuro, a 360 px, cinco pares de rótulo e valor, com o rótulo esmaecido, o valor em destaque, um link como valor e o resumo longo quebrando a linha.
  - Cobre: RF-08, CT-08
  - Onde olhar: a coluna dos rótulos alinhada nas cinco linhas e o par `Resumo` quebrado em mais de uma linha.
  - Trecho: os rótulos `Status`, `Autor`, `Atualizada`, `Documento` e `Resumo` e o link `Especificação refinada`.
  - Falha: rótulo e valor um embaixo do outro, texto saindo da largura, linhas sem a borda entre elas ou cores iguais nos dois temas indicam falha.
  - Requer: `src/description-list/description-list.tsx`
  - Depende: `src/`
