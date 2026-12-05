### Baseline

- `grep '^## ' docs/figma.md`
- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'`
- `pnpm exec prettier --check docs/figma-retrato.json`

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const NOME = "BarChart";
const PASTA = "bar-chart";
const LEITURA = "vostok/work/tasks/SPEC-007/figma/bar-chart.json";
const TIPOS = "src/bar-chart/bar-chart.types.ts";
const EIXOS = ["orientation", "layout"];
const ler = (f) => fs.readFileSync(f, "utf8");
const tipos = fs.existsSync(TIPOS) ? ler(TIPOS) : "";
const uniao = (p) => { const m = new RegExp("\\b" + p + "\\?:\\s*([^;]+);").exec(tipos); return m ? [...m[1].matchAll(/\x27([^\x27]+)\x27/g)].map((x) => x[1]) : []; };
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const n = { faltando: 0, variantes_diferentes: 0, descricao_errada: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0 };
const c = fs.existsSync(LEITURA) ? JSON.parse(ler(LEITURA)) : null;
if (!c || c.name !== NOME || c.type !== "COMPONENT_SET") { n.faltando++; console.log("faltando " + NOME); }
else {
  const codigo = Object.fromEntries(EIXOS.map((e) => [e, uniao(e)]));
  const combos = EIXOS.reduce((acc, e) => acc.flatMap((p) => codigo[e].map((v) => ({ ...p, [e]: v }))), [{}]);
  const chave = (o) => EIXOS.map((e) => e + "=" + o[e]).join(", ");
  const esperadas = combos.map(chave);
  const reais = c.variants.map((v) => chave(Object.fromEntries(v.split(",").map((p) => p.trim().split("=")))));
  const eixosOk = igual(Object.keys(c.variantAxes ?? {}), EIXOS) && EIXOS.every((e) => codigo[e].length > 0 && igual(c.variantAxes[e], codigo[e]));
  if (!eixosOk || !igual(esperadas, reais)) { n.variantes_diferentes++; console.log("variantes_diferentes " + NOME + ": no código " + esperadas.join(" | ") + "; no Figma " + reais.join(" | ")); }
  console.log("variantes=" + reais.length);
  if ((c.description ?? "").trim() !== "@ishtar-sink/vega · " + NOME + "\nsrc/" + PASTA + "/") { n.descricao_errada++; console.log("descricao_errada " + NOME); }
  n.sem_variavel += c.unbound ?? 1;
  const linha = ler("docs/figma.md").split("\n").find((l) => l.startsWith("| " + NOME + " |"));
  const cel = linha ? linha.split("|").slice(1, -1).map((x) => x.trim()) : [];
  if (cel[1] !== "5" || cel[2] !== c.id || cel[3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando " + NOME); }
  const lista = JSON.parse(ler("docs/figma-retrato.json")).componentes;
  const i = lista.findIndex((x) => x.nome === NOME);
  const r = lista[i];
  const vizinhosOk = i >= 0 && (i === 0 || lista[i - 1].nome.localeCompare(NOME) < 0) && (i === lista.length - 1 || lista[i + 1].nome.localeCompare(NOME) > 0);
  if (!r || r.no !== c.id || r.variantes !== reais.length || r.assinatura !== c.assinatura || !vizinhosOk) { n.retrato_faltando++; console.log("retrato_faltando " + NOME + (r && !vizinhosOk ? " (fora de ordem entre os vizinhos)" : "")); }
}
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: testes-bar-chart.txt
pnpm vitest run src/bar-chart --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/bar-chart/' || true)"
pnpm exec eslint src/bar-chart --max-warnings 0
pnpm exec prettier --check src/bar-chart docs/figma-retrato.json
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/bar-chart --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/bar-chart/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
# evidência: figma-bar-chart.txt
verificar_figma
```

Resultado esperado: todos com código 0; os testes do `BarChart` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`, e a checagem do Figma imprime `variantes=6`, `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

### Evidências

- `testes-bar-chart.txt` (automática, da verificação)
  - Título: Barras nos seis modos, com dica e teclado
  - Mostra: o gráfico de barras desenha barras verticais e horizontais, simples, empilhadas e agrupadas, com eixo de dia e de hora, negativos abaixo do zero, "Outros" somado, dica com mouse e foco e navegação por setas.
  - Cobre: RF-08, RF-09, CT-06, CT-08, CT-09, CT-16, CT-18, CB-02, CB-09
  - Onde olhar: as linhas `✓` de `bar-chart.test.tsx` e `bar-chart.utils.test.ts` e o resumo no fim do log.
  - Trecho: `paints series 1 with the chart-1 variable`, `groups the ninth series on into Outros summed per category`, `draws stacked bars horizontal`, `draws grouped bars vertical`, `leaves a missing hour empty on a regular axis`, `stacks negative values below zero`, `shows the tooltip on hover with formatted values`, `moves between marks with the keyboard and opens the tooltip on focus`, `warns outside a ChartFrame with two or more series`, `has no axe violations` e `never paints text with a series color`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, os testes não foram criados.
  - Requer: `src/bar-chart/bar-chart.test.tsx`, `src/bar-chart/bar-chart.utils.test.ts`
- `figma-bar-chart.txt` (automática, da verificação)
  - Título: BarChart no Figma com as seis variantes
  - Mostra: o conjunto BarChart está no arquivo "Vega" com uma variante por orientação e modo, a descrição com o pacote e a pasta, tudo ligado a variáveis, e está no mapa e no retrato.
  - Cobre: RF-25
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `variantes=6`, `faltando=0`, `variantes_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o conjunto não foi lido de volta; se aparecer `variantes_diferentes=1`, o Figma não tem as seis combinações do código; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com as uniões de `orientation` e `layout` do código, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `bar-chart-360.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { BarChart } from '$R/src/bar-chart/bar-chart';" "const S = [{ key: 'a', name: 'Leitura' }, { key: 'b', name: 'Escrita' }, { key: 'c', name: 'Revisão' }];" "const D = [{ k: 'Seg', a: 4, b: 2, c: 1 }, { k: 'Ter', a: 3, b: 3, c: 2 }, { k: 'Qua', a: 5, b: 1, c: 2 }, { k: 'Qui', a: 2, b: -1, c: 3 }];" "const H = [8, 9, 11, 12, 13].map((h, i) => ({ t: new Date(2026, 11, 5, h), a: [3, 5, 4, 2, 6][i] }));" "const v = (d, k) => d[k];" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><span>Empilhado, vertical</span><BarChart aria-label=\"Horas por dia\" data={D} series={S} x={(d) => d.k} value={v} layout=\"stacked\" /><span>Agrupado, horizontal</span><BarChart aria-label=\"Horas por dia, por tipo\" data={D} series={S} x={(d) => d.k} value={v} orientation=\"horizontal\" layout=\"grouped\" /><span>Simples, por hora (10:00 sem dado)</span><BarChart aria-label=\"Sessões por hora\" data={H} series={[S[0]]} x={(d) => d.t} timeBucket=\"hour\" value={v} /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" "setTimeout(() => { const over = (sel) => document.querySelector(sel)?.dispatchEvent(new MouseEvent('mouseover', { bubbles: true })); over('[data-theme=light] svg [data-row=\"1\"][data-column=\"2\"]'); over('[data-theme=dark] svg [data-row=\"0\"][data-column=\"1\"]'); }, 800);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,940 --screenshot="$VOSTOK_EVIDENCE/bar-chart-360.png" "file://$R/$D/out/index.html" )`
  - Título: Barras nos dois temas a 360 px
  - Mostra: nos temas claro e escuro, a 360 px, as barras empilhadas com a parte negativa abaixo do zero, as agrupadas na horizontal e as simples por hora com 10:00 vazio, cada uma com a dica aberta sobre uma barra.
  - Cobre: RF-09, RF-17, CB-02, CB-09
  - Onde olhar: no claro, a dica sobre Escrita em Qua no gráfico empilhado; no escuro, a dica sobre Leitura em Ter; no gráfico por hora, a faixa de 10:00 sem barra.
  - Trecho: as cores violeta, laranja e azul-petróleo das três séries nos dois temas, a barra de Escrita em Qui abaixo da linha do zero, os rótulos `08:00` a `13:00` com `10:00` sem barra e as dicas com `Leitura`, `Escrita` e `Revisão`.
  - Falha: se aparecer um gráfico vazio ou cortado na largura do painel, a medição de largura quebrou; cores iguais nos dois temas ou texto dos eixos na cor das séries também indicam falha.
  - Requer: `src/bar-chart/bar-chart.tsx`
  - Depende: `src/`
- `bar-chart-figma.png` (manual): print do conjunto `BarChart` na seção `Gráficos` do arquivo "Vega", tirado com `get_screenshot` (node-id do conjunto) e anexado pelo agente.
  - Título: BarChart no Figma igual ao código
  - Mostra: as seis variantes do gráfico de barras no Figma, verticais e horizontais, simples, empilhadas e agrupadas, com as cores da paleta e os eixos.
  - Cobre: RF-25
  - Onde olhar: a grade de duas orientações por três modos, comparada com o print `bar-chart-360.png`.
  - Trecho: as variantes `orientation=vertical, layout=stacked` e `orientation=horizontal, layout=grouped`.
  - Falha: um conjunto com menos de seis variantes, barras em cinza sem as cores da paleta ou rótulos dos eixos coloridos.
