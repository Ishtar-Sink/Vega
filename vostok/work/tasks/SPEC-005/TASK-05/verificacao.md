### Baseline

- `git status --porcelain -- src`

### Verificação

O script deriva de `src/theme/tokens.ts` os 40 estilos de texto esperados (a matriz de grupos de RF-04 é a única lista literal, com a família, o peso e a altura de linha de cada grupo tirados dos tokens; o peso 400 do grupo `body` vem da própria RF-04, porque `fontWeights` não tem o peso normal) e as camadas das três sombras de `light`. Lê o retrato `estilos.json` e confere família, peso, tamanho e altura de linha de cada estilo de texto e as camadas de cada sombra, sem depender da ordem das camadas. Sai com código 1 em qualquer diferença.

```bash
verificar_1() {
node --input-type=module -e '
import { readFileSync } from "node:fs";
import { light, fonts, fontSizes, fontWeights, lineHeights } from "./src/theme/tokens.ts";
const r = JSON.parse(readFileSync("vostok/work/tasks/SPEC-005/figma/estilos.json", "utf8"));
const fam = (s) => s.split(",")[0].replace(/[^A-Za-z0-9 ]/g, "").trim();
// Matriz de grupos de SPEC-005 RF-04: família, peso e altura de linha de cada grupo.
const grupos = [
  ["display", fam(fonts.display), fontWeights.bold, lineHeights.tight],
  ["display-semibold", fam(fonts.display), fontWeights.semibold, lineHeights.tight],
  ["display-extrabold", fam(fonts.display), fontWeights.extrabold, lineHeights.tight],
  ["body", fam(fonts.body), 400, lineHeights.relaxed],
  ["body-strong", fam(fonts.body), fontWeights.semibold, lineHeights.relaxed],
];
const esp = grupos.flatMap(([g, family, weight, lineHeight]) => Object.entries(fontSizes).map(([k, size]) => ({ name: g + "/" + k, family, weight, size, lineHeight })));
const lidos = new Map(r.text.map((t) => [t.name, t]));
let faltando = 0, diferentes = 0;
for (const e of esp) {
  const t = lidos.get(e.name);
  if (!t) { faltando++; console.log("faltando: " + e.name); continue; }
  if (t.family !== e.family || t.weight !== e.weight || t.size !== e.size || typeof t.lineHeight !== "number" || Math.abs(t.lineHeight - e.lineHeight) > 0.001) { diferentes++; console.log("diferente: " + e.name + " " + JSON.stringify(t)); }
}
const sobrando = r.text.filter((t) => !esp.some((e) => e.name === t.name)).length;
const hex = (n) => n.toString(16).padStart(2, "0");
const camadas = (css) => [...css.matchAll(/(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?(?:\s+(-?[\d.]+)(?:px)?)?\s+rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/g)].map((m) => JSON.stringify({ type: "DROP_SHADOW", x: Number(m[1]), y: Number(m[2]), blur: Number(m[3]), spread: Number(m[4] ?? 0), color: "#" + hex(Number(m[5])) + hex(Number(m[6])) + hex(Number(m[7])) + hex(Math.round(Number(m[8]) * 255)) })).sort();
const norm = (l) => l.map((x) => JSON.stringify({ type: x.type, x: x.x, y: x.y, blur: x.blur, spread: x.spread, color: String(x.color).toLowerCase() })).sort();
let sombrasDif = 0;
for (const [name, css] of [["shadow-sm", light.shadowSm], ["shadow-md", light.shadowMd], ["shadow-lg", light.shadowLg]]) {
  const s = r.effect.find((x) => x.name === name);
  if (!s || JSON.stringify(norm(s.effects)) !== JSON.stringify(camadas(css))) { sombrasDif++; console.log("sombra diferente: " + name + " " + JSON.stringify(s ?? null)); }
}
console.log("estilos_texto=" + r.text.length + "/" + esp.length);
console.log("faltando=" + faltando);
console.log("diferentes=" + diferentes);
console.log("sobrando=" + sobrando);
console.log("estilos_sombra=" + r.effect.length + "/3");
console.log("sombras_diferentes=" + sombrasDif);
process.exit(faltando + diferentes + sobrando + sombrasDif === 0 && r.effect.length === 3 ? 0 : 1);
'
}
# evidência: estilos.txt
verificar_1
```

Resultado esperado: `estilos_texto=40/40`, `faltando=0`, `diferentes=0`, `sobrando=0`, `estilos_sombra=3/3`, `sombras_diferentes=0` e código de saída 0.

### Evidências

- `estilos.txt` (automática, da verificação)
  - Título: Textos e sombras do Figma iguais aos do código
  - Mostra: os 40 estilos de texto têm a fonte, o peso, o tamanho e a altura de linha do código, e as três sombras têm as mesmas camadas do tema claro.
  - Cobre: RF-04, RF-05, CT-04, CB-01
  - Onde olhar: as seis contagens no fim do log; acima delas, uma linha por estilo faltando ou diferente, quando houver.
  - Trecho: as linhas `estilos_texto=40/40`, `faltando=0`, `diferentes=0`, `sobrando=0`, `estilos_sombra=3/3` e `sombras_diferentes=0`.
  - Falha: se aparecer `faltando: display`, um estilo de título não foi criado; se aparecer `diferente: body`, um estilo de corpo tem fonte, peso ou altura de linha errada; se aparecer `sombra diferente`, uma sombra não bate com o tema claro.
  - Como: deriva os estilos esperados de `src/theme/tokens.ts` e da matriz de RF-04 e compara com o retrato gravado do Figma.
- `estilos.png` (manual): print do painel de estilos locais do arquivo "Vega", com os estilos de texto e de efeito, anexado pelo usuário.
  - Título: Estilos de texto e de sombra no painel do Figma
  - Mostra: os cinco grupos de estilos de texto, com os oito tamanhos cada, e os três estilos de sombra no painel do arquivo "Vega".
  - Cobre: RF-04, RF-05
  - Onde olhar: a barra da direita, sem nada selecionado, nas seções de texto e de efeito.
  - Trecho: os grupos display, display-semibold, display-extrabold, body e body-strong, e shadow-sm, shadow-md e shadow-lg.
  - Falha: se aparecer `Roboto`, a fonte do estilo foi trocada por uma que não é Outfit nem Inter.
