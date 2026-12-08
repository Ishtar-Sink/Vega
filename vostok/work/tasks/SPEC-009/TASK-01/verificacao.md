### Baseline

- `pnpm vitest run src/button --reporter=verbose 2>&1 | grep -E '^\s+(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/button/' | sort`
- `pnpm exec eslint src/button --max-warnings 0`
- `pnpm exec prettier --check src/button docs/figma-retrato.json`
- `grep -E '^\| Button \|' docs/figma.md`
- `node -e 'const c = require("./docs/figma-retrato.json").componentes.find((x) => x.nome === "Button"); console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): a entrada `Button` passa de 50 para 60 variantes e ganha outra assinatura, com a variante `danger` e o ícone.

### Verificação

```bash
# evidência: testes-botao.txt
pnpm vitest run src/button --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/button/' || true)"
pnpm exec eslint src/button --max-warnings 0
pnpm exec prettier --check src/button
( for f in src/button/button.tsx src/button/button.module.css; do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `Button` passam, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-botao.txt` (automática, da verificação)
  - Título: Botão de perigo e botão com ícone funcionando
  - Mostra: o botão de perigo usa o tom de perigo e o mantém carregando, com o nome acessível; o ícone vem antes do rótulo, escondido do leitor de tela, e dá lugar ao indicador ao carregar; o botão padrão não muda.
  - Cobre: RF-01, RF-02, CT-01, CT-02, CB-04
  - Onde olhar: as linhas `✓` de `button.test.tsx` e o resumo no fim do log.
  - Trecho: `applies the danger variant with danger tokens`, `keeps the danger tone and the accessible name while loading`, `draws the icon before the label, hidden from assistive tech`, `shows the spinner in place of the icon while loading`, `keeps the default design without icon or danger`, `has no axe violations in the danger variant, also loading` e `uses no literal color, size or duration in the styles`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `×`, um teste falhou.
- `botao-perigo-icone-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-button; rm -rf node_modules/.vega-print-button; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-button' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { Button } from '$R/src/button/button';" "import { PlusIcon, SearchIcon, TrashIcon } from '$R/src/icons/interface-icons';" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><Button variant=\"danger\">Excluir</Button><Button variant=\"danger\" icon={<TrashIcon size={16} />}>Excluir spec</Button><Button variant=\"danger\" loading>Excluindo</Button><Button icon={<SearchIcon size={16} />}>Buscar</Button><Button variant=\"primary\" icon={<PlusIcon size={16} />}>Nova spec</Button><Button variant=\"primary\" icon={<PlusIcon size={16} />} loading>Criando</Button><Button>Sem ícone</Button></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,480 --screenshot="$VOSTOK_EVIDENCE/botao-perigo-icone-360.png" "file://$R/$D/out/index.html" )`
  - Título: Botões de perigo e com ícone nos dois temas
  - Mostra: nos temas claro e escuro, a 360 px, o botão de perigo com texto e borda vermelhos, com ícone e carregando, e os botões com ícone antes do rótulo, inclusive o indicador no lugar do ícone ao carregar.
  - Cobre: RF-01, RF-02, CB-04
  - Onde olhar: as três primeiras linhas de cada painel (perigo) e as três seguintes (ícone); o botão `Sem ícone` no fim, igual ao de antes.
  - Trecho: o texto `Excluir` em vermelho com borda vermelha nos dois temas, a lixeira antes de `Excluir spec`, a lupa antes de `Buscar` e o anel girando antes de `Criando`.
  - Falha: um botão de perigo cinza ou roxo, o ícone depois do rótulo, a cruz e o anel juntos no botão primário que carrega, ou texto ilegível no tema escuro.
  - Depende: `src/button/`, `src/icons/`, `src/theme/`
