### Baseline

- `git status --porcelain -- src`

### Verificação

O script deriva a lista esperada do código: os raios de `radii`, os passos de `spacing.steps` vezes `spacing.unit` e, para cada múltiplo de `var(--space)` achado nos `*.module.css` de `src/` fora da escala, a variável `space/<múltiplo>` (ponto da fração trocado por `_`) com o valor `múltiplo × 4`; os múltiplos seguem o critério de RF-22 (`* n` vale `n`, `/ d` vale `1/d`, o uso puro vale 1, inclusive dentro de `min()`, `max()` e de somas). Lê o retrato `variaveis-medida.json` e confere nome, tipo e valor em todos os modos da coleção, com tolerância de 0,001 px. Sai com código 1 em qualquer diferença.

```bash
verificar_1() {
node --input-type=module -e '
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { radii, spacing } from "./src/theme/tokens.ts";
const r = JSON.parse(readFileSync("vostok/work/tasks/SPEC-005/figma/variaveis-medida.json", "utf8"));
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith(".module.css") ? [join(d, e.name)] : []));
const mult = new Set();
for (const f of walk("src")) for (const m of readFileSync(f, "utf8").matchAll(/var\(--space\)(?:\s*([*\/])\s*(-?[\d.]+))?/g)) mult.add(m[1] === undefined ? 1 : m[1] === "*" ? Number(m[2]) : 1 / Number(m[2]));
const extras = [...mult].filter((m) => !spacing.steps.includes(m));
const esp = new Map();
for (const [k, v] of Object.entries(radii)) esp.set("radius/" + k, v);
for (const s of [...spacing.steps, ...extras]) esp.set("space/" + String(s).replace(".", "_"), s * spacing.unit);
const lidas = new Map(r.variables.map((v) => [v.name, v]));
let faltando = 0, diferentes = 0;
for (const [n, px] of esp) {
  const v = lidas.get(n);
  if (!v) { faltando++; console.log("faltando: " + n); continue; }
  const ruins = r.modes.filter((m) => typeof v.valuesByMode[m.name] !== "number" || Math.abs(v.valuesByMode[m.name] - px) > 0.001);
  if (v.type !== "FLOAT" || ruins.length > 0) { diferentes++; console.log("diferente: " + n + " " + JSON.stringify(v.valuesByMode) + " esperado " + px); }
}
const sobrando = [...lidas.keys()].filter((n) => !esp.has(n));
for (const n of sobrando) console.log("sobrando: " + n);
console.log("colecao=" + r.collection);
console.log("modos=" + r.modes.map((m) => m.name).join(","));
console.log("raios=" + Object.keys(radii).length);
console.log("escala=" + spacing.steps.length);
console.log("multiplos_extras=" + extras.length);
console.log("total=" + esp.size);
console.log("faltando=" + faltando);
console.log("diferentes=" + diferentes);
console.log("sobrando=" + sobrando.length);
process.exit(r.collection === "Vega" && faltando + diferentes + sobrando.length === 0 ? 0 : 1);
'
}
# evidência: variaveis-medida.txt
verificar_1
```

Resultado esperado, com o código de hoje: `colecao=Vega`, `raios=5`, `escala=8`, `multiplos_extras=30`, `total=43`, `faltando=0`, `diferentes=0`, `sobrando=0` e código de saída 0. As contagens acompanham o código: se um `*.module.css` ganhar um múltiplo novo antes da execução, `multiplos_extras` e `total` sobem junto.

### Evidências

- `variaveis-medida.txt` (automática, da verificação)
  - Título: Raios e espaços do Figma iguais aos do código
  - Mostra: cada raio, cada passo da escala de espaço e cada múltiplo de espaço usado nos estilos existe no Figma com o valor em px do código, em todos os modos.
  - Cobre: RF-03, RF-22, CT-03, CT-21
  - Onde olhar: as contagens no fim do log; acima delas, uma linha por variável faltando, diferente ou sobrando, quando houver.
  - Trecho: as linhas `colecao=Vega`, `raios=5`, `escala=8`, `faltando=0`, `diferentes=0` e `sobrando=0`.
  - Falha: se aparecer `faltando: space/`, um múltiplo usado nos estilos ficou sem variável; se aparecer `diferente: radius/`, o valor de um raio não bate com o código; se aparecer `sobrando: space/` ou `sobrando: radius/`, há uma variável de medida que o código não usa.
  - Como: deriva a lista esperada de `src/theme/tokens.ts` e dos múltiplos de `var(--space)` nos CSS e compara com o retrato gravado do Figma.
- `variaveis-medida.png` (manual): print da janela de variáveis locais do arquivo "Vega", com os grupos `radius` e `space`, anexado pelo usuário.
  - Título: Coleção Vega com raios e espaços no Figma
  - Mostra: os grupos de raio e de espaço da coleção "Vega", com os valores em px, inclusive as frações e os negativos.
  - Cobre: RF-03, RF-22
  - Onde olhar: os grupos radius e space na lista à esquerda e a coluna de valores.
  - Trecho: os grupos radius e space, com space/0_25 igual a 1 e space/-1 igual a -4.
  - Falha: se aparecer `Mode 1` no cabeçalho, o modo não foi renomeado para light; se aparecer `space/0.25`, a fração ficou com ponto no nome.
