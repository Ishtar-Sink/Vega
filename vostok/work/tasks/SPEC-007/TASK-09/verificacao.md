### Baseline

- `pnpm vitest run src/chart-core src/chart-tooltip 2>&1 | grep -E '^\s*(Test Files|Tests)\s'`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/(chart-core|chart-tooltip)/' | sort`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): a tarefa acrescenta a linha do DonutChart na tabela "Componentes" (e a TASK-07, a TASK-08, a TASK-10 e a TASK-11, se rodarem entre o baseline e a finalização, acrescentam as delas).
- `node -e 'console.log(require("./docs/figma-retrato.json").componentes.length)'` (muda): a tarefa acrescenta a entrada do DonutChart no retrato (e as tarefas de gráfico da mesma onda, as delas).

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "DonutChart";
const PASTA = "donut-chart";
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
# evidência: testes-donut-chart.txt
pnpm vitest run src/donut-chart --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/donut-chart/' || true)"
pnpm exec eslint src/donut-chart --max-warnings 0
pnpm exec prettier --check src/donut-chart
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/donut-chart --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/donut-chart/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
# evidência: figma-donut-chart.txt
verificar_figma
```

Resultado esperado: todos com código 0; o último imprime `componente=DonutChart`, `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

### Evidências

- `testes-donut-chart.txt` (automática, da verificação)
  - Título: Rosca com seis fatias, Outros, total e teclado
  - Mostra: com nove categorias, a rosca desenha seis fatias e "Outros" com a soma das demais, mostra o total no centro, percorre as fatias pelas setas com uma parada de Tab, abre a dica no foco, mostra a fatia minúscula e tira a fatia escondida do total.
  - Cobre: RF-11, RF-19, RF-20, RF-21, CT-11, CT-18, CB-04, CB-06, RNF-05, RNF-06, RNF-08
  - Onde olhar: as linhas `✓` dos testes do `DonutChart` e o resumo no fim do log.
  - Trecho: `draws six slices and Others with the sum of the rest`, `shows the total in the center`, `moves between slices with the arrow keys`, `opens the tooltip on focus and on hover`, `draws a tiny slice with the minimum angle and shows it in the tooltip`, `removes hidden slices from the ring and the total` e `has no axe violations`.
  - Falha: se aparecer `FAIL` ou `×`, um teste quebrou; se aparecer `No test files found`, a pasta não tem testes.
- `figma-donut-chart.txt` (automática, da verificação)
  - Título: DonutChart no Figma, no mapa e no retrato
  - Mostra: o componente DonutChart existe no arquivo da Vega como componente simples, com a descrição do pacote, todas as cores e textos ligados a variáveis e estilos, a linha no mapa e a entrada no retrato.
  - Cobre: RF-25
  - Onde olhar: as linhas de contagem no fim do log.
  - Trecho: `componente=DonutChart`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o componente não está no Figma; se aparecer `sem_variavel=1`, há cor ou texto solto; se aparecer `retrato_faltando=1`, o retrato não tem a entrada ou a assinatura difere.
  - Como: compara a leitura de volta do Figma com o tipo das props, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `donut-chart-360.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { DonutChart } from '$R/src/donut-chart/donut-chart';" "const names = ['Testes', 'Revisão', 'Build', 'Lint', 'Tipos', 'Docs', 'Deploy', 'Infra', 'Ajustes'];" "const values = [40, 30, 20, 15, 10, 8, 5, 3, 2];" "const categories = names.map((name, i) => ({ key: 'c' + String(i + 1), name }));" "const data = categories.map((c, i) => ({ key: c.key, v: values[i] ?? 0 }));" "const small = [{ key: 'a', name: 'Aprovadas' }, { key: 'b', name: 'Recusadas' }];" "const smallData = [{ key: 'a', v: 1000 }, { key: 'b', v: 5 }];" "function Scene({ theme }: { theme: string }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 16, minHeight: 640 }}><strong>{theme} · 360 px</strong><DonutChart aria-label=\"Retrabalho por categoria\" data={data} categories={categories} category={(d) => d.key} value={(d) => d.v} /><DonutChart data-print=\"small\" aria-label=\"Revisões\" data={smallData} categories={small} category={(d) => d.key} value={(d) => d.v} /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Scene theme=\"light\" /><Scene theme=\"dark\" /></div>);" "setTimeout(() => { document.querySelectorAll('[data-print=small] [data-column=\"1\"]').forEach((el) => el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))); }, 500);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --force-prefers-reduced-motion --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,640 --screenshot="$VOSTOK_EVIDENCE/donut-chart-360.png" "file://$R/$D/out/index.html" )`
  - Requer: `src/donut-chart/donut-chart.tsx`
  - Depende: `src/`
  - Título: Rosca nos dois temas a 360 px
  - Mostra: a rosca com seis fatias coloridas e "Outros" em cinza, o total no centro, e uma fatia minúscula visível com a dica aberta, no tema claro e no escuro, dentro de 360 px.
  - Cobre: RF-11, RF-20, CB-06, RNF-08
  - Onde olhar: em cada metade, a rosca de cima com `133` no centro e a de baixo com a fatia fina de `Recusadas` e a dica ao lado.
  - Trecho: as roscas com `133` e `1.005` no centro e a dica `Recusadas` com `5`, nos painéis `light · 360 px` e `dark · 360 px`.
  - Falha: se aparecer uma rosca sem fatia fina, o ângulo mínimo não funcionou; texto do centro na cor de uma fatia, rosca cortada na borda do painel ou as mesmas cores de fundo nos dois temas indicam falha.
- `donut-chart-figma.png` (manual): print do componente `DonutChart` na seção `Gráficos` do arquivo "Vega", tirado com `get_screenshot` (node-id de `vostok/work/tasks/SPEC-007/figma/donut-chart.json`) e anexado pelo agente.
  - Título: DonutChart no Figma como no código
  - Mostra: a rosca do Figma com quatro fatias nas cores da paleta, separação clara entre elas e o total no centro.
  - Cobre: RF-25
  - Onde olhar: o componente `DonutChart` à direita dos gráficos anteriores na seção `Gráficos`.
  - Trecho: o componente `DonutChart` com `100` no centro.
  - Falha: se aparecer uma pizza cheia sem furo, fatias encostadas sem separação ou cores fora da paleta, o desenho não segue o código.
