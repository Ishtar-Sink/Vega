### Baseline

- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): Sparkline e StatCard acrescentam 2 linhas na tabela "Componentes".
- `node -e 'console.log(require("./docs/figma-retrato.json").componentes.length)'` (muda): o retrato ganha as entradas Sparkline e StatCard.
- `node -e 'const r = require("./docs/figma-retrato.json"); console.log(r.componentes.map((c) => [c.nome, c.no, c.variantes, c.assinatura].join(" ")).join("\n"))' | sort`
- `pnpm exec prettier --check docs/figma-retrato.json`
- `pnpm vitest run src/icons 2>&1 | grep -E '^\s*(Test Files|Tests)\s'`

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const ESPERADO = { Sparkline: "sparkline", StatCard: "stat-card" };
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
# evidência: testes-cartao-tendencia.txt
pnpm vitest run src/sparkline src/stat-card --reporter=verbose
test -z "$(pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/(sparkline|stat-card)/' || true)"
pnpm exec eslint src/sparkline src/stat-card --max-warnings 0
pnpm exec prettier --check src/sparkline src/stat-card docs/figma-retrato.json
test -z "$(grep -rnE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(' src/sparkline src/stat-card --include='*.ts' --include='*.tsx' --include='*.css' | grep -v '\.test\.' || true)"
test -z "$(grep -nE '[0-9.]+(px|ms)\b|font-weight: *[0-9]|line-height: *[0-9]|z-index: *[0-9]|stroke-width: *[0-9]' src/sparkline/*.module.css src/stat-card/*.module.css | grep -v '@media' || true)"
( for f in $(ls src/sparkline/* src/stat-card/* | grep -v '\.test\.' || true); do test "$(wc -l < "$f")" -le 200 || { echo "$f passa de 200 linhas"; exit 1; }; done; echo 'OK: arquivos de produção com até 200 linhas' )
# evidência: figma-cartao-tendencia.txt
verificar_figma
```

Resultado esperado: todos com código 0; a checagem do Figma imprime `componentes=2`, `codigo_divergente=0`, `faltando=0`, `variantes_diferentes=0`, `descricao_errada=0`, `fora_da_secao=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.

### Evidências

- `testes-cartao-tendencia.txt` (automática, da verificação)
  - Título: Cartão mostra alta, queda e estável com ícone e texto
  - Mostra: o cartão mostra o rótulo, o valor formatado e a variação com ícone e palavra de direção nos três casos, e a linha de tendência aparece com o nome que resume a tendência e o último valor.
  - Cobre: RF-14, RF-15, RF-19, RF-21, CT-14, RN-04, RNF-05, RNF-06, RNF-08
  - Onde olhar: as linhas `✓` de `StatCard`, `Sparkline` e das funções de pontos e direção, e o resumo no fim do log.
  - Trecho: `shows an increase with an icon and the direction text`, `shows a decrease with an icon and the direction text`, `shows no change with an icon and the direction text`, `shows the sparkline of the trend`, `names the trend and the last value`, `marks the last point` e `Test Files  3 passed`.
  - Falha: se aparecer `FAIL` ou `Tests  1 failed`, um comportamento quebrou; se aparecer `No test files found`, o filtro não achou os testes.
  - Requer: `src/sparkline/sparkline.test.tsx`, `src/sparkline/sparkline.utils.test.ts`, `src/stat-card/stat-card.test.tsx`
- `figma-cartao-tendencia.txt` (automática, da verificação)
  - Título: Cartão e tendência no Figma, no mapa e no retrato
  - Mostra: Sparkline e StatCard estão na seção Gráficos do arquivo "Vega", com a descrição certa, tudo ligado a variáveis e estilos, uma linha no mapa e uma entrada no retrato.
  - Cobre: RF-25
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `componentes=2`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=2`, a leitura de volta do Figma não foi gravada; se aparecer `sem_variavel=1`, um valor ficou solto no Figma; se aparecer `retrato_faltando=1`, falta a entrada no retrato ou ela está fora de ordem.
  - Como: compara a leitura de volta do Figma com os tipos em `src/`, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `cartao-tendencia-360.png` (print): `( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-print-XXXX); trap 'rm -rf "$R/$D"' EXIT; printf '%s\n' "import react from '@vitejs/plugin-react';" "export default { root: '$R/$D', base: './', logLevel: 'error', plugins: [react()], build: { outDir: 'out', emptyOutDir: true } };" > "$D/vite.config.mjs"; printf '%s\n' '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>' > "$D/index.html"; printf '%s\n' "import '$R/src/theme/fonts.css';" "import '$R/src/theme/tokens.css';" "import { createRoot } from 'react-dom/client';" "import { StatCard } from '$R/src/stat-card/stat-card';" "import { Sparkline } from '$R/src/sparkline/sparkline';" "const percent = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'percent' }).format(v);" "const money = (v: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);" "function Panel({ theme, width, children }: { theme: string; width?: number; children: React.ReactNode }) { return (<section data-theme={theme} style={{ flex: width ? 'none' : 1, width, boxSizing: 'border-box', padding: 24, background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', gap: 16, minHeight: 860 }}><strong>{theme}{width ? ' · ' + String(width) + ' px' : ''}</strong>{children}</section>); }" "function Scene({ theme }: { theme: string }) { return (<Panel theme={theme} width={360}><StatCard label=\"Sessões\" value={1234} delta={12} trend={[4, 6, 5, 8, 7, 10, 12]} /><StatCard label=\"Retrabalho\" value={0.18} delta={-0.04} formatValue={percent} trend={[0.3, 0.26, 0.27, 0.22, 0.18]} /><StatCard label=\"Agentes ativos\" value={8} delta={0} /><StatCard label=\"Custo do mês\" value={1530.5} formatValue={money} /><Sparkline label=\"Tokens por hora\" data={[3, 9, 4, 12, 6, 15]} colorSlot={3} style={{ height: 32 }} /></Panel>); }" "createRoot(document.getElementById('root')!).render(<div style={{ display: 'flex' }}><Scene theme=\"light\" /><Scene theme=\"dark\" /></div>);" > "$D/main.tsx"; pnpm exec vite build --config "$D/vite.config.mjs"; CHROME=$(ls -d "$HOME"/.cache/ms-playwright/chromium-*/chrome-linux64/chrome | sort -V | tail -1); "$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars --allow-file-access-from-files --virtual-time-budget=3000 --window-size=720,860 --screenshot="$VOSTOK_EVIDENCE/cartao-tendencia-360.png" "file://$R/$D/out/index.html" )`
  - Título: Cartões de número legíveis a 360 px nos dois temas
  - Mostra: quatro cartões de número, com alta, queda, estável e sem variação, e uma linha de tendência solta, nos temas claro e escuro, numa tela de celular.
  - Cobre: RF-14, RF-15, CT-14, RN-04
  - Onde olhar: em cada painel, de cima para baixo: os quatro cartões e, no fim, a linha de tendência ciano.
  - Trecho: `Sessões` com `1.234`, seta para cima e `Alta 12`, e a linha violeta subindo com o último ponto marcado; `Retrabalho` com `18%`, seta para baixo e `Queda 4%`; `Agentes ativos` com traço e `Estável`; `Custo do mês` sem linha de variação.
  - Falha: a variação pintada de verde ou vermelho, a variação só com a seta e sem a palavra, o valor saindo do cartão, o último ponto achatado como elipse ou cores iguais nos dois temas.
  - Depende: `src/`
  - Requer: `src/stat-card/stat-card.tsx`, `src/sparkline/sparkline.tsx`
- `cartao-tendencia-figma.png` (manual): print do `Sparkline` e do `StatCard` na seção `Gráficos` da página "Fundamentos e componentes" do arquivo "Vega", tirado com `get_screenshot` (node-id dos dois componentes) e anexado pelo agente ou pelo usuário.
  - Título: Cartão e tendência no Figma como no código
  - Mostra: o cartão com rótulo, valor, ícone de alta com o texto de direção e a linha de tendência com o último ponto marcado, nas cores das variáveis.
  - Cobre: RF-25
  - Onde olhar: na seção `Gráficos`, à direita da legenda, os componentes `Sparkline` e `StatCard`.
  - Trecho: os componentes `Sparkline` e `StatCard`.
  - Falha: o cartão sem a linha de tendência, o ícone de alta ausente ou colorido de verde, ou cores diferentes das do print do código.
