### Baseline

- `pnpm vitest run src/index.test.ts --reporter=verbose 2>&1 | grep -E '^\s+(✓|×)' | sed -E 's/ [0-9]+ms$//' | sort`
- `pnpm exec eslint src/index.ts src/index.test.ts --max-warnings 0`
- `pnpm exec prettier --check src/index.ts src/index.test.ts package.json README.md CHANGELOG.md`
- `pnpm exec tsc --noEmit --pretty false 2>&1 | grep -E '^src/index' | sort`
- `node -p "JSON.stringify(require('./package.json').dependencies)"`
- `pnpm test 2>&1 | grep -E '^\s*(Test Files|Tests)\s'` (muda): a suíte ganha os testes novos do índice.
- `node -p "require('./package.json').version"` (muda): a versão passa de `0.4.0` para `0.5.0`.
- `grep -E '^## ' CHANGELOG.md README.md` (muda): o CHANGELOG ganha `## [0.5.0]` e o README ganha `## Dados e quadro`.
- `wc -l < src/index.ts` (muda): o índice perde as linhas do bloco dos ícones e ganha as dos seis componentes, sem passar de 200.

### Verificação

```bash
# evidência: exportacoes.txt
pnpm vitest run src/index.test.ts --reporter=verbose && pnpm exec eslint src/index.ts src/index.test.ts --max-warnings 0 && pnpm exec prettier --check src/index.ts src/index.test.ts package.json README.md CHANGELOG.md && pnpm typecheck && ( n=$(wc -l < src/index.ts); echo "src/index.ts: $n linhas"; test "$n" -le 200 && echo 'OK: índice com até 200 linhas' )
# evidência: suite-completa.txt
pnpm test && pnpm lint
# evidência: build-0-5.txt
( set -e; rm -rf dist; pnpm build >/dev/null 2>&1; node --input-type=module -e "import { readdirSync, readFileSync } from 'node:fs'; const vega = await import('@ishtar-sink/vega'); const novos = ['DataTable', 'DescriptionList', 'BoardColumn', 'BoardCard', 'CountStrip', 'PagerNav', 'FileIcon', 'KanbanIcon']; const pastas = ['data-table', 'description-list', 'board-column', 'board-card', 'count-strip', 'pager-nav']; const internos = pastas.flatMap((p) => readdirSync('src/' + p).filter((f) => /\.(utils|constants)\.ts$|^use-.*\.ts$/.test(f)).flatMap((f) => [...readFileSync('src/' + p + '/' + f, 'utf8').matchAll(/export (?:function|const) (\w+)/g)].map((m) => m[1]))); const faltam = novos.filter((n) => !(n in vega)); const vazados = internos.filter((n) => n in vega); const dts = readFileSync('dist/index.d.ts', 'utf8'); const tipos = ['DataTableProps', 'DataTableColumn', 'DescriptionListProps', 'BoardColumnProps', 'BoardCardProps', 'CountStripProps', 'PagerNavProps']; const semTipo = tipos.filter((t) => !new RegExp('\\\\b' + t + '\\\\b').test(dts)); console.log('exportações no dist/index.js: ' + Object.keys(vega).length); console.log('novos no dist/index.js: ' + novos.filter((n) => n in vega).join(', ')); console.log('tipos novos no dist/index.d.ts: ' + (tipos.length - semTipo.length) + ' de ' + tipos.length); console.log('internos das pastas novas conferidos: ' + internos.length); console.log('internos das pastas novas no índice: ' + vazados.length); console.log('fonts.mono: ' + vega.fonts.mono); if (faltam.length > 0 || vazados.length > 0 || semTipo.length > 0 || vega.fonts.mono !== 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace') { console.log('ERRO: faltam ' + [...faltam, ...semTipo].join(', ') + '; internos ' + vazados.join(', ')); process.exit(1); } console.log('OK: componentes, ícones e tipos da 0.5.0 no pacote, sem internos')" )
# evidência: dependencias.txt
node --input-type=module -e "import { readFileSync } from 'node:fs'; import { execSync } from 'node:child_process'; const ordena = (o) => JSON.stringify(Object.entries(o ?? {}).sort(([a], [b]) => a.localeCompare(b))); const antes = JSON.parse(execSync('git show v0.4.0:package.json', { encoding: 'utf8' })); const depois = JSON.parse(readFileSync('package.json', 'utf8')); console.log('versão: ' + antes.version + ' -> ' + depois.version); console.log('dependencies da 0.4.0: ' + ordena(antes.dependencies)); console.log('dependencies agora: ' + ordena(depois.dependencies)); const iguais = ordena(antes.dependencies) === ordena(depois.dependencies); console.log('dependencies iguais: ' + (iguais ? 'sim' : 'não')); if (!iguais || depois.version !== '0.5.0') { console.log('ERRO: dependência nova ou versão diferente de 0.5.0'); process.exit(1); } console.log('OK: versão 0.5.0 sem dependência de runtime nova desde a 0.4.0');"
# evidência: changelog.txt
node --input-type=module -e "import { readFileSync } from 'node:fs'; const version = JSON.parse(readFileSync('package.json', 'utf8')).version; if (version !== '0.5.0') { console.log('ERRO: versão ' + version + ' no package.json'); process.exit(1); } console.log('versão do package.json: ' + version); const log = readFileSync('CHANGELOG.md', 'utf8'); const start = log.indexOf('## [0.5.0]'); if (start < 0) { console.log('ERRO: entrada [0.5.0] ausente'); process.exit(1); } const end = log.indexOf('## [0.4.0]'); const entry = log.slice(start, end < 0 ? undefined : end); console.log(entry.split('\n')[0]); const q = String.fromCharCode(96); const groups = ['### Adicionado', '### Alterado', '### Corrigido', '### Removido']; const need = ['DataTable', 'DescriptionList', 'BoardColumn', 'BoardCard', 'CountStrip', 'PagerNav', 'FileIcon', 'KanbanIcon', 'fonts.mono', '--font-mono', 'Button', 'ProgressBar', 'StatCard', 'Tabs', 'Sidebar', 'highlight', 'rowHref', 'DataTableProps', 'DataTableColumn', 'DescriptionListProps', 'BoardColumnProps', 'BoardCardProps', 'CountStripProps', 'PagerNavProps']; const missingGroups = groups.filter((g) => !entry.includes(g)); const missing = need.filter((n) => !entry.includes(q + n)); const variantes = ['danger', 'compact', 'pill'].filter((v) => entry.includes(v)).length; console.log('grupos: ' + groups.filter((g) => entry.includes(g)).join(', ')); console.log('itens conferidos: ' + (need.length - missing.length) + ' de ' + need.length); console.log('variantes danger, compact e pill: ' + variantes + ' de 3'); if (missingGroups.length > 0 || missing.length > 0 || variantes !== 3) { console.log('ERRO: faltam no CHANGELOG ' + [...missingGroups, ...missing].join(', ')); process.exit(1); } console.log('OK: CHANGELOG da 0.5.0 com os quatro grupos, os componentes, as variantes, a fonte mono, os ícones e os tipos');"
# evidência: readme-pacote.txt
node --input-type=module -e "import { readFileSync } from 'node:fs'; const vega = await import('@ishtar-sink/vega'); const readme = readFileSync('README.md', 'utf8'); const q = String.fromCharCode(96); const fence = q + q + q; const imports = [...readme.matchAll(/import \{([^}]+)\} from '@ishtar-sink\/vega'/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().replace(/^type /, '')).filter(Boolean)); const dts = readFileSync('dist/index.d.ts', 'utf8'); const ausentes = imports.filter((n) => !(n in vega) && !new RegExp('\\\\b' + n + '\\\\b').test(dts)); console.log('nomes importados no README: ' + imports.length); console.log('importados ausentes no dist: ' + ausentes.length); const ini = readme.indexOf('\n## Dados e quadro\n'); const fim = readme.indexOf('\n## ', ini + 1); const secao = ini < 0 ? '' : readme.slice(ini, fim < 0 ? undefined : fim); const ordem = ini > readme.indexOf('\n## Gráficos\n') && ini < readme.indexOf('\n## Tema próprio\n'); console.log('seção Dados e quadro entre Gráficos e Tema próprio: ' + (secao && ordem ? 'sim' : 'não')); const tsx = [...secao.matchAll(new RegExp(fence + 'tsx\\\\n([\\\\s\\\\S]*?)' + fence, 'g'))].map((m) => m[1]).join('\\\\n'); const comps = ['DataTable', 'DescriptionList', 'BoardColumn', 'BoardCard', 'CountStrip', 'PagerNav', 'rowHref']; const noExemplo = comps.filter((c) => tsx.includes(c)).length; console.log('exemplo com os seis componentes e rowHref: ' + noExemplo + ' de ' + comps.length); const linha = /^\| Dados e quadro \|.*PagerNav.*0\.5\.0/m.test(readme); console.log('linha Dados e quadro na tabela de componentes: ' + (linha ? 'sim' : 'não')); const icones = (readme.split('\n## Ícones\n')[1] ?? '').split('\n## ')[0]; const ic = icones.includes('Os 38') && icones.includes(q + 'FileIcon' + q) && icones.includes(q + 'KanbanIcon' + q); console.log('seção Ícones com os 38 e os dois novos: ' + (ic ? 'sim' : 'não')); const temas = (readme.split('\n## Temas\n')[1] ?? '').split('\n## ')[0]; const mono = temas.includes('--font-mono') && temas.includes(vega.fonts.mono); console.log('fonte mono em Temas com a pilha do pacote: ' + (mono ? 'sim' : 'não')); const tabela = (readme.split('\n## Componentes\n')[1] ?? '').split('\n## ')[0]; const variantes = ['danger', 'compact', 'pill', 'highlight', 'children'].filter((v) => tabela.includes(v)).length; console.log('variantes novas na tabela de componentes: ' + variantes + ' de 5'); if (ausentes.length > 0 || !secao || !ordem || noExemplo !== comps.length || !linha || !ic || !mono || variantes !== 5) { console.log('ERRO: README sem ' + [ausentes.join(', '), secao && ordem ? '' : 'seção Dados e quadro no lugar', noExemplo === comps.length ? '' : 'exemplo completo', linha ? '' : 'linha Dados e quadro', ic ? '' : 'ícones novos', mono ? '' : 'fonte mono', variantes === 5 ? '' : 'variantes na tabela'].filter(Boolean).join('; ')); process.exit(1); } console.log('OK: README com os componentes da 0.5.0, as variantes, a fonte mono e os ícones novos');"
```

