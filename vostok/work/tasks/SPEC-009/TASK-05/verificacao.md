### Baseline

- `pnpm vitest run src/app-shell/sidebar.test.tsx src/app-shell/app-shell.test.tsx --reporter=verbose 2>&1 | grep -E '^ +(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/app-shell/' | sort || true`
- `pnpm exec eslint src/app-shell --max-warnings 0`
- `pnpm exec prettier --check src/app-shell docs/figma-retrato.json`
- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): as assinaturas de `Sidebar` e de `AppShell`, que contém uma instância dela, mudam com a Sidebar nova

### Verificação

```bash
# evidência: testes-sidebar.txt
pnpm vitest run src/app-shell/sidebar.test.tsx src/app-shell/app-shell.test.tsx --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/app-shell/' || true)"
pnpm exec eslint src/app-shell --max-warnings 0
pnpm exec prettier --check src/app-shell
test -z "$(grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/app-shell/sidebar.tsx src/app-shell/sidebar.types.ts src/app-shell/sidebar.module.css || true)"
( for f in src/app-shell/sidebar.tsx src/app-shell/sidebar.types.ts src/app-shell/sidebar.module.css; do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes da `Sidebar` e do `AppShell` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-sidebar.txt` (automática, da verificação)
  - Título: Conteúdo livre entre os itens e o rodapé da barra
  - Mostra: a barra lateral desenha o conteúdo recebido logo depois dos itens e antes do rodapé, sem mudar o desenho quando não há conteúdo, e passa no axe.
  - Cobre: RF-26, CT-26
  - Onde olhar: as linhas `✓` de `sidebar.test.tsx` e o resumo no fim do log.
  - Trecho: `draws children after the items and before the footer`, `keeps the layout without children`, `has no axe violations with children` e `styles the slot only with tokens`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, o filtro não achou os testes.
- `sidebar-slot.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { Sidebar } from '$R/src/app-shell/sidebar';" "import { BookOpenIcon, HomeIcon, LayersIcon, SettingsIcon } from '$R/src/icons/interface-icons';" "const items = [{ id: 'a', label: 'Painel', icon: <HomeIcon />, href: '#a', current: true }, { id: 'b', label: 'Specs', icon: <BookOpenIcon />, href: '#b', badge: '3' }, { id: 'c', label: 'Tarefas', icon: <LayersIcon />, href: '#c' }];" "function Panel({ theme }) { return (<div data-theme={theme} style={{ background: 'var(--bg)', color: 'var(--text)' }}><Sidebar brand={<strong>{'Vostok · ' + theme}</strong>} items={items} footer={<a href=\"#s\" style={{ display: 'flex', gap: 8, alignItems: 'center', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}><SettingsIcon />Configurações</a>}><section aria-label=\"Em andamento\" style={{ padding: '0 12px', fontFamily: 'var(--font-body)' }}><strong style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>EM ANDAMENTO</strong><p style={{ margin: '8px 0 0' }}>SPEC-001 · Catálogo</p><p style={{ margin: '4px 0 0' }}>SPEC-003 · Pagamento</p></section></Sidebar></div>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=480,640 --screenshot="$VOSTOK_EVIDENCE/sidebar-slot.png" "file://$R/$D/out/index.html" )`
  - Título: Grupo "Em andamento" entre os itens e o rodapé
  - Mostra: nos temas claro e escuro, a barra lateral com três itens, o grupo "Em andamento" logo abaixo do último item e o rodapé "Configurações" no fim da barra.
  - Cobre: RF-26, CT-26
  - Onde olhar: em cada barra, o bloco "EM ANDAMENTO" logo abaixo de "Tarefas" e o rodapé colado na base.
  - Trecho: o grupo com `SPEC-001 · Catálogo` e `SPEC-003 · Pagamento` entre `Tarefas` e `Configurações`, nos dois temas.
  - Falha: se o grupo não aparecer, aparecer acima dos itens, dentro do rodapé ou colado no rodapé com um vão grande abaixo dos itens, o slot falhou; um tema igual ao outro também indica falha.
  - Depende: `src/app-shell/`, `src/theme/`, `src/icons/`
