### Baseline

- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): ChartTooltip e ChartLegend acrescentam 2 linhas na tabela "Componentes".
- `node -e 'console.log(require("./docs/figma-retrato.json").componentes.length)'` (muda): o retrato ganha as entradas ChartLegend e ChartTooltip.
- `node -e 'const r = require("./docs/figma-retrato.json"); console.log(r.componentes.map((c) => [c.nome, c.no, c.variantes, c.assinatura].join(" ")).join("\n"))' | sort`
- `pnpm exec prettier --check docs/figma-retrato.json`

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const ESPERADO = { ChartTooltip: "chart-tooltip", ChartLegend: "chart-legend" };
const ler = (f) => fs.readFileSync(f, "utf8");
const retrato = JSON.parse(ler("docs/figma-retrato.json")).componentes;
const mapa = new Map(ler("docs/figma.md").split("\n").filter((l) => l.startsWith("| ")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim())).map((c) => [c[0], c]));
const n = { codigo_divergente: 0, faltando: 0, variantes_diferentes: 0, descricao_errada: 0, fora_da_secao: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0 };
for (const [nome, pasta] of Object.entries(ESPERADO)) {
  const tipos = "src/" + pasta + "/" + pasta + ".types.ts";
  if (!fs.existsSync(tipos) || /^\s+(variant|orientation|layout|tone|size)\??:/m.test(ler(tipos))) { n.codigo_divergente++; console.log("codigo_divergente " + nome); }
  const arq = "vostok/work/tasks/SPEC-007/figma/" + pasta + ".json";
  const c = fs.existsSync(arq) ? JSON.parse(ler(arq)) : null;
  if (!c || c.name !== nome || !c.id) { n.faltando++; console.log("faltando " + nome); continue; }
  if (c.type !== "COMPONENT" || (c.variants ?? []).length !== 0) { n.variantes_diferentes++; console.log("variantes_diferentes " + nome); }
  if ((c.description ?? "").trim() !== "@ishtar-sink/vega · " + nome + "\nsrc/" + pasta + "/") { n.descricao_errada++; console.log("descricao_errada " + nome); }
  if (c.secao !== "Gráficos") { n.fora_da_secao++; console.log("fora_da_secao " + nome); }
  n.sem_variavel += typeof c.unbound === "number" ? c.unbound : 1;
  const linha = mapa.get(nome);
  if (!linha || linha[1] !== "5" || linha[2] !== c.id || linha[3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando " + nome); }
  const i = retrato.findIndex((x) => x.nome === nome);
  const e = retrato[i];
  const ordem = i > 0 && retrato[i - 1].nome.localeCompare(nome) < 0 && (i === retrato.length - 1 || retrato[i + 1].nome.localeCompare(nome) > 0);
  if (!e || e.no !== c.id || e.variantes !== 1 || e.assinatura !== c.assinatura || !/^[0-9a-f]{8}$/.test(e.assinatura) || !ordem) { n.retrato_faltando++; console.log("retrato_faltando " + nome); }
}
console.log("componentes=" + Object.keys(ESPERADO).length);
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: testes-legenda-dica.txt
pnpm vitest run src/chart-legend src/chart-tooltip --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/chart-(legend|tooltip)/' || true)"
pnpm exec eslint src/chart-legend src/chart-tooltip --max-warnings 0
pnpm exec prettier --check src/chart-legend src/chart-tooltip docs/figma-retrato.json
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/chart-legend src/chart-tooltip --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
test -z "$(grep -nE '[0-9.]+(px|ms)\b|font-weight: *[0-9]|line-height: *[0-9]|z-index: *[0-9]' src/chart-legend/*.module.css src/chart-tooltip/*.module.css | grep -v '@media' || true)"
( for f in $(ls src/chart-legend/* src/chart-tooltip/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
# evidência: figma-legenda-dica.txt
verificar_figma
```

Resultado esperado: todos com código 0; a checagem do Figma imprime `componentes=2`, `codigo_divergente=0`, `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `fora_da_secao=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

### Evidências

- `testes-legenda-dica.txt` (automática, da verificação)
  - Título: Legenda liga e desliga séries e a dica mostra os valores
  - Mostra: cada item da legenda liga e desliga a série com clique, Enter ou espaço, anuncia o estado e mantém a cor das outras; a dica mostra a categoria, as séries e os valores formatados.
  - Cobre: RF-16, RF-17, RF-21, CT-15, CT-16, RNF-05, RNF-06, RNF-08
  - Onde olhar: as linhas `✓` de `ChartLegend` e `ChartTooltip` e o resumo no fim do log.
  - Trecho: `toggles a series on click and announces it with aria-pressed`, `toggles a series with the keyboard`, `keeps the other colors when a series is hidden`, `shows the category, the series and the values`, `shows values formatted by formatValue` e `Test Files  2 passed`.
  - Falha: se aparecer `FAIL` ou `Tests  1 failed`, um comportamento quebrou; se aparecer `No test files found`, o filtro não achou os testes.
  - Requer: `src/chart-legend/chart-legend.test.tsx`, `src/chart-tooltip/chart-tooltip.test.tsx`
- `figma-legenda-dica.txt` (automática, da verificação)
  - Título: Legenda e dica no Figma, no mapa e no retrato
  - Mostra: ChartTooltip e ChartLegend estão na seção Gráficos do arquivo "Vega", com a descrição certa, tudo ligado a variáveis e estilos, uma linha no mapa e uma entrada no retrato.
  - Cobre: RF-25
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `componentes=2`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=2`, a leitura de volta do Figma não foi gravada; se aparecer `sem_variavel=1`, um valor ficou solto no Figma; se aparecer `retrato_faltando=1`, falta a entrada no retrato ou ela está fora de ordem.
  - Como: compara a leitura de volta do Figma com os tipos em `src/`, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `legenda-dica-360.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { ChartLegend } from '$R/src/chart-legend/chart-legend';" "import { ChartTooltip } from '$R/src/chart-tooltip/chart-tooltip';" "const series = [{ key: 'leitura', name: 'Leitura' }, { key: 'escrita', name: 'Escrita' }, { key: 'revisao', name: 'Revisão' }];" "const many = Array.from({ length: 10 }, (_, i) => ({ key: 'a' + String(i + 1), name: 'Agente ' + String(i + 1) }));" "const items = [{ key: 'leitura', name: 'Leitura', color: 'var(--chart-1)', value: '1.234' }, { key: 'escrita', name: 'Escrita', color: 'var(--chart-2)', value: '860' }, { key: 'revisao', name: 'Revisão', color: 'var(--chart-3)', value: '312,5' }];" "function Panel({ theme, width, children }: { theme: string; width?: number; children: React.ReactNode }) { return (<section data-theme={theme} style={{ flex: width ? 'none' : 1, width, boxSizing: 'border-box', padding: 24, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 16, minHeight: 560 }}><strong>{theme}{width ? ' · ' + String(width) + ' px' : ''}</strong>{children}</section>); }" "function Scene({ theme }: { theme: string }) { return (<Panel theme={theme} width={360}><ChartLegend series={series} hiddenKeys={['revisao']} onToggle={() => undefined} /><ChartLegend series={many} hiddenKeys={[]} onToggle={() => undefined} /><div style={{ position: 'relative', height: 180, background: 'var(--surface)', border: '1px solid var(--border)' }}><ChartTooltip title=\"Ter\" items={items} x={156} y={160} /></div></Panel>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Scene theme=\"light\" /><Scene theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,560 --screenshot="$VOSTOK_EVIDENCE/legenda-dica-360.png" "file://$R/$D/out/index.html" )`
  - Título: Legenda e dica legíveis a 360 px nos dois temas
  - Mostra: a legenda de três séries com a terceira desligada, a legenda de dez séries com "Outros" e a dica da terça com três séries, nos temas claro e escuro, numa tela de celular.
  - Cobre: RF-16, RF-17, RF-08, RNF-08
  - Onde olhar: em cada painel, de cima para baixo: a legenda curta, a legenda longa quebrando em linhas e a caixa da dica acima do ponto marcado.
  - Trecho: `Leitura`, `Escrita` e `Revisão` com bolinhas violeta, laranja e ciano, a de `Revisão` vazada e o nome mais apagado; `Agente 1` a `Agente 8` e `Outros` com bolinha cinza; a dica `Ter` com `1.234`, `860` e `312,5`.
  - Falha: itens da legenda saindo do painel, o nome da 3ª série riscado ou da cor da série, a bolinha dela cheia, a dica cortada pela borda ou com o texto colorido pela série.
  - Depende: `src/`
  - Requer: `src/chart-legend/chart-legend.tsx`, `src/chart-tooltip/chart-tooltip.tsx`
- `legenda-dica-figma.png` (manual): print da seção `Gráficos` da página "Fundamentos e componentes" do arquivo "Vega", tirado com `get_screenshot` (node-id da seção ou dos dois componentes) e anexado pelo agente ou pelo usuário.
  - Título: Legenda e dica no Figma como no código
  - Mostra: a dica com a categoria e três séries e a legenda com a terceira série desligada, nas cores das variáveis de gráfico.
  - Cobre: RF-25
  - Onde olhar: na seção `Gráficos`, os componentes `ChartTooltip` e `ChartLegend` lado a lado.
  - Trecho: os componentes `ChartTooltip` e `ChartLegend`.
  - Falha: a bolinha da 3ª série cheia, a dica sem sombra ou sem borda, ou cores diferentes das do print do código.
