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
const NOME = "LineChart";
const PASTA = "line-chart";
const LEITURA = "vostok/work/tasks/SPEC-007/figma/line-chart.json";
const TIPOS = "src/line-chart/line-chart.types.ts";
const EIXOS = ["variant"];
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
# evidência: testes-line-chart.txt
pnpm vitest run src/line-chart --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/line-chart/' || true)"
pnpm exec eslint src/line-chart --max-warnings 0
pnpm exec prettier --check src/line-chart docs/figma-retrato.json
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/line-chart --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
( for f in $(ls src/line-chart/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
# evidência: figma-line-chart.txt
verificar_figma
```

Resultado esperado: todos com código 0; os testes do `LineChart` passam, sem cor literal, com `OK: arquivos de produção com até 200 linhas`, e a checagem do Figma imprime `variantes=3`, `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

### Evidências

- `testes-line-chart.txt` (automática, da verificação)
  - Título: Linha, área e área empilhada com linha-guia
  - Mostra: o gráfico de linha desenha as três variantes, mostra a linha-guia e a dica do ponto mais próximo do mouse, soma "Outros", quebra a linha na hora sem dado e navega pelos pontos com as setas.
  - Cobre: RF-08, RF-10, CT-08, CT-10, CB-09
  - Onde olhar: as linhas `✓` de `line-chart.test.tsx` e `line-chart.utils.test.ts` e o resumo no fim do log.
  - Trecho: `draws one line per series`, `fills the area under each line`, `stacks the areas`, `shows the guide line and the tooltip of the nearest x on mouse move`, `groups the ninth series on into Outros summed per x`, `breaks the line at a missing hour on a regular axis`, `moves between points with the keyboard and opens the tooltip on focus`, `has no axe violations` e `never paints text with a series color`.
  - Falha: se aparecer `FAIL`, algum caso quebrou; se aparecer `No test files found`, os testes não foram criados.
  - Requer: `src/line-chart/line-chart.test.tsx`, `src/line-chart/line-chart.utils.test.ts`
- `figma-line-chart.txt` (automática, da verificação)
  - Título: LineChart no Figma com as três variantes
  - Mostra: o conjunto LineChart está no arquivo "Vega" com uma variante por tipo de desenho, a descrição com o pacote e a pasta, tudo ligado a variáveis, e está no mapa e no retrato.
  - Cobre: RF-25
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `variantes=3`, `faltando=0`, `variantes_diferentes=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, o conjunto não foi lido de volta; se aparecer `variantes_diferentes=1`, o Figma não tem as três variantes do código; se aparecer `retrato_faltando=1`, o retrato não foi atualizado.
  - Como: compara a leitura de volta do Figma com a união de `variant` do código, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `line-chart-360.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { LineChart } from '$R/src/line-chart/line-chart';" "const S = [{ key: 'a', name: 'Leitura' }, { key: 'b', name: 'Escrita' }, { key: 'c', name: 'Revisão' }];" "const H = [8, 9, 11, 12, 13].map((h, i) => ({ t: new Date(2026, 11, 5, h), a: [3, 5, 4, 2, 6][i], b: [1, 2, 3, 3, 2][i], c: [2, 1, 1, 4, 3][i] }));" "const W = [1, 2, 3, 4, 5, 6].map((d, i) => ({ t: new Date(2026, 11, d), a: [4, 3, 5, 2, 4, 6][i], b: [1, 2, 1, 4, 3, 2][i], c: [2, 2, 3, 3, 1, 2][i] }));" "const v = (d, k) => d[k];" "function Panel({ theme }) { return (<section data-theme={theme} style={{ width: 360, boxSizing: 'border-box', padding: 16, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 12 }}><strong>{theme + ' · 360 px'}</strong><span>Linha, por hora (10:00 sem dado)</span><LineChart aria-label=\"Sessões por hora\" data={H} series={S} x={(d) => d.t} timeBucket=\"hour\" value={v} /><span>Área, por dia</span><LineChart aria-label=\"Horas por dia\" data={W} series={S.slice(0, 2)} x={(d) => d.t} timeBucket=\"day\" value={v} variant=\"area\" /><span>Área empilhada, por dia</span><LineChart aria-label=\"Horas por dia, empilhado\" data={W} series={S} x={(d) => d.t} timeBucket=\"day\" value={v} variant=\"stacked-area\" /></section>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Panel theme=\"light\" /><Panel theme=\"dark\" /></div>);" "setTimeout(() => { const move = (svg, dx) => { if (!svg) return; const r = svg.getBoundingClientRect(); svg.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: r.left + dx, clientY: r.top + 100 })); }; move(document.querySelectorAll('[data-theme=light] svg[role=group]')[0], 170); move(document.querySelectorAll('[data-theme=dark] svg[role=group]')[2], 250); }, 800);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,940 --screenshot="$VOSTOK_EVIDENCE/line-chart-360.png" "file://$R/$D/out/index.html" )`
  - Título: Linha e áreas nos dois temas a 360 px
  - Mostra: nos temas claro e escuro, a 360 px, a linha por hora interrompida em 10:00, a área por dia e a área empilhada, com a linha-guia e a dica abertas num ponto.
  - Cobre: RF-10, RF-17, CB-09
  - Onde olhar: no claro, a linha-guia e a dica no gráfico de linha; no escuro, a linha-guia e a dica na área empilhada; no gráfico por hora, o vão entre `09:00` e `11:00`.
  - Trecho: as linhas violeta, laranja e azul-petróleo nos dois temas, o vão em `10:00` sem a linha ligando as horas vizinhas, as áreas translúcidas e as dicas com `Leitura`, `Escrita` e `Revisão`.
  - Falha: se aparecer uma linha reta ligando `09:00` a `11:00`, a quebra no vazio falhou; um gráfico vazio ou cortado, cores iguais nos dois temas ou texto dos eixos na cor das séries também indicam falha.
  - Requer: `src/line-chart/line-chart.tsx`
  - Depende: `src/`
- `line-chart-figma.png` (manual): print do conjunto `LineChart` na seção `Gráficos` do arquivo "Vega", tirado com `get_screenshot` (node-id do conjunto) e anexado pelo agente.
  - Título: LineChart no Figma igual ao código
  - Mostra: as três variantes do gráfico de linha no Figma, linha, área e área empilhada, com as cores da paleta e os eixos.
  - Cobre: RF-25
  - Onde olhar: as três variantes lado a lado, comparadas com o print `line-chart-360.png`.
  - Trecho: as variantes `variant=line`, `variant=area` e `variant=stacked-area`.
  - Falha: um conjunto com menos de três variantes, linhas em cinza sem as cores da paleta ou áreas opacas que escondem as linhas.
