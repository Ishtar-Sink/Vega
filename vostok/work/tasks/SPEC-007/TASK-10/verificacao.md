### Baseline

- `pnpm vitest run src/chart-core src/chart-tooltip 2>&1 | grep -E '^\s*(Test Files|Tests)\s'`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/(chart-core|chart-tooltip)/' | sort`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): a tarefa acrescenta a linha do ScatterChart na tabela "Componentes" (e a TASK-07, a TASK-08, a TASK-09 e a TASK-11, se rodarem entre o baseline e a finalização, acrescentam as delas).
- `node -e 'console.log(require("./docs/figma-retrato.json").componentes.length)'` (muda): a tarefa acrescenta a entrada do ScatterChart no retrato (e as tarefas de gráfico da mesma onda, as delas).

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "ScatterChart";
const PASTA = "scatter-chart";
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
# evidência: testes-scatter-chart.txt
pnpm vitest run src/scatter-chart --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/scatter-chart/' || true)"
pnpm exec eslint src/scatter-chart --max-warnings 0
pnpm exec prettier --check src/scatter-chart
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/scatter-chart --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/scatter-chart/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
# evidência: figma-scatter-chart.txt
verificar_figma
```

Resultado esperado: todos com código 0; o último imprime `componente=ScatterChart`, `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

### Evidências

- `testes-scatter-chart.txt` (automática, da verificação)
  - Título: Dispersão nas escalas, com Outros e teclado
  - Mostra: os pontos de duas séries caem nas posições das escalas, com as cores das séries; com dez séries, os pontos das excedentes ficam em "Outros" na cor neutra; as setas percorrem os pontos em ordem de x com uma parada de Tab e o foco abre a dica.
  - Cobre: RF-08, RF-12, RF-19, RF-20, RF-21, CT-08, CT-12, CB-04, RNF-05, RNF-06, RNF-08
  - Onde olhar: as linhas `✓` dos testes do `ScatterChart` e o resumo no fim do log.
  - Trecho: `places the points by the scales with the series colors`, `puts the points beyond eight series into Others`, `walks the points in x order with the arrow keys`, `opens the tooltip on focus and on hover`, `hides the points of hidden series` e `has no axe violations`.
  - Falha: se aparecer `FAIL` ou `×`, um teste quebrou; se aparecer `No test files found`, a pasta não tem testes.
- `figma-scatter-chart.txt` (automática, da verificação)
  - Título: ScatterChart no Figma, no mapa e no retrato
  - Mostra: o componente ScatterChart existe no arquivo da Vega como componente simples, com a descrição do pacote, todas as cores e textos ligados a variáveis e estilos, a linha no mapa e a entrada no retrato.
  - Cobre: RF-25
  - Onde olhar: as linhas de contagem no fim do log.
  - Trecho: `componente=ScatterChart`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o componente não está no Figma; se aparecer `sem_variavel=1`, há cor ou texto solto; se aparecer `retrato_faltando=1`, o retrato não tem a entrada ou a assinatura difere.
  - Como: compara a leitura de volta do Figma com o tipo das props, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `scatter-chart-360.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { ScatterChart } from '$R/src/scatter-chart/scatter-chart';" "const three = [{ key: 'a', name: 'Planejador' }, { key: 'b', name: 'Desenvolvedor' }, { key: 'c', name: 'Revisor' }];" "const keys = ['a', 'b', 'c'];" "const pts = Array.from({ length: 30 }, (_, i) => ({ s: keys[i % 3] ?? 'a', x: (i * 37) % 100, y: ((i * 53) % 80) + (i % 3) * 10 }));" "const ten = Array.from({ length: 10 }, (_, k) => ({ key: 's' + String(k + 1), name: 'Agente ' + String(k + 1) }));" "const many = Array.from({ length: 40 }, (_, i) => ({ s: 's' + String((i % 10) + 1), x: (i * 13) % 60, y: (i * 29) % 50 }));" "function Scene({ theme }: { theme: string }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 16, minHeight: 640 }}><strong>{theme} · 360 px</strong><ScatterChart data-print=\"hover\" aria-label=\"Tempo por tamanho\" data={pts} series={three} x={(d) => d.x} y={(d) => d.y} seriesOf={(d) => d.s} /><ScatterChart aria-label=\"Dez agentes\" data={many} series={ten} x={(d) => d.x} y={(d) => d.y} seriesOf={(d) => d.s} /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Scene theme=\"light\" /><Scene theme=\"dark\" /></div>);" "setTimeout(() => { document.querySelectorAll('[data-print=hover] [data-column=\"10\"]').forEach((el) => el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))); }, 500);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,640 --screenshot="$VOSTOK_EVIDENCE/scatter-chart-360.png" "file://$R/$D/out/index.html" )`
  - Requer: `src/scatter-chart/scatter-chart.tsx`
  - Depende: `src/`
  - Título: Dispersão nos dois temas a 360 px
  - Mostra: a dispersão de três séries com eixos, grade e uma dica aberta, e a de dez séries com os pontos excedentes em cinza, no tema claro e no escuro, dentro de 360 px.
  - Cobre: RF-08, RF-12, RF-20, RNF-08
  - Onde olhar: em cada metade, o gráfico de cima com a dica sobre um ponto e o de baixo com pontos cinza de "Outros" entre os coloridos.
  - Trecho: os painéis `light · 360 px` e `dark · 360 px`, cada um com os dois gráficos, os rótulos dos eixos e a dica com o nome de uma série.
  - Falha: se aparecer um ponto fora da área do gráfico, as escalas falharam; rótulos dos eixos na cor de uma série, pontos de dez cores diferentes no gráfico de baixo ou o gráfico cortado na borda do painel indicam falha.
- `scatter-chart-figma.png` (manual): print do componente `ScatterChart` na seção `Gráficos` do arquivo "Vega", tirado com `get_screenshot` (node-id de `vostok/work/tasks/SPEC-007/figma/scatter-chart.json`) e anexado pelo agente.
  - Título: ScatterChart no Figma como no código
  - Mostra: a dispersão do Figma com a grade, os rótulos em cor suave e doze pontos em três cores da paleta.
  - Cobre: RF-25
  - Onde olhar: o componente `ScatterChart` à direita dos gráficos anteriores na seção `Gráficos`.
  - Trecho: o componente `ScatterChart` com os rótulos `0` a `10` nos eixos.
  - Falha: se aparecer um ponto em cor fora da paleta, rótulos na cor de uma série ou pontos fora da grade, o desenho não segue o código.
