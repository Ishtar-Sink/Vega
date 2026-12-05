### Baseline

- `git status --porcelain -- src`

### Verificação

O script deriva de `src/theme/tokens.ts` a lista esperada das 56 variáveis de cor (as chaves de `light` sem as sombras, as paradas de `gradients` e de `itemPalette`), lê o retrato `variaveis-cor.json` e confere nome, tipo e valor no modo "light" e, se o modo "dark" existir, o valor de `dark` (ou o do claro, nas de gradiente e paleta). Confere também que o número de modos segue o `modes_ok` do retrato do arquivo e que nenhuma sombra virou variável. Sai com código 1 em qualquer diferença.

```bash
verificar_1() {
node --input-type=module -e '
import { readFileSync } from "node:fs";
import { light, dark, gradients, itemPalette } from "./src/theme/tokens.ts";
const dir = "vostok/work/tasks/SPEC-005/figma/";
const r = JSON.parse(readFileSync(dir + "variaveis-cor.json", "utf8"));
const a = JSON.parse(readFileSync(dir + "arquivo.json", "utf8"));
const k = (s) => s.replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();
const esp = new Map();
for (const [c, v] of Object.entries(light)) if (!c.startsWith("shadow")) esp.set("color/" + k(c), [v, dark[c]]);
for (const [g, [s, e]] of Object.entries(gradients)) { esp.set("gradient/" + g + "-start", [s, s]); esp.set("gradient/" + g + "-end", [e, e]); }
itemPalette.forEach(([s, e], i) => { esp.set("item-palette/" + (i + 1) + "-start", [s, s]); esp.set("item-palette/" + (i + 1) + "-end", [e, e]); });
const modos = r.modes.map((m) => m.name);
const temDark = modos.includes("dark");
const lidas = new Map(r.variables.map((v) => [v.name, v]));
const low = (x) => String(x).toLowerCase();
let faltando = 0, diferentes = 0, difDark = 0;
for (const [n, [cl, cd]] of esp) {
  const v = lidas.get(n);
  if (!v) { faltando++; console.log("faltando: " + n); continue; }
  if (v.type !== "COLOR" || low(v.valuesByMode.light) !== low(cl)) { diferentes++; console.log("diferente: " + n + " " + v.valuesByMode.light + " esperado " + low(cl)); }
  if (temDark && low(v.valuesByMode.dark) !== low(cd)) { difDark++; console.log("diferente no dark: " + n + " " + v.valuesByMode.dark + " esperado " + low(cd)); }
}
const sobrando = [...lidas.keys()].filter((n) => !esp.has(n));
for (const n of sobrando) console.log("sobrando: " + n);
const sombras = [...lidas.keys()].filter((n) => n.includes("shadow")).length;
const conforme = a.modes_ok ? temDark && modos.length === 2 : modos.length === 1;
console.log("colecao=" + r.collection);
console.log("modo_light=" + (modos.includes("light") ? "sim" : "nao"));
console.log("modo_dark=" + (temDark ? "sim" : "nao"));
console.log("modo_conforme_plano=" + (conforme ? "ok" : "divergente"));
console.log("total=" + esp.size);
console.log("faltando=" + faltando);
console.log("diferentes=" + diferentes);
console.log("diferentes_dark=" + difDark);
console.log("sobrando=" + sobrando.length);
console.log("sombras_como_variavel=" + sombras);
const ok = r.collection === "Vega" && modos.includes("light") && conforme && faltando + diferentes + difDark + sobrando.length + sombras === 0;
process.exit(ok ? 0 : 1);
'
}
# evidência: variaveis-cor.txt
verificar_1
```

Resultado esperado: `colecao=Vega`, `modo_light=sim`, `modo_dark=sim` (com `modes_ok` `true`) ou `modo_dark=nao` (com `false`), `modo_conforme_plano=ok`, `total=56`, `faltando=0`, `diferentes=0`, `diferentes_dark=0`, `sobrando=0`, `sombras_como_variavel=0` e código de saída 0.

### Evidências

- `variaveis-cor.txt` (automática, da verificação)
  - Título: Cores do Figma iguais às do código, sem diferença
  - Mostra: cada cor do tema, de gradiente e da paleta de itens existe no Figma com o mesmo valor do código, e o tema escuro segue o que o plano aceitou.
  - Cobre: RF-02, RF-20, RF-21, CT-02, CT-19, CT-20, CB-01
  - Onde olhar: as contagens no fim do log; acima delas, uma linha por variável faltando ou diferente, quando houver.
  - Trecho: as linhas `colecao=Vega`, `modo_conforme_plano=ok`, `total=56`, `faltando=0`, `diferentes=0`, `diferentes_dark=0`, `sobrando=0` e `sombras_como_variavel=0`.
  - Falha: se aparecer `faltando=1`, `faltando=2` ou mais, uma cor do código não está no Figma; se aparecer `diferente no dark`, o modo escuro tem um valor diferente do tema escuro do código; se aparecer `modo_conforme_plano=divergente`, a coleção tem o modo escuro sem o plano aceitar, ou não o tem com o plano aceitando.
  - Como: deriva a lista esperada de `src/theme/tokens.ts` e compara com o retrato das variáveis gravado do Figma.
- `variaveis-cor.png` (manual): print da janela de variáveis locais do arquivo "Vega", com a coleção "Vega" e as colunas dos modos, anexado pelo usuário.
  - Título: Coleção Vega com as cores no Figma
  - Mostra: a coleção "Vega" no Figma com os grupos de cor, gradiente e paleta de itens, e a coluna do modo escuro quando o plano aceitou.
  - Cobre: RF-02, RF-20, RF-21
  - Onde olhar: a lista de grupos à esquerda e as colunas dos modos no topo da tabela.
  - Trecho: os grupos color, gradient e item-palette na lista de grupos.
  - Falha: se aparecer `shadow` entre as variáveis, uma sombra virou variável em vez de estilo de efeito.