Resultado esperado: código 0. `exportacoes.txt` com um `✓` por teste de `src/index.test.ts`, inclusive os 8 `exporta <Nome>` novos e `não exporta os internos dos componentes da 0.5.0`, e a linha `OK: índice com até 200 linhas`; `suite-completa.txt` com o resumo sem `failed` e o lint sem aviso; `build-0-5.txt`, `dependencias.txt`, `changelog.txt` e `readme-pacote.txt` terminando em `OK: ...`.

### Evidências

- `exportacoes.txt` (automática, da verificação)
  - Título: Índice público com os componentes da 0.5.0
  - Mostra: o pacote passa a oferecer os seis componentes novos, os dois ícones e os tipos das props, sem nenhuma função interna das pastas novas, e o índice continua com até 200 linhas.
  - Cobre: RF-23, CT-23
  - Onde olhar: as linhas `✓` de `src/index.test.ts` e as duas últimas linhas, com o número de linhas do índice.
  - Trecho: as linhas `exporta DataTable`, `exporta PagerNav`, `exporta FileIcon`, `exporta KanbanIcon`, `exporta só a superfície pública` e `não exporta os internos dos componentes da 0.5.0`, e `OK: índice com até 200 linhas`.
  - Falha: se aparecer `×` no teste dos internos, uma função interna vazou; `×` no teste da superfície quer dizer nome a mais ou a menos; uma linha com `error TS` aponta um tipo público ausente.
  - Como: roda o teste do índice, o ESLint, o Prettier, o TypeScript e conta as linhas de `src/index.ts`.
