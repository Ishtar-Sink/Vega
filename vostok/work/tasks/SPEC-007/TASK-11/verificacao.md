### Baseline

- `pnpm vitest run src/chart-core src/chart-tooltip 2>&1 | grep -E '^\s*(Test Files|Tests)\s'`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/(chart-core|chart-tooltip)/' | sort`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): a tarefa acrescenta a linha do Heatmap na tabela "Componentes" (e a TASK-07, a TASK-08, a TASK-09 e a TASK-10, se rodarem entre o baseline e a finalização, acrescentam as delas).
- `node -e 'console.log(require("./docs/figma-retrato.json").componentes.length)'` (muda): a tarefa acrescenta a entrada do Heatmap no retrato (e as tarefas de gráfico da mesma onda, as delas).

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "Heatmap";
const PASTA = "heatmap";
const ler = (f) => fs.readFileSync(f, "utf8");
const c = JSON.parse(ler("vostok/work/tasks/SPEC-007/figma/" + PASTA + ".json")).find((x) => x.name === NOME);
const tipos = ler("src/" + PASTA + "/" + PASTA + ".types.ts");
const mapa = new Map(ler("docs/figma.md").split("\n").filter((l) => l.startsWith("| ")).map((l) => l.split("|").slice(1, -1).map((x) => x.trim())).map((x) => [x[0], x]));
const retrato = JSON.parse(ler("docs/figma-retrato.json")).componentes.find((x) => x.nome === NOME);
const n = { faltando: 0, variantes_diferentes: 0, descricao_errada: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0 };
if (!c) n.faltando = 1;
else {
  const eixosCodigo = [...tipos.matchAll(/^\s+(orientation|layout|variant)\??:/gm)].length;
  if (c.type !== "COMPONENT" || eixosCodigo !== 0 || Object.keys(c.variantAxes ?? {}).length !== 0) n.variantes_diferentes = 1;
  if ((c.description ?? "").trim() !== "@ishtar-sink/vega · " + NOME + "\nsrc/" + PASTA + "/") n.descricao_errada = 1;
  n.sem_variavel = c.unbound ?? 1;
  const l = mapa.get(NOME);
  if (!l || l[1] !== "5" || l[2] !== c.id || l[3] !== "em dia") n.mapa_faltando = 1;
  if (!retrato || retrato.no !== c.id || retrato.variantes !== 1 || retrato.assinatura !== c.assinatura) n.retrato_faltando = 1;
}
console.log("componente=" + NOME);
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: testes-heatmap.txt
pnpm vitest run src/heatmap --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/heatmap/' || true)"
pnpm exec eslint src/heatmap --max-warnings 0
pnpm exec prettier --check src/heatmap
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/heatmap --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/heatmap/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
# evidência: figma-heatmap.txt
verificar_figma
```

Resultado esperado: todos com código 0; o último imprime `componente=Heatmap`, `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

### Evidências

- `testes-heatmap.txt` (automática, da verificação)
  - Título: Mapa de calor 7 × 24 com intensidade e teclado
  - Mostra: a grade de sete dias por 24 horas desenha 168 células com intensidade que cresce com o valor; com tudo zero, todas ficam na cor de base e a dica mostra zero; as setas andam pela grade com uma parada de Tab.
  - Cobre: RF-13, RF-19, RF-20, RF-21, CT-13, CB-04, CB-05, RNF-05, RNF-06, RNF-08
  - Onde olhar: as linhas `✓` dos testes do `Heatmap` e o resumo no fim do log.
  - Trecho: `draws one cell per row and column with growing intensity`, `paints the cells with a scale of chart-1 over surface-muted`, `shows zero when every value is zero`, `moves on the grid with the arrow keys`, `opens the tooltip on focus and on hover` e `has no axe violations`.
  - Falha: se aparecer `FAIL` ou `×`, um teste quebrou; se aparecer `No test files found`, a pasta não tem testes.
- `figma-heatmap.txt` (automática, da verificação)
  - Título: Heatmap no Figma, no mapa e no retrato
  - Mostra: o componente Heatmap existe no arquivo da Vega como componente simples, com a descrição do pacote, todas as cores e textos ligados a variáveis e estilos, a linha no mapa e a entrada no retrato.
  - Cobre: RF-25
  - Onde olhar: as linhas de contagem no fim do log.
  - Trecho: `componente=Heatmap`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o componente não está no Figma; se aparecer `sem_variavel=1`, há cor ou texto solto; se aparecer `retrato_faltando=1`, o retrato não tem a entrada ou a assinatura difere.
  - Como: compara a leitura de volta do Figma com o tipo das props, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `heatmap-360.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { Heatmap } from '$R/src/heatmap/heatmap';" "const rows = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];" "const columns = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, '0'));" "const data = rows.flatMap((r, i) => columns.map((c, j) => ({ r, c, v: ((i * 7 + j * 5) % 23) + (j > 8 && j < 18 ? 20 : 0) })));" "const zeros = data.map((d) => ({ ...d, v: 0 }));" "function Scene({ theme }: { theme: string }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 24, minHeight: 520 }}><strong>{theme} · 360 px</strong><Heatmap data-print=\"hover\" aria-label=\"Execuções por hora\" data={data} rows={rows} columns={columns} row={(d) => d.r} column={(d) => d.c} value={(d) => d.v} /><Heatmap aria-label=\"Semana sem execuções\" data={zeros} rows={rows} columns={columns} row={(d) => d.r} column={(d) => d.c} value={(d) => d.v} /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Scene theme=\"light\" /><Scene theme=\"dark\" /></div>);" "setTimeout(() => { document.querySelectorAll('[data-print=hover] [data-row=\"3\"][data-column=\"12\"]').forEach((el) => el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))); }, 500);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,520 --screenshot="$VOSTOK_EVIDENCE/heatmap-360.png" "file://$R/$D/out/index.html" )`
  - Requer: `src/heatmap/heatmap.tsx`
  - Depende: `src/`
  - Título: Mapa de calor nos dois temas a 360 px
  - Mostra: a grade de sete dias por 24 horas com a escala do violeta, mais forte no horário comercial, com uma dica aberta, e a grade toda zerada na cor de base, no tema claro e no escuro, dentro de 360 px.
  - Cobre: RF-13, RF-20, CB-05, RNF-08
  - Onde olhar: em cada metade, a grade de cima com a faixa mais forte no meio e a dica de `Qua, 12`, e a de baixo inteira na cor de base.
  - Trecho: os painéis `light · 360 px` e `dark · 360 px`, os rótulos `Dom` a `Sáb` à esquerda e a dica `Qua, 12`.
  - Falha: se aparecer a grade de baixo com células coloridas, o caso de tudo zero falhou; células todas na mesma cor na grade de cima, rótulos na cor violeta ou grade cortada na borda do painel indicam falha.
- `heatmap-figma.png` (manual): print do componente `Heatmap` na seção `Gráficos` do arquivo "Vega", tirado com `get_screenshot` (node-id de `vostok/work/tasks/SPEC-007/figma/heatmap.json`) e anexado pelo agente.
  - Título: Heatmap no Figma como no código
  - Mostra: o mapa de calor do Figma com 7 × 24 células em intensidades do violeta sobre a base suave e os rótulos de dia e hora.
  - Cobre: RF-25
  - Onde olhar: o componente `Heatmap` à direita dos gráficos anteriores na seção `Gráficos`.
  - Trecho: o componente `Heatmap` com os rótulos `Dom` a `Sáb` e `00` a `21`.
  - Falha: se aparecer a grade numa cor só, células em cor fora da paleta ou rótulos na cor violeta, o desenho não segue o código.
