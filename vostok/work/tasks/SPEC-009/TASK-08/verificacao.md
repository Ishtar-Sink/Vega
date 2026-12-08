### Baseline

- `grep '^## ' docs/figma.md`
- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'`
- `pnpm exec prettier --check docs/figma-retrato.json`

### Verificação

```bash
# evidência: testes-data-table.txt
pnpm vitest run src/data-table --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/data-table/' || true)"
pnpm exec eslint src/data-table --max-warnings 0
pnpm exec prettier --check src/data-table
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/data-table --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/data-table/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; os testes do `DataTable` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`.

### Evidências

- `testes-data-table.txt` (automática, da verificação)
  - Título: Tabela com linha-link, botão à parte e vazio
  - Mostra: a tabela desenha a legenda, os cabeçalhos e as linhas na ordem, vira link pela primeira coluna sem engolir o botão das outras células, navega pelo teclado e mostra o conteúdo de vazio sem linhas.
  - Cobre: RF-06, RF-07, CT-06, CT-07, CB-01
  - Onde olhar: as linhas `✓` de `data-table.test.tsx` e o resumo no fim do log.
  - Trecho: `renders the caption, the headers and the rows in order`, `turns the row into a link on the first column`, `keeps buttons of the other cells out of the link`, `breaks the cells only between words and scrolls sideways`, `wraps the table in a focusable, named scroll region`, `shows the empty content in place of the body`, `has no axe violations` e `animates the row hover only with motion tokens and stops with reduced motion`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, os testes não foram criados.
  - Requer: `src/data-table/data-table.test.tsx`
- `data-table-360.png` (print): `( set -e; R="$PWD"; D=node_modules/.vega-print-data-table; rm -rf node_modules/.vega-print-data-table; mkdir -p "$D"; trap 'rm -rf node_modules/.vega-print-data-table' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { DataTable } from '$R/src/data-table/data-table';" "const rows = [{ id: 'SPEC-001', title: 'Catálogo', status: 'Aprovada', done: '3/5' }, { id: 'SPEC-002', title: 'Busca por voz', status: 'Em execução', done: '1/4' }];" "const columns = [{ id: 'spec', header: 'Spec', cell: (r) => (<span style={{ display: 'grid' }}><span style={{ color: 'var(--primary)', fontSize: 'var(--font-size-xs)' }}>{r.id}</span><span>{r.title}</span></span>) }, { id: 'status', header: 'Status', cell: (r) => r.status }, { id: 'done', header: 'Tarefas', cell: (r) => r.done, align: 'end', width: '22%' }, { id: 'acao', header: 'Ação', cell: () => (<button type=\"button\">Arquivar</button>), align: 'end' }];" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><DataTable caption=\"Specs\" columns={columns} rows={rows} rowKey={(r) => r.id} rowHref={(r) => '#' + r.id} /><span>Sem linhas</span><DataTable caption=\"Specs vazias\" columns={columns} rows={[]} rowKey={(r) => r.id} empty=\"Nenhuma spec.\" /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" "setTimeout(() => { document.querySelector('[data-theme=dark] a')?.focus(); }, 500);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,520 --screenshot="$VOSTOK_EVIDENCE/data-table-360.png" "file://$R/$D/out/index.html" )`
  - Título: Tabela com linha-link e vazio nos dois temas
  - Mostra: nos temas claro e escuro, a 360 px, a tabela com cabeçalho, duas linhas com ID e título, o botão na última coluna, o foco da primeira linha no escuro e a tabela vazia com a mensagem, sem palavra quebrada no meio e com a tabela rolando para o lado dentro do envoltório.
  - Cobre: RF-06, RF-07, CT-06, CT-07, FA-01
  - Onde olhar: no escuro, o contorno de foco em volta da linha `SPEC-001`; embaixo de cada tema, a célula `Nenhuma spec.`.
  - Trecho: os cabeçalhos `Spec`, `Status`, `Tarefas` e `Ação`, as linhas `SPEC-001` e `SPEC-002`, os botões `Arquivar` e a mensagem `Nenhuma spec.`.
  - Falha: se o contorno de foco cobrir só o texto da primeira célula, a área do link não cobre a linha; palavra quebrada no meio, texto saindo da largura sem rolagem, cores iguais nos dois temas ou a legenda `Specs` visível também indicam falha.
  - Requer: `src/data-table/data-table.tsx`
  - Depende: `src/`
