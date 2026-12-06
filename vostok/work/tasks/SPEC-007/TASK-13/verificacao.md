### Baseline

- `pnpm vitest run src/index.test.ts --reporter=verbose 2>&1 | grep -E '^\s+(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec eslint src/index.ts src/index.test.ts --max-warnings 0`
- `pnpm exec prettier --check src/index.ts src/index.test.ts package.json`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/index' | sort`
- `node -p "JSON.stringify(require('./package.json').dependencies)"`
- `pnpm test 2>&1 | grep -E '^\s*(Test Files|Tests)\s'` (muda): a suíte ganha os testes novos do índice.
- `node -p "require('./package.json').version"` (muda): a versão passa de `0.3.0` para `0.4.0`.
- `grep -E '^## ' CHANGELOG.md README.md` (muda): o CHANGELOG ganha `## [0.4.0]` e o README ganha `## Gráficos`.
- `wc -l < src/index.ts` (muda): o índice ganha as linhas dos gráficos e perde as do bloco do tema, sem passar de 200.

### Verificação

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const ler = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "");
const PASTA = { BarChart: "bar-chart", LineChart: "line-chart", DonutChart: "donut-chart", ScatterChart: "scatter-chart", Heatmap: "heatmap", StatCard: "stat-card", Sparkline: "sparkline", ChartLegend: "chart-legend", ChartTooltip: "chart-tooltip", ChartFrame: "chart-frame" };
const EIXOS = { BarChart: { orientation: ["vertical", "horizontal"], layout: ["single", "stacked", "grouped"] }, LineChart: { variant: ["line", "area", "stacked-area"] } };
const UNIAO = { BarChart: ["src/bar-chart/bar-chart.types.ts", ["\x27vertical\x27 | \x27horizontal\x27", "\x27single\x27 | \x27stacked\x27 | \x27grouped\x27"]], LineChart: ["src/line-chart/line-chart.types.ts", ["\x27line\x27 | \x27area\x27 | \x27stacked-area\x27"]] };
const indice = ler("src/index.ts");
const conf = JSON.parse(ler("vostok/work/tasks/SPEC-007/figma/conferencia.json") || JSON.stringify({ componentes: [] }));
const retrato = JSON.parse(ler("docs/figma-retrato.json"));
const doc = ler("docs/figma.md");
const secao = (doc.split(/^## Componentes\s*$/m)[1] || "").split(/^## /m)[0];
const mapa = new Map(secao.split("\n").filter((l) => l.startsWith("| ")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim().replaceAll("`", ""))).map((c) => [c[0], c]));
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const n = { nao_exportado: 0, codigo_divergente: 0, faltando: 0, repetido: 0, tipo_errado: 0, variantes_faltando: 0, variantes_extras: 0, descricao_errada: 0, fora_da_secao: 0, sem_variavel: 0, mapa_faltando: 0, retrato_faltando: 0 };
let total = 0;
for (const [nome, pasta] of Object.entries(PASTA)) {
  if (!new RegExp("export \\{ " + nome + " \\} from \x27\\./" + pasta + "/").test(indice)) { n.nao_exportado++; console.log("nao_exportado " + nome); }
  const u = UNIAO[nome];
  if (u && u[1].some((s) => !ler(u[0]).includes(s))) { n.codigo_divergente++; console.log("codigo_divergente " + nome); }
  const achados = conf.componentes.filter((c) => c.name === nome);
  if (achados.length === 0) { n.faltando++; console.log("faltando " + nome); continue; }
  if (achados.length > 1) { n.repetido++; console.log("repetido " + nome); }
  const c = achados[0];
  const e = EIXOS[nome] ?? {};
  const eixos = Object.keys(e);
  if (c.type !== (eixos.length ? "COMPONENT_SET" : "COMPONENT")) { n.tipo_errado++; console.log("tipo_errado " + nome); }
  const combos = eixos.reduce((acc, k) => acc.flatMap((p) => e[k].map((v) => ({ ...p, [k]: v }))), [{}]);
  const chave = (o) => eixos.map((k) => k + "=" + o[k]).join(", ");
  const esperadas = eixos.length ? combos.map(chave) : [];
  const reais = (c.variants ?? []).map((v) => chave(Object.fromEntries(v.split(",").map((p) => p.trim().split("=")))));
  for (const v of esperadas) if (!reais.includes(v)) { n.variantes_faltando++; console.log("variante_faltando " + nome + " " + v); }
  for (const v of reais) if (!esperadas.includes(v)) { n.variantes_extras++; console.log("variante_extra " + nome + " " + v); }
  const variantes = eixos.length ? reais.length : 1;
  total += variantes;
  if ((c.description ?? "").trim() !== "@ishtar-sink/vega · " + nome + "\nsrc/" + pasta + "/") { n.descricao_errada++; console.log("descricao_errada " + nome); }
  if (c.secao !== "Gráficos") { n.fora_da_secao++; console.log("fora_da_secao " + nome); }
  n.sem_variavel += c.unbound ?? 0;
  if ((c.unbound ?? 0) > 0) console.log("sem_variavel " + nome + " " + c.unbound);
  const linha = mapa.get(nome);
  if (!linha || linha[1] !== "5" || linha[2] !== c.id || linha[3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando " + nome); }
  const r = retrato.componentes.find((x) => x.nome === nome);
  if (!r || r.no !== c.id || r.variantes !== variantes || r.assinatura !== c.assinatura) { n.retrato_faltando++; console.log("retrato_faltando " + nome); }
}
console.log("componentes=" + Object.keys(PASTA).length);
console.log("variantes_total=" + total);
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: exportacoes.txt
pnpm vitest run src/index.test.ts --reporter=verbose && pnpm exec eslint src/index.ts src/index.test.ts --max-warnings 0 && pnpm exec prettier --check src/index.ts src/index.test.ts package.json && pnpm typecheck && ( n=$(wc -l < src/index.ts); echo "src/index.ts: $n linhas"; test "$n" -le 200 && echo 'OK: índice com até 200 linhas' )
# evidência: suite-completa.txt
pnpm test && pnpm lint
# evidência: build-0-4.txt
( set -e; rm -rf dist; pnpm build >/dev/null 2>&1; node --input-type=module -e "const vega = await import('@ishtar-sink/vega'); const novos = ['BarChart', 'LineChart', 'DonutChart', 'ScatterChart', 'Heatmap', 'StatCard', 'Sparkline', 'ChartLegend', 'ChartTooltip', 'ChartFrame', 'checkChartPalette', 'CHART_TOKENS']; const internos = ['DEFAULT_CHART_LABELS', 'resolveSeries', 'seriesColor', 'othersValue', 'niceDomain', 'linearScale', 'bandScale', 'stackValues', 'timeBuckets', 'formatBucket', 'linePath', 'areaPath', 'arcPath', 'defaultFormatValue', 'markLabel', 'useChartWidth', 'useChartKeyboard', 'ChartFrameContext', 'useChartFrameWarning', 'ChartAxis', 'OTHERS_KEY', 'OTHERS_COLOR']; const faltam = novos.filter((n) => !(n in vega)); const vazados = internos.filter((n) => n in vega); console.log('exportações no dist/index.js: ' + Object.keys(vega).length); console.log('novos no dist/index.js: ' + novos.filter((n) => n in vega).join(', ')); console.log('internos de chart-core no índice: ' + vazados.length); console.log('CHART_TOKENS: ' + (vega.CHART_TOKENS ?? []).join(' ')); console.log('checkChartPalette(ishtarSinkTheme): ' + (typeof vega.checkChartPalette === 'function' ? JSON.stringify(vega.checkChartPalette(vega.ishtarSinkTheme)) : 'ausente')); if (faltam.length > 0 || vazados.length > 0) { console.log('ERRO: faltam ' + faltam.join(', ') + '; internos ' + vazados.join(', ')); process.exit(1); } if (JSON.stringify(vega.checkChartPalette(vega.ishtarSinkTheme)) !== '[]') { console.log('ERRO: a paleta padrão não passa na checagem'); process.exit(1); } console.log('OK: os dez gráficos e a checagem da paleta no índice, sem internos de chart-core')" )
# evidência: dependencias.txt
node --input-type=module -e "import { readFileSync } from 'node:fs'; import { execSync } from 'node:child_process'; const ordena = (o) => JSON.stringify(Object.entries(o ?? {}).sort(([a], [b]) => a.localeCompare(b))); const antes = JSON.parse(execSync('git show v0.3.0:package.json', { encoding: 'utf8' })); const depois = JSON.parse(readFileSync('package.json', 'utf8')); console.log('versão: ' + antes.version + ' -> ' + depois.version); console.log('dependencies da 0.3.0: ' + ordena(antes.dependencies)); console.log('dependencies agora: ' + ordena(depois.dependencies)); const iguais = ordena(antes.dependencies) === ordena(depois.dependencies); console.log('dependencies iguais: ' + (iguais ? 'sim' : 'não')); if (!iguais || depois.version !== '0.4.0') { console.log('ERRO: dependência nova ou versão diferente de 0.4.0'); process.exit(1); } console.log('OK: versão 0.4.0 sem dependência de runtime nova desde a 0.3.0');"
# evidência: tamanho-dist.txt
( set -e; R="$PWD"; D=$(mktemp -d node_modules/.vega-size-XXXX); trap 'git -C "$R" worktree remove --force "$R/$D/v030" >/dev/null 2>&1 || true; rm -rf "$R/$D"' EXIT; git worktree add --detach --quiet "$D/v030" v0.3.0; ln -s "$R/node_modules" "$D/v030/node_modules"; ( cd "$D/v030" && "$R/node_modules/.bin/vite" build --minify --outDir "$R/$D/antes" --emptyOutDir --logLevel error >/dev/null 2>&1 ); "$R/node_modules/.bin/vite" build --minify --outDir "$D/depois" --emptyOutDir --logLevel error >/dev/null 2>&1; A=$(gzip -9 -n -c "$D/antes/index.js" | wc -c); B=$(gzip -9 -n -c "$D/depois/index.js" | wc -c); echo "index.js minificado e com gzip na 0.3.0: $A bytes"; echo "index.js minificado e com gzip agora: $B bytes"; echo "acrescimo_bytes=$((B - A))"; echo "limite_bytes=40960"; if [ $((B - A)) -gt 40960 ]; then echo 'ERRO: os gráficos passam de 40 KB no JS minificado com gzip'; exit 1; fi; echo 'OK: os gráficos acrescentam no máximo 40 KB ao JS minificado com gzip' )
# evidência: changelog.txt
node --input-type=module -e "import { readFileSync } from 'node:fs'; const version = JSON.parse(readFileSync('package.json', 'utf8')).version; if (version !== '0.4.0') { console.log('ERRO: versão ' + version + ' no package.json'); process.exit(1); } console.log('versão do package.json: ' + version); const log = readFileSync('CHANGELOG.md', 'utf8'); const start = log.indexOf('## [0.4.0]'); if (start < 0) { console.log('ERRO: entrada [0.4.0] ausente'); process.exit(1); } const end = log.indexOf('## [0.3.0]'); const entry = log.slice(start, end < 0 ? undefined : end); console.log(entry.split('\n')[0]); const q = String.fromCharCode(96); const groups = ['### Adicionado', '### Alterado', '### Corrigido', '### Removido']; const need = ['BarChart', 'LineChart', 'DonutChart', 'ScatterChart', 'Heatmap', 'StatCard', 'Sparkline', 'ChartLegend', 'ChartTooltip', 'ChartFrame', 'checkChartPalette', 'CHART_TOKENS', 'ChartToken', 'ChartPaletteViolation', 'ChartSeries', 'ChartLabels', 'ThemeTokens', 'hiddenKeys', 'colorSlot']; const missingGroups = groups.filter((g) => !entry.includes(g)); const missing = need.filter((n) => !entry.includes(q + n + q)); const css = (entry.match(new RegExp(q + q + q + 'css\\\\n([\\\\s\\\\S]*?)' + q + q + q)) ?? ['', ''])[1]; const vars = [1, 2, 3, 4, 5, 6, 7, 8].filter((i) => (css.match(new RegExp('--chart-' + i + ':', 'g')) ?? []).length >= 2).length; console.log('grupos: ' + groups.filter((g) => entry.includes(g)).join(', ')); console.log('itens conferidos: ' + (need.length - missing.length) + ' de ' + need.length); console.log('exemplo de CSS com os dois temas: ' + (css.includes('[data-theme=') && css.includes('light') && css.includes('dark') ? 'sim' : 'não')); console.log('variáveis --chart-N nos dois temas: ' + vars + ' de 8'); console.log('paleta provisória citada: ' + (entry.includes('provisória') ? 'sim' : 'não')); if (missingGroups.length > 0 || missing.length > 0 || vars !== 8 || !entry.includes('provisória')) { console.log('ERRO: faltam no CHANGELOG ' + [...missingGroups, ...missing].join(', ')); process.exit(1); } console.log('OK: CHANGELOG da 0.4.0 com os quatro grupos, os gráficos, a paleta opcional e o exemplo de CSS');"
# evidência: readme-pacote.txt
node --input-type=module -e "import { readFileSync } from 'node:fs'; const vega = await import('@ishtar-sink/vega'); const readme = readFileSync('README.md', 'utf8'); const q = String.fromCharCode(96); const fence = q + q + q; const imports = [...readme.matchAll(/import \{([^}]+)\} from '@ishtar-sink\/vega'/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().replace(/^type /, '')).filter(Boolean)); const dts = readFileSync('dist/index.d.ts', 'utf8'); const ausentes = imports.filter((n) => !(n in vega) && !new RegExp('\\\\b' + n + '\\\\b').test(dts)); console.log('nomes importados no README: ' + imports.length); console.log('importados ausentes no dist: ' + ausentes.length); const ini = readme.indexOf('\n## Gráficos\n'); const fim = readme.indexOf('\n## ', ini + 1); const secao = ini < 0 ? '' : readme.slice(ini, fim < 0 ? undefined : fim); const ordem = ini > readme.indexOf('\n## Tempo e conexão\n') && ini < readme.indexOf('\n## Tema próprio\n'); console.log('seção Gráficos entre Tempo e conexão e Tema próprio: ' + (secao && ordem ? 'sim' : 'não')); const blocos = (lang) => [...secao.matchAll(new RegExp(fence + lang + '\\\\n([\\\\s\\\\S]*?)' + fence, 'g'))].map((m) => m[1]).join('\\\\n'); const tsx = blocos('tsx'); const css = blocos('css'); const ts = blocos('ts'); const exemplo = tsx.includes('ChartFrame') && tsx.includes('BarChart') && tsx.includes('hiddenKeys'); console.log('exemplo com ChartFrame, BarChart e hiddenKeys: ' + (exemplo ? 'sim' : 'não')); const hex = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((i) => [['light.chart' + i, vega.light['chart' + i]], ['dark.chart' + i, vega.dark['chart' + i]]]); const semHex = hex.filter(([, h]) => typeof h !== 'string' || !secao.toUpperCase().includes(h.toUpperCase())).map(([n]) => n); console.log('cores da paleta na seção: ' + (hex.length - semHex.length) + ' de 16'); const vars = [1, 2, 3, 4, 5, 6, 7, 8].filter((i) => (css.match(new RegExp('--chart-' + i + ':', 'g')) ?? []).length >= 2).length; console.log('variáveis --chart-N nos dois temas: ' + vars + ' de 8'); const checagem = ts.includes('checkChartPalette'); console.log('teste com checkChartPalette: ' + (checagem ? 'sim' : 'não')); const regras = ['Outros', 'ChartFrame', 'success'].filter((p) => secao.includes(p)).length; console.log('regra de uso (Outros, ChartFrame, cores de estado): ' + regras + ' de 3'); const linha = /^\| Gráficos \|.*ChartFrame.*0\.4\.0/m.test(readme); console.log('linha Gráficos na tabela de componentes: ' + (linha ? 'sim' : 'não')); const temas = (readme.split('\n## Temas\n')[1] ?? '').split('\n## ')[0].includes('Paleta de gráficos'); console.log('item Paleta de gráficos em Temas: ' + (temas ? 'sim' : 'não')); if (ausentes.length > 0 || !secao || !ordem || !exemplo || semHex.length > 0 || vars !== 8 || !checagem || regras !== 3 || !linha || !temas) { console.log('ERRO: README sem ' + [ausentes.join(', '), secao && ordem ? '' : 'seção Gráficos no lugar', exemplo ? '' : 'exemplo', semHex.length ? 'cores ' + semHex.join(' ') : '', vars === 8 ? '' : 'CSS de sobrescrita', checagem ? '' : 'checkChartPalette', regras === 3 ? '' : 'regra de uso', linha ? '' : 'linha Gráficos', temas ? '' : 'item em Temas'].filter(Boolean).join('; ')); process.exit(1); } console.log('OK: README com a paleta, a regra de uso, o exemplo de ChartFrame e a sobrescrita das --chart-*');"
# evidência: figma-conferencia.txt
verificar_figma
# evidência: org-paleta.txt
( node --input-type=module -e "import { readFileSync, existsSync } from 'node:fs'; const vega = await import('@ishtar-sink/vega'); const arq = '../org/docs/identidade-ecossistema.md'; if (!existsSync(arq)) { console.log('ERRO: ' + arq + ' ausente'); process.exit(1); } const doc = readFileSync(arq, 'utf8'); const ini = doc.indexOf('\n### Paleta de gráficos\n'); const fim = doc.indexOf('\n## ', ini + 1); const secao = ini < 0 ? '' : doc.slice(ini, fim < 0 ? undefined : fim); const lugar = ini > doc.indexOf('\n### O truque de cor determinística por item\n') && fim === doc.indexOf('\n## Tipografia\n'); console.log('subseção Paleta de gráficos antes de Tipografia: ' + (secao && lugar ? 'sim' : 'não')); const tem = (h) => typeof h === 'string' && secao.toUpperCase().includes(h.toUpperCase()); const semCor = ['light', 'dark'].flatMap((t) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => [t + '.chart' + i, vega[t]['chart' + i]])).filter(([, h]) => !tem(h)).map(([n]) => n); console.log('cores claras e escuras: ' + (16 - semCor.length) + ' de 16'); const marcas = ['SPEC-007', '0.4.0', 'provisória', 'Outros', 'ChartFrame', 'checkChartPalette', '--chart-1', '--chart-8']; const faltam = marcas.filter((m) => !secao.includes(m)); console.log('origem, escura provisória, regra de uso e paleta própria: ' + (marcas.length - faltam.length) + ' de ' + marcas.length); if (!secao || !lugar || semCor.length > 0 || faltam.length > 0) { console.log('ERRO: falta na identidade do ecossistema ' + [secao && lugar ? '' : 'subseção no lugar', ...semCor, ...faltam].filter(Boolean).join(', ')); process.exit(1); } console.log('OK: identidade do ecossistema com a paleta de gráficos da Vega 0.4.0')"; s=$?; echo "branch de ../org: $(git -C ../org branch --show-current)"; git -C ../org status --short; git -C ../org diff --stat; exit $s )
```

Resultado esperado: código 0. `exportacoes.txt` com um `✓` por teste de `src/index.test.ts`, inclusive os 12 `exporta <Nome>` novos e `não exporta os internos dos gráficos`, e a linha `OK: índice com até 200 linhas`; `suite-completa.txt` com o resumo sem `failed` e o lint sem aviso; `build-0-4.txt`, `dependencias.txt`, `tamanho-dist.txt`, `changelog.txt`, `readme-pacote.txt` e `org-paleta.txt` terminando em `OK: ...`; `figma-conferencia.txt` com `componentes=10`, `variantes_total=17` e zero em todas as contagens.

### Evidências

- `exportacoes.txt` (automática, da verificação)
  - Título: Índice público com os dez gráficos
  - Mostra: o pacote passa a oferecer os dez componentes de gráfico, os tipos das props, `ChartSeries`, `ChartLabels` e a checagem da paleta, sem nenhuma peça interna do núcleo dos gráficos, e o índice continua com até 200 linhas.
  - Cobre: RF-24, CT-22
  - Onde olhar: as linhas `✓` de `src/index.test.ts` e as duas últimas linhas, com o número de linhas do índice.
  - Trecho: as linhas `exporta BarChart`, `exporta ChartFrame`, `exporta checkChartPalette`, `exporta CHART_TOKENS`, `exporta só a superfície pública` e `não exporta os internos dos gráficos`, e `OK: índice com até 200 linhas`.
  - Falha: um `×` no teste dos internos quer dizer que uma função de `chart-core` vazou; um `×` no teste da superfície quer dizer nome a mais ou a menos; uma linha com `error TS` aponta um tipo público ausente.
  - Como: roda o teste do índice, o ESLint, o Prettier, o TypeScript e conta as linhas de `src/index.ts`.
- `suite-completa.txt` (automática, da verificação)
  - Título: Suíte completa e lint da 0.4.0
  - Mostra: todos os testes da biblioteca passam com as exportações novas, e o lint do projeto inteiro, com ESLint e Prettier, não acusa nada.
  - Cobre: RF-24
  - Onde olhar: o resumo `Test Files` e `Tests` no fim dos testes e a saída do lint logo depois.
  - Trecho: o resumo com `passed` em `Test Files` e em `Tests`, e o Prettier com `All matched files use Prettier code style!`.
  - Falha: qualquer `failed` no resumo, um aviso do ESLint ou um arquivo listado pelo Prettier.
- `build-0-4.txt` (automática, da verificação)
  - Título: Pacote montado com os gráficos e a checagem
  - Mostra: o pacote montado do zero entrega os dez gráficos e a checagem da paleta, a paleta padrão passa na própria checagem e nenhum interno do núcleo sai no pacote.
  - Cobre: RF-24, CT-22
  - Onde olhar: as linhas `novos no dist/index.js`, `internos de chart-core no índice`, `CHART_TOKENS` e `checkChartPalette(ishtarSinkTheme)`.
  - Trecho: `internos de chart-core no índice: 0`, `checkChartPalette(ishtarSinkTheme): []` e `OK: os dez gráficos e a checagem da paleta no índice, sem internos de chart-core`.
  - Falha: uma linha `ERRO: faltam ...` cita o nome ausente ou o interno que vazou; `ERRO: a paleta padrão não passa na checagem` quer dizer que a paleta da TASK-01 não passa na regra da TASK-02.
  - Como: apaga o `dist`, roda `pnpm build` e importa `@ishtar-sink/vega` pelo próprio nome do pacote.
- `dependencias.txt` (automática, da verificação)
  - Título: Versão 0.4.0 sem dependência nova
  - Mostra: a versão do pacote é a 0.4.0 e a lista de dependências de execução é a mesma da 0.3.0 publicada.
  - Cobre: RF-23
  - Onde olhar: as linhas `versão`, `dependencies da 0.3.0`, `dependencies agora` e `dependencies iguais`.
  - Trecho: `versão: 0.3.0 -> 0.4.0`, `dependencies iguais: sim` e `OK: versão 0.4.0 sem dependência de runtime nova desde a 0.3.0`.
  - Falha: `dependencies iguais: não` mostra a dependência que entrou; `ERRO: dependência nova ou versão diferente de 0.4.0` também aparece com a versão errada.
  - Como: compara o `package.json` atual com o da tag `v0.3.0`, lido com `git show`.
- `tamanho-dist.txt` (automática, da verificação)
  - Título: Acréscimo do JS minificado e comprimido contra a 0.3.0
  - Mostra: os gráficos acrescentam no máximo 40 KB ao JavaScript minificado e comprimido com gzip do pacote, comparado com a 0.3.0 montada da tag.
  - Cobre: RF-23
  - Onde olhar: as linhas com os bytes da 0.3.0 e de agora, `acrescimo_bytes` e `limite_bytes`.
  - Trecho: `index.js minificado e com gzip na 0.3.0: 30402 bytes`, `limite_bytes=40960` e `OK: os gráficos acrescentam no máximo 40 KB ao JS minificado com gzip`.
  - Falha: se aparecer `ERRO: os gráficos passam de 40 KB`, o limite estourou; um número da 0.3.0 diferente de 30402 indica outra forma de montar ou comprimir.
  - Como: monta a tag `v0.3.0` num worktree temporário e a árvore atual, os dois com `vite build --minify`, comprime cada `index.js` com `gzip -9 -n` e compara os bytes; o worktree e a pasta temporária saem no fim.
- `changelog.txt` (automática, da verificação)
  - Título: CHANGELOG da 0.4.0 com o exemplo de CSS
  - Mostra: o CHANGELOG tem a entrada da 0.4.0 com os quatro grupos, cada componente e tipo novo, a paleta opcional num tema próprio, a escura marcada como provisória e o exemplo de CSS que troca as oito cores nos dois temas.
  - Cobre: RF-23, CT-21
  - Onde olhar: as linhas de contagem logo depois do título da entrada.
  - Trecho: `itens conferidos: 19 de 19`, `variáveis --chart-N nos dois temas: 8 de 8`, `paleta provisória citada: sim` e `OK: CHANGELOG da 0.4.0 com os quatro grupos, os gráficos, a paleta opcional e o exemplo de CSS`.
  - Falha: `ERRO: faltam no CHANGELOG ...` lista o grupo ou o nome ausente; `ERRO: versão 0.3.0 no package.json` aponta a versão sem troca.
- `readme-pacote.txt` (automática, da verificação)
  - Título: README com a paleta e o exemplo de ChartFrame
  - Mostra: o README traz a paleta nos dois temas com os valores do pacote, a regra de uso, a linha Gráficos na tabela de componentes, o exemplo de `ChartFrame` com `BarChart` e a troca das `--chart-*` com a checagem, e todo nome que ele importa existe no pacote.
  - Cobre: RF-23, CT-21
  - Onde olhar: as linhas de contagem antes do resultado.
  - Trecho: `importados ausentes no dist: 0`, `cores da paleta na seção: 16 de 16`, `variáveis --chart-N nos dois temas: 8 de 8` e `OK: README com a paleta, a regra de uso, o exemplo de ChartFrame e a sobrescrita das --chart-*`.
  - Falha: `ERRO: README sem ...` lista o que falta, como a seção fora do lugar, uma cor que difere do pacote ou um nome importado que o pacote não tem.
  - Como: lê o README e compara com o `dist` montado em `build-0-4.txt`.
- `figma-conferencia.txt` (automática, da verificação)
  - Título: Os dez gráficos no Figma como no código
  - Mostra: os dez componentes de gráfico estão no arquivo "Vega" do Figma, na seção de gráficos, com as variações iguais às do código, tudo ligado a variáveis e estilos, cada um com a linha no mapa e a entrada no retrato.
  - Cobre: RF-25, CT-23
  - Onde olhar: as linhas de contagem no fim; antes delas, uma linha por diferença achada, com o nome do componente.
  - Trecho: `componentes=10`, `variantes_total=17`, `faltando=0`, `sem_variavel=0`, `mapa_faltando=0` e `retrato_faltando=0`.
  - Falha: uma linha como `faltando Heatmap` ou `variante_faltando BarChart orientation=horizontal, layout=stacked` aponta o componente e a tarefa que o desenhou; `codigo_divergente=1` ou mais quer dizer que uma variação do código mudou depois do Figma.
  - Como: compara a leitura de volta do Figma com o índice, os tipos do código, a tabela de `docs/figma.md` e `docs/figma-retrato.json`.
  - Requer: `vostok/work/tasks/SPEC-007/figma/conferencia.json`
- `org-paleta.txt` (automática, da verificação)
  - Título: Paleta de gráficos na identidade do ecossistema
  - Mostra: o documento de identidade da organização ganha a subseção da paleta de gráficos, com as dezesseis cores iguais às do pacote, a escura marcada como provisória, a regra de uso e a regra para paleta própria, e mostra se a mudança já foi commitada.
  - Cobre: RF-23
  - Onde olhar: as linhas de contagem, a linha `branch de ../org` e, depois dela, o estado e o resumo da mudança em `../org`.
  - Trecho: `cores claras e escuras: 16 de 16`, `origem, escura provisória, regra de uso e paleta própria: 8 de 8` e `OK: identidade do ecossistema com a paleta de gráficos da Vega 0.4.0`.
  - Falha: `ERRO: falta na identidade do ecossistema ...` lista a cor ou a marca ausente; `subseção no lugar` quer dizer que ela não ficou antes de `## Tipografia`.
  - Como: lê `../org/docs/identidade-ecossistema.md` e compara com as cores do `dist`; as linhas do `git` de `../org` são informativas e não mudam o resultado.