- `suite-completa.txt` (automática, da verificação)
  - Título: Suíte completa e lint da 0.5.0
  - Mostra: todos os testes da biblioteca passam com as exportações novas, e o lint do projeto inteiro, com ESLint e Prettier, não acusa nada.
  - Cobre: RF-23
  - Onde olhar: o resumo `Test Files` e `Tests` no fim dos testes e a saída do lint logo depois.
  - Trecho: o resumo com `passed` em `Test Files` e em `Tests`, e o Prettier com `All matched files use Prettier code style!`.
  - Falha: se aparecer `failed` no resumo, algum teste quebrou; um aviso do ESLint ou um arquivo listado pelo Prettier também indicam falha.
- `build-0-5.txt` (automática, da verificação)
  - Título: Pacote montado com os componentes da 0.5.0
  - Mostra: o pacote montado do zero entrega os seis componentes, os dois ícones, os tipos das props e a fonte mono, e nenhuma função interna das pastas novas sai no pacote.
  - Cobre: RF-23, CT-23
  - Onde olhar: as linhas `novos no dist/index.js`, `tipos novos no dist/index.d.ts`, `internos das pastas novas no índice` e `fonts.mono`.
  - Trecho: `tipos novos no dist/index.d.ts: 7 de 7`, `internos das pastas novas no índice: 0` e `OK: componentes, ícones e tipos da 0.5.0 no pacote, sem internos`.
  - Falha: se aparecer `ERRO: faltam`, a linha cita o nome ausente ou o interno que vazou.
  - Como: apaga o `dist`, roda `pnpm build`, importa `@ishtar-sink/vega` pelo próprio nome do pacote e lê os `export` dos arquivos internos das seis pastas novas.
