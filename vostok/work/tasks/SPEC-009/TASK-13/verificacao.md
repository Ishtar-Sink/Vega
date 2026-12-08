### Baseline

- `grep '^## ' docs/figma.md`
- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'`
- `pnpm exec prettier --check docs/figma-retrato.json`

### Verificação

```bash
# evidência: testes-pager-nav.txt
pnpm vitest run src/pager-nav --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/pager-nav/' || true)"
pnpm exec eslint src/pager-nav --max-warnings 0
pnpm exec prettier --check src/pager-nav
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/pager-nav --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/pager-nav/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `PagerNav` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-pager-nav.txt` (automática, da verificação)
  - Título: Navegação mostra só os lados que existem
  - Mostra: a navegação entre anterior e próximo mostra só o lado recebido, não desenha nada sem os dois, aceita textos próprios, percorre os links pelo Tab e passa no axe.
  - Cobre: RF-12, CT-12, CB-05
  - Onde olhar: as linhas `✓` de `pager-nav.test.tsx` e o resumo no fim do log.
  - Trecho: `shows only the next link when there is no previous`, `shows only the previous link when there is no next`, `renders nothing without previous and next`, `uses the labels passed in place of the default texts`, `moves between the links with Tab` e `has no axe violations`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, os testes não foram criados.
  - Requer: `src/pager-nav/pager-nav.test.tsx`
- `pager-nav-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-pager-nav; rm -rf node_modules/.vega-print-pager-nav; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-pager-nav' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { PagerNav } from '$R/src/pager-nav/pager-nav';" "const P = { label: 'TASK-01', href: '#t1' };" "const N = { label: 'TASK-03 · Um título longo que quebra em mais de uma linha', href: '#t3' };" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><span>Os dois lados</span><PagerNav previous={P} next={N} /><span>Só o próximo</span><PagerNav next={{ label: 'TASK-02', href: '#t2' }} /><span>Só o anterior</span><PagerNav previous={P} /><span>Sem nenhum (nada abaixo)</span><PagerNav /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" "setTimeout(() => { document.querySelectorAll('[data-theme=dark] a')[0]?.focus(); }, 300);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,520 --screenshot="$VOSTOK_EVIDENCE/pager-nav-360.png" "file://$R/$D/out/index.html" )`
  - Título: Navegação anterior e próxima nos dois temas
  - Mostra: nos temas claro e escuro, a 360 px, a navegação com os dois lados, só com o próximo à direita, só com o anterior à esquerda e vazia, com o anel de foco no anterior do tema escuro.
  - Cobre: RF-12, CT-12, CB-05
  - Onde olhar: em "Só o próximo", o link encostado à direita; em "Sem nenhum", nada abaixo do texto; no escuro, o anel de foco no primeiro link.
  - Trecho: `Anterior` com `TASK-01` à esquerda e `Próximo` com `TASK-03` à direita, o título longo quebrado sem sair do painel, os chevrons apontando para fora e o anel de foco no tema escuro.
  - Falha: o próximo encostado à esquerda quando não há anterior, algo desenhado em "Sem nenhum", texto saindo do painel, cores iguais nos dois temas ou nenhum anel de foco no tema escuro indicam falha.
  - Requer: `src/pager-nav/pager-nav.tsx`
  - Depende: `src/`
