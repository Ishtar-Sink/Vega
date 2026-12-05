### Baseline

- `git status --porcelain -- src`

### Verificação

O script lê o retrato `arquivo.json` e confere a equipe, o link do arquivo (a chave na URL e o nome "Vega" devolvido pelo Figma na criação), a checagem de modos, a coleção de variáveis "Vega" (id gravado e modos `light`, mais `dark` só com `modes_ok`), a divisão das páginas (a padrão, ou a de FA-03 quando `pages_max` não é nulo) e as cinco seções vazias da página "Produtos". Sai com código 1 em qualquer diferença.

```bash
verificar_arquivo() {
node --input-type=module -e '
import { readFileSync } from "node:fs";
const a = JSON.parse(readFileSync("vostok/work/tasks/SPEC-005/figma/arquivo.json", "utf8"));
const EQUIPE = "Victor Batalha" + String.fromCharCode(39) + "s team";
// Produtos da tabela de nomes de Ishtar-Sink/.github docs/identidade-ecossistema.md, sem a Vega (SPEC-005 RF-15).
const produtos = ["Nebula", "Atria", "Flare", "Translunar", "Synestia"];
// Páginas da divisão padrão e da divisão de FA-03 (SPEC-005, fluxo principal passo 2).
const quatro = ["Fundamentos", "Componentes", "Telas de exemplo", "Produtos"];
const tres = ["Fundamentos e componentes", "Telas de exemplo", "Produtos"];
const m = /^https:\/\/(www\.)?figma\.com\/design\/([A-Za-z0-9]+)/.exec(a.url ?? "");
const link = m !== null && m[2] === a.fileKey && a.name === "Vega";
const modos = (a.modes ?? []).map((m) => m.name);
const colecao = typeof a.collection_id === "string" && a.collection_id.length > 0;
const modosOk = JSON.stringify(modos) === JSON.stringify(a.modes_ok === true ? ["light", "dark"] : ["light"]) && (a.modes ?? []).every((m) => typeof m.modeId === "string");
const nomes = (a.pages ?? []).map((p) => p.name);
const esperadas = a.pages_max === null || a.pages_max >= 4 ? quatro : tres;
const paginas = JSON.stringify(nomes) === JSON.stringify(esperadas);
const lidos = new Map((a.produtos ?? []).map((p) => [p.name, p]));
const faltando = produtos.filter((n) => !lidos.has(n));
const cheias = produtos.filter((n) => lidos.has(n) && lidos.get(n).children !== 0);
for (const n of faltando) console.log("produto faltando: " + n);
for (const n of cheias) console.log("secao nao vazia: " + n);
console.log("equipe=" + (a.team === EQUIPE ? "ok" : "divergente"));
console.log("link=" + (link ? "ok" : "divergente"));
console.log("modos_checados=" + (typeof a.modes_ok === "boolean" ? "sim" : "nao"));
console.log("colecao=" + (colecao ? "ok" : "divergente"));
console.log("modos=" + (modosOk ? "ok" : "divergente") + " (" + modos.join(", ") + ")");
console.log("paginas=" + (paginas ? "ok" : "divergente") + " (" + nomes.join(", ") + ")");
console.log("produtos=" + (produtos.length - faltando.length) + "/" + produtos.length);
console.log("faltando=" + faltando.length);
console.log("secoes_nao_vazias=" + cheias.length);
const ok = a.team === EQUIPE && link && typeof a.modes_ok === "boolean" && colecao && modosOk && paginas && faltando.length === 0 && cheias.length === 0;
process.exit(ok ? 0 : 1);
'
}
# evidência: arquivo-figma.txt
verificar_arquivo
```

Resultado esperado: `equipe=ok`, `link=ok`, `modos_checados=sim`, `colecao=ok`, `modos=ok (light, dark)` (com `modes_ok` `true`) ou `modos=ok (light)` (com `false`), `paginas=ok (...)`, `produtos=5/5`, `faltando=0`, `secoes_nao_vazias=0` e código de saída 0.

### Evidências

- `arquivo-figma.txt` (automática, da verificação)
  - Título: Arquivo Vega criado na equipe, com páginas e produtos
  - Mostra: o arquivo "Vega" existe na equipe Free, com a coleção de variáveis "Vega" e os modos que o plano aceitou, as páginas da divisão escolhida e uma seção vazia para cada produto.
  - Cobre: RF-01, RF-15, CT-11
  - Onde olhar: as linhas `equipe=`, `link=` e `paginas=` no começo do log e as contagens de produtos no fim.
  - Trecho: as linhas `equipe=ok`, `link=ok`, `modos_checados=sim`, `colecao=ok`, `produtos=5/5`, `faltando=0` e `secoes_nao_vazias=0`.
  - Falha: se aparecer `produto faltando`, uma seção da página "Produtos" não foi criada; se aparecer `paginas=divergente`, a divisão das páginas não segue o limite do plano; se aparecer `equipe=divergente`, o arquivo foi criado fora da equipe Free; se aparecer `modos=divergente`, a coleção "Vega" não tem os modos que a checagem do plano indicou; se aparecer `colecao=divergente`, a coleção "Vega" não foi criada ou está duplicada.
  - Como: lê o retrato do arquivo gravado do Figma e compara com a equipe, as páginas e os produtos esperados.
- `produtos.png` (manual): print da página "Produtos" no Figma, tirado com `get_screenshot` e anexado, ou anexado pelo usuário.
  - Título: Página Produtos com uma seção vazia por produto
  - Mostra: a página "Produtos" do arquivo "Vega" com as seções vazias Nebula, Atria, Flare, Translunar e Synestia.
  - Cobre: RF-15, CT-11
  - Onde olhar: os rótulos no topo de cada seção.
  - Trecho: os cinco rótulos de seção na imagem, um por produto.
  - Falha: se aparecer `Vega` como seção, o produto da própria biblioteca entrou por engano; se faltar um dos cinco rótulos, a seção não foi criada.