- `dependencias.txt` (automática, da verificação)
  - Título: Versão 0.5.0 sem dependência nova
  - Mostra: a versão do pacote é a 0.5.0 e a lista de dependências de execução é a mesma da 0.4.0 publicada.
  - Cobre: RF-24
  - Onde olhar: as linhas `versão`, `dependencies da 0.4.0`, `dependencies agora` e `dependencies iguais`.
  - Trecho: `versão: 0.4.0 -> 0.5.0`, `dependencies iguais: sim` e `OK: versão 0.5.0 sem dependência de runtime nova desde a 0.4.0`.
  - Falha: se aparecer `dependencies iguais: não`, entrou dependência nova; `ERRO: dependência nova ou versão diferente de 0.5.0` também aparece com a versão errada.
  - Como: compara o `package.json` atual com o da tag `v0.4.0`, lido com `git show`.
- `changelog.txt` (automática, da verificação)
  - Título: CHANGELOG da 0.5.0 com tudo o que entrou
  - Mostra: o CHANGELOG tem a entrada da 0.5.0 com os quatro grupos, cada componente, ícone e tipo novo, a fonte mono e as variantes novas do botão, da barra de progresso e das abas.
  - Cobre: RF-24, CT-24
  - Onde olhar: as linhas de contagem logo depois do título da entrada.
  - Trecho: `itens conferidos: 24 de 24`, `variantes danger, compact e pill: 3 de 3` e `OK: CHANGELOG da 0.5.0 com os quatro grupos, os componentes, as variantes, a fonte mono, os ícones e os tipos`.
  - Falha: se aparecer `ERRO: faltam no CHANGELOG`, a linha lista o grupo ou o nome ausente; `ERRO: versão 0.4.0 no package.json` aponta a versão sem troca.
- `readme-pacote.txt` (automática, da verificação)
  - Título: README com os componentes da 0.5.0
  - Mostra: o README traz a fonte mono, as variantes novas na tabela, a linha Dados e quadro, os 38 ícones e a seção com o exemplo dos seis componentes, e todo nome que ele importa existe no pacote.
  - Cobre: RF-24, CT-24
  - Onde olhar: as linhas de contagem antes do resultado.
  - Trecho: `importados ausentes no dist: 0`, `exemplo com os seis componentes e rowHref: 7 de 7`, `variantes novas na tabela de componentes: 5 de 5` e `OK: README com os componentes da 0.5.0, as variantes, a fonte mono e os ícones novos`.
  - Falha: se aparecer `ERRO: README sem`, a linha lista o que falta, como a seção fora do lugar, um ícone ausente ou um nome importado que o pacote não tem.
  - Como: lê o README e compara com o `dist` montado em `build-0-5.txt`.
