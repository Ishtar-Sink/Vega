### Baseline

- `pnpm vitest run src/button src/empty-state src/chart-core src/chart-legend src/bar-chart src/donut-chart 2>&1 | grep -E '^\s*(Test Files|Tests)\s'`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/(button|empty-state|chart-core|chart-legend|bar-chart|donut-chart)/' | sort`
- `pnpm exec eslint src/button src/empty-state src/chart-core src/chart-legend src/bar-chart src/donut-chart --max-warnings 0`
- `pnpm exec prettier --check docs/figma-retrato.json`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): a tabela "Componentes" ganha a linha do ChartFrame.
- `node -p "require('./docs/figma-retrato.json').componentes.length"` (muda): o retrato ganha a entrada do ChartFrame.

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const ler = (f) => fs.readFileSync(f, "utf8");
const c = JSON.parse(ler("vostok/work/tasks/SPEC-007/figma/chart-frame.json"));
const n = { codigo_divergente: 0, faltando: 0, tipo_errado: 0, variantes_diferentes: 0, descricao_errada: 0, fora_da_secao: 0, instancias_faltando: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0, retrato_fora_de_ordem: 0 };
const tipos = ler("src/chart-frame/chart-frame.types.ts");
const props = tipos.slice(tipos.indexOf("interface ChartFrameProps"));
if (/^\s+(variant|orientation|layout|tone|size)\??:/m.test(props.slice(0, props.indexOf("\n}"))) || !/export function ChartFrame\b/.test(ler("src/chart-frame/chart-frame.tsx"))) { n.codigo_divergente++; console.log("codigo_divergente ChartFrame"); }
if (c.faltando) { n.faltando++; console.log("faltando ChartFrame"); }
else {
  if (c.type !== "COMPONENT") { n.tipo_errado++; console.log("tipo_errado " + c.type); }
  if ((c.variants ?? []).length !== 0) { n.variantes_diferentes++; console.log("variantes_diferentes " + c.variants.length); }
  if ((c.description ?? "").trim() !== "@ishtar-sink/vega · ChartFrame\nsrc/chart-frame/") { n.descricao_errada++; console.log("descricao_errada"); }
  if (c.secao !== "Gráficos") { n.fora_da_secao++; console.log("fora_da_secao " + c.secao); }
  for (const i of ["BarChart", "Button", "ChartLegend"]) if (!(c.instancias ?? []).includes(i)) { n.instancias_faltando++; console.log("instancia_faltando " + i); }
  n.sem_variavel = c.unbound ?? 0;
  const doc = ler("docs/figma.md");
  const secao = (doc.split(/^## Componentes\s*$/m)[1] || "").split(/^## /m)[0];
  const linha = secao.split("\n").filter((l) => l.startsWith("| ChartFrame |")).map((l) => l.split("|").slice(1, -1).map((x) => x.trim().replaceAll("`", "")));
  if (linha.length !== 1 || linha[0][1] !== "5" || linha[0][2] !== c.id || linha[0][3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando ChartFrame"); }
  const r = JSON.parse(ler("docs/figma-retrato.json"));
  const e = r.componentes.filter((x) => x.nome === "ChartFrame");
  if (e.length !== 1 || e[0].no !== c.id || e[0].variantes !== 1 || e[0].assinatura !== c.assinatura) { n.retrato_faltando++; console.log("retrato_faltando ChartFrame"); }
  const nomes = r.componentes.map((x) => x.nome);
  if (nomes.join("|") !== [...nomes].sort((a, b) => a.localeCompare(b)).join("|")) { n.retrato_fora_de_ordem++; console.log("retrato_fora_de_ordem"); }
  console.log("componente=" + c.name);
  console.log("no=" + c.id);
}
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: testes-chart-frame.txt
pnpm vitest run src/chart-frame --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/chart-frame/' || true)"
pnpm exec eslint src/chart-frame --max-warnings 0
pnpm exec prettier --check src/chart-frame docs/figma-retrato.json
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/chart-frame --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
test -z "$(grep -nE '[0-9.]+(px|ms)\b|font-weight: *[0-9]|line-height: *[0-9]|z-index: *[0-9]|--chart-' src/chart-frame/chart-frame.module.css || true)"
( for f in $(find src/chart-frame -type f ! -name '*.test.*'); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
# evidência: figma-chart-frame.txt
verificar_figma
```

Resultado esperado: código 0. `testes-chart-frame.txt` com um `✓` por teste dos dois arquivos de `src/chart-frame` e o resumo sem `failed`; `figma-chart-frame.txt` com `componente=ChartFrame`, `no=<id>` e zero em `codigo_divergente`, `faltando`, `tipo_errado`, `variantes_diferentes`, `descricao_errada`, `fora_da_secao`, `instancias_faltando`, `sem_variavel`, `mapa_faltando`, `retrato_faltando` e `retrato_fora_de_ordem`.

### Evidências

- `testes-chart-frame.txt` (automática, da verificação)
  - Título: Quadro de gráfico com legenda, tabela e vazio
  - Mostra: dentro do quadro, desligar uma série na legenda, com mouse ou teclado, tira a série do gráfico sem mudar a cor das outras; na rosca, a fatia sai e o total do centro diminui; o botão troca o gráfico pela tabela com as mesmas linhas; sem séries visíveis ou sem dados aparece o aviso de vazio, com a legenda ainda lá; com uma série só, não há legenda.
  - Cobre: RF-16, RF-18, RF-21, RN-01, RN-03, CT-07, CT-15, CT-17, CB-01, CB-03, RNF-04, RNF-05, RNF-06, RNF-08
  - Onde olhar: as linhas `✓` dos testes de `chart-frame.test.tsx` e de `chart-frame.utils.test.ts`, e o resumo no fim.
  - Trecho: as linhas com `keeps the series colors when a series is hidden and values are reordered`, `toggles a series with the mouse and the keyboard`, `removes a hidden slice and its value from the donut total`, `switches between the chart and the table`, `warns when a chart with two series is used outside a frame`, `shows the empty state with the legend when every series is hidden`, `has no legend with a single series` e `has no axe violations in the chart and the table views`.
  - Falha: se aparecer `FAIL`, um teste quebrou; se aparecer `No test files found`, o filtro não achou os testes da pasta.
  - Requer: `src/chart-frame/chart-frame.test.tsx`, `src/chart-frame/chart-frame.utils.test.ts`
- `figma-chart-frame.txt` (automática, da verificação)
  - Título: ChartFrame no Figma, no mapa e no retrato
  - Mostra: o ChartFrame está no Figma, na seção de gráficos, com a legenda, o botão e o gráfico de barras como instâncias, tudo ligado a variáveis e estilos, com a linha no mapa e a entrada no retrato.
  - Cobre: RF-25
  - Onde olhar: as linhas de contagem no fim; antes delas, uma linha por diferença achada.
  - Trecho: `componente=ChartFrame`, `faltando=0`, `instancias_faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `instancia_faltando ChartLegend`, a legenda foi desenhada à mão e não como instância; se aparecer `sem_variavel=1` ou mais, há valor solto; se aparecer `mapa_faltando=1`, falta a linha no mapa; se aparecer `retrato_faltando=1`, o retrato não bate com o Figma.
  - Como: compara a leitura de volta do Figma com os tipos do código, a tabela de `docs/figma.md` e `docs/figma-retrato.json`.
  - Requer: `vostok/work/tasks/SPEC-007/figma/chart-frame.json`
- `chart-frame-360.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], css: { modules: { localsConvention: 'camelCaseOnly' } }, build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { ChartFrame } from '$R/src/chart-frame/chart-frame';" "import { BarChart } from '$R/src/bar-chart/bar-chart';" "type Row = { day: string; a: number; b: number; c: number };" "const DATA: Row[] = [{ day: 'seg', a: 12, b: 5, c: 8 }, { day: 'ter', a: 9, b: 7, c: 4 }, { day: 'qua', a: 14, b: 3, c: 6 }, { day: 'qui', a: 6, b: 9, c: 10 }];" "const SERIES = [{ key: 'a' as const, name: 'Revisão' }, { key: 'b' as const, name: 'Retrabalho' }, { key: 'c' as const, name: 'Novo' }];" "const COLUMNS = [{ key: 'day', header: 'Dia', value: (d: Row) => d.day }, { key: 'a', header: 'Revisão', value: (d: Row) => d.a }, { key: 'b', header: 'Retrabalho', value: (d: Row) => d.b }, { key: 'c', header: 'Novo', value: (d: Row) => d.c }];" "function Frame(props: { print: string; hidden?: ('a' | 'b' | 'c')[] }) { return (<ChartFrame data-print={props.print} title=\"Tarefas por dia\" description=\"Semana de 30/11 a 03/12\" series={SERIES} data={DATA} columns={COLUMNS} hiddenKeys={props.hidden}>{({ hiddenKeys }) => <BarChart aria-label=\"Tarefas por dia\" data={DATA} series={SERIES} x={(d) => d.day} value={(d, k) => d[k]} layout=\"grouped\" hiddenKeys={hiddenKeys} />}</ChartFrame>); }" "function Panel({ theme }: { theme: string }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 16 }}><strong>{theme} · 360 px</strong><Frame print=\"grafico\" /><Frame print=\"tabela\" /><Frame print=\"vazio\" hidden={['a', 'b', 'c']} /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex', alignItems: 'flex-start' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" "setTimeout(() => { document.querySelectorAll('[data-print=\"tabela\"] button').forEach((b) => { if (b.textContent === 'Ver tabela') (b as HTMLButtonElement).click(); }); }, 500);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,1150 --screenshot="$VOSTOK_EVIDENCE/chart-frame-360.png" "file://$R/$D/out/index.html" )`
  - Título: Quadro com gráfico, tabela e vazio a 360 px
  - Mostra: nos temas claro e escuro, a 360 px, o quadro com o título, a legenda de três séries e o botão, primeiro com o gráfico de barras, depois com a tabela dos mesmos dados e por fim com o aviso de vazio e a legenda toda desligada.
  - Cobre: RF-18, RN-03, CT-17, CB-01, RNF-08
  - Onde olhar: em cada coluna (claro à esquerda, escuro à direita), de cima para baixo: o gráfico com o botão "Ver tabela", a tabela com o botão "Ver gráfico" e o quadro vazio com "Sem dados para mostrar".
  - Trecho: o título `Tarefas por dia` e a descrição `Semana de 30/11 a 03/12` em cada quadro; `Revisão`, `Retrabalho` e `Novo` na legenda; a tabela com as colunas `Dia`, `Revisão`, `Retrabalho` e `Novo` e as linhas `seg` a `qui`; o aviso `Sem dados para mostrar`.
  - Falha: o quadro do meio ainda com o gráfico (o botão não trocou a vista), a legenda ou o botão saindo da borda de 360 px, a tabela sem rolagem e cortada, texto em cor de série ou as mesmas cores nos dois temas.
  - Depende: `src/`
- `chart-frame-figma.png` (manual): print do componente `ChartFrame` na seção `Gráficos` da página "Fundamentos e componentes" do arquivo "Vega", tirado com `get_screenshot` (node-id do componente) e anexado pelo agente ou pelo usuário.
  - Título: ChartFrame no Figma como no código
  - Mostra: o quadro com título, descrição, a legenda, o botão "Ver tabela" e o gráfico de barras agrupadas, montados com os componentes do arquivo.
  - Cobre: RF-25
  - Onde olhar: na seção `Gráficos`, o componente `ChartFrame` à direita dos gráficos das tarefas anteriores.
  - Trecho: o componente `ChartFrame` com o texto `Tarefas por dia` e o botão `Ver tabela`.
  - Falha: um quadro sem a legenda ou sem o gráfico, ou com cores diferentes das do print do código no tema claro.
