### Baseline

- `git status --porcelain -- src`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): a tabela "Componentes" ganha as 42 linhas dos ícones.

### Verificação

O comando lê os ícones do próprio código (os `createIcon` de `src/icons/interface-icons.tsx`, os `export function` de `src/icons/view-icons.tsx`, a união `size` de `src/icons/icon.types.ts`, o `size = 18` de `view-icons.tsx` e a pasta de cada export em `src/index.ts`) e compara com o retrato `componentes-icones.json` e com as linhas de `docs/figma.md`.

```bash
# evidência: icones.txt
node --input-type=module -e 'import { readFileSync as r } from "node:fs"; const q = "\x27"; const idx = r("src/index.ts", "utf8"); const mapa = r("docs/figma.md", "utf8").split("\n").map((l) => l.trim()); const ret = JSON.parse(r("vostok/work/tasks/SPEC-005/figma/componentes-icones.json", "utf8")); const vi = r("src/icons/view-icons.tsx", "utf8"); const tam = r("src/icons/icon.types.ts", "utf8").match(/size\?: ([\d |]+);/)[1].split("|").map((s) => s.trim()); const vt = vi.match(/size = (\d+)/)[1]; const E = [...[...r("src/icons/interface-icons.tsx", "utf8").matchAll(/export const (\w+Icon) = createIcon/g)].map((m) => [m[1], true]), ...[...vi.matchAll(/export function (\w+Icon)\(/g)].map((m) => [m[1], false])]; const c = { faltando: 0, duplicados: 0, nao_exportado: 0, tipo_errado: 0, eixos_diferentes: 0, variantes_diferentes: 0, tamanho_errado: 0, descricao_errada: 0, mapa_faltando: 0, sem_variavel: 0 }; let ni = 0, nv = 0; for (const [n, set] of E) { set ? ni++ : nv++; const m = idx.match(new RegExp("export \\{[^}]*\\b" + n + "\\b[^}]*\\} from " + q + "\\./([^/" + q + "]+)")); if (!m) { c.nao_exportado++; console.log(n + " nao exportado"); } const a = ret.filter((x) => x.name === n); if (a.length !== 1) { c[a.length ? "duplicados" : "faltando"]++; console.log(n + " encontrados=" + a.length); continue; } const x = a[0]; if (x.type !== (set ? "COMPONENT_SET" : "COMPONENT")) { c.tipo_errado++; console.log(n + " tipo=" + x.type); } const ax = x.variantAxes || {}; if (JSON.stringify(Object.keys(ax)) !== (set ? "[\"size\"]" : "[]") || (set && [...ax.size].sort().join() !== [...tam].sort().join())) { c.eixos_diferentes++; console.log(n + " eixos=" + JSON.stringify(ax)); } const vs = set ? tam.map((t) => "size=" + t) : []; if ([...(x.variants || [])].map((v) => v.replace(/\s/g, "")).sort().join() !== [...vs].sort().join()) { c.variantes_diferentes++; console.log(n + " variantes=" + JSON.stringify(x.variants)); } const dims = set ? vs.map((v) => [v, v.slice(5) + "x" + v.slice(5)]) : [[n, vt + "x" + vt]]; for (const [k, e] of dims) if ((x.dims || {})[k] !== e) { c.tamanho_errado++; console.log(n + " " + k + " tamanho=" + (x.dims || {})[k] + " esperado=" + e); } if ((x.description || "").trim() !== "@ishtar-sink/vega · " + n + "\nsrc/" + (m ? m[1] : "?") + "/") { c.descricao_errada++; console.log(n + " descricao=" + JSON.stringify(x.description)); } if (!mapa.includes("| " + n + " | 4 | " + x.id + " | em dia |")) { c.mapa_faltando++; console.log(n + " sem linha no mapa com " + x.id); } c.sem_variavel += x.unbound; console.log(n + " " + x.type + " " + Object.values(x.dims || {}).join(" ") + " sem_variavel=" + x.unbound); } console.log("icones=" + E.length + " interface=" + ni + " visualizacao=" + nv + " tamanhos=" + tam.join("/") + " visualizacao_px=" + vt); for (const [k, v] of Object.entries(c)) console.log(k + "=" + v); process.exit(Object.values(c).some((v) => v) ? 1 : 0);'
```

Resultado esperado: uma linha por ícone (`<Nome> COMPONENT_SET 16x16 20x20 24x24 sem_variavel=0` ou `<Nome> COMPONENT 18x18 sem_variavel=0`), a linha `icones=42 interface=36 visualizacao=6 tamanhos=16/20/24 visualizacao_px=18`, todas as contagens `faltando=0`, `duplicados=0`, `nao_exportado=0`, `tipo_errado=0`, `eixos_diferentes=0`, `variantes_diferentes=0`, `tamanho_errado=0`, `descricao_errada=0`, `mapa_faltando=0`, `sem_variavel=0` e código de saída 0. Qualquer diferença imprime a linha do ícone com o problema e sai com código 1.

### Evidências

- `icones.txt` (automática, da verificação)
  - Título: Os 42 ícones estão no Figma como no código
  - Mostra: cada ícone de interface tem os tamanhos 16, 20 e 24, cada ícone de visualização tem 18 px, todos com a cor ligada a uma variável, a descrição com o pacote e a pasta e a linha no mapa.
  - Cobre: RF-09, RF-12, RF-13, CT-14
  - Onde olhar: no fim do log, a linha `icones=42 ...` e as contagens, todas em 0.
  - Trecho: `icones=42 interface=36 visualizacao=6 tamanhos=16/20/24 visualizacao_px=18`, `faltando=0`, `tamanho_errado=0`, `descricao_errada=0`, `mapa_faltando=0` e `sem_variavel=0`.
  - Falha: se aparecer `encontrados=0`, um ícone não foi montado; se aparecer `sem linha no mapa`, falta a linha do ícone em `docs/figma.md`; se aparecer `esperado=18x18` ou `esperado=16x16`, um ícone está no tamanho errado; se aparecer `sem_variavel=1`, há cor sem variável.
  - Como: compara o retrato lido do Figma com os ícones e os tamanhos lidos de `src/icons` e com as linhas de `docs/figma.md`.
- `icones.png` (manual): print da seção "Ícones" da página de componentes do arquivo "Vega", tirado com `get_screenshot` no passo 6.
  - Título: Os ícones aparecem na seção Ícones do Figma
  - Mostra: os 36 ícones de interface nos três tamanhos e os 6 ícones de visualização, legíveis e na cor do texto.
  - Cobre: RF-09, CT-14
  - Onde olhar: a grade da seção, seis ícones por linha.
  - Trecho: os conjuntos com três tamanhos lado a lado e os ícones de visualização sozinhos.
  - Falha: se um ícone aparece como um quadro vazio ou em outra cor, o SVG não foi importado ou o traço não está ligado à cor do texto.
