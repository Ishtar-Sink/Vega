### Baseline

- `pnpm vitest run src/theme --reporter=verbose 2>&1 | grep -E '^ *(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec tsc --noEmit --pretty false`
- `pnpm exec eslint src/theme --max-warnings 0`
- `grep -E '^\[project/theme-0(1|3|5|6|7|8)\]' vostok/rules/project/theme.md`

### Verificação

```bash
# evidência: testes-tema.txt
pnpm vitest run src/theme --reporter=verbose
pnpm exec tsc --noEmit --pretty false
pnpm exec eslint src/theme --max-warnings 0
pnpm exec prettier --check src/theme
( for f in src/theme/tokens.ts src/theme/tokens.css src/theme/theme.ts src/theme/contrast.ts; do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
```

Resultado esperado: todos com código 0; o `tsc` sem nenhuma linha de saída, o que também prova que os dois `@ts-expect-error` novos de `theme.test.ts` (paleta parcial e tema sem `primary`) recusam o tema, porque uma diretiva sem erro vira `Unused '@ts-expect-error' directive`.

### Evidências

- `testes-tema.txt` (automática, da verificação)
  - Título: Paleta de gráficos nos dois temas e no CSS
  - Mostra: os oito tokens de gráfico existem nos temas claro e escuro, na ordem pedida, espelhados no CSS e sobrescrevíveis por variável CSS; um tema sem a paleta é aceito e a paleta parcial é recusada.
  - Cobre: RF-01, RF-02, RF-03, RF-04, RF-06, CT-01, CT-02, CT-03, CT-04, CB-07
  - Onde olhar: as linhas `✓` de `tokens.test.ts` e `theme.test.ts` e o resumo no fim do log.
  - Trecho: as linhas `light chart palette has the eight colors in order`, `dark chart palette has the eight provisional colors in order`, `marks the dark chart palette as provisional in tokens.ts`, `tokens.css declares --chart-1 to --chart-8 under each theme`, `chart palette is overridable by CSS variables at runtime in light`, `accepts a theme without the chart palette`, `rejects, at type level, a partial chart palette` e `rejects, at type level, a theme without primary`.
  - Falha: se aparecer `FAIL`, um teste do tema quebrou; se aparecer `×`, o caso daquela linha não passou; se aparecer `No test files found`, o filtro não achou os testes.
- `paleta-graficos-360.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "const slots = [1, 2, 3, 4, 5, 6, 7, 8];" "function Scene({ theme }: { theme: string }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 24, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12, minHeight: 480 }}><strong>{theme} · 360 px</strong><div style={{ display: 'flex', gap: 2, height: 32 }}>{slots.map((n) => <span key={n} style={{ flex: 1, background: 'var(--chart-' + String(n) + ')' }} />)}</div>{slots.map((n) => <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 48, height: 24, borderRadius: 4, background: 'var(--chart-' + String(n) + ')' }} /><span>--chart-{n}</span></div>)}</section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Scene theme=\"light\" /><Scene theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,480 --screenshot="$VOSTOK_EVIDENCE/paleta-graficos-360.png" "file://$R/$D/out/index.html" )`
  - Título: Oito cores de gráfico nos temas claro e escuro
  - Mostra: a faixa com as oito cores lado a lado e uma amostra de cada `--chart-N`, a 360 px, no tema claro e no escuro, só pelas variáveis CSS.
  - Cobre: RF-01, RF-02, RF-03
  - Onde olhar: a faixa colorida no topo de cada painel e as amostras à esquerda dos nomes.
  - Trecho: no painel claro, violeta, laranja, ciano, amarelo, rosa, verde, azul e vermelho, nessa ordem; no escuro, a mesma ordem de matizes, mais clara; os nomes `--chart-1` a `--chart-8` ao lado.
  - Falha: amostras vazias (sem cor), a mesma cor nos dois temas, ou a ordem de matizes diferente entre os painéis.
  - Depende: `src/theme/tokens.css`, `src/theme/fonts.css`
- `regra-tema.diff` (diff): `vostok/rules/project/theme.md`
  - Título: Regras de tema com a exceção da paleta de gráficos
  - Mostra: a regra do tema completo ganha a exceção da paleta de gráficos, inteira ou ausente, e a regra da sobrescrita por CSS passa a citar `--chart-1` a `--chart-8`.
  - Cobre: RF-06
  - Onde olhar: as linhas `[project/theme-02]` e `[project/theme-04]` da diff.
  - Trecho: `Exceção: a paleta de gráficos` e `--chart-1` a `--chart-8`.
  - Falha: se aparecer `-[project/theme-05]` ou `-[project/theme-07]`, uma regra que não devia mudar foi alterada.
