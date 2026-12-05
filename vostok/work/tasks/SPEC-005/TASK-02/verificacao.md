### Baseline

- `git status --porcelain -- src`
- `grep '^## ' README.md` (muda): o README ganha a seção `## Figma`, entre `## Tema próprio` e `## Sobre o nome`.

### Verificação

O script lê o retrato `arquivo.json`, o `docs/figma.md` e o `README.md` e confere o título, o link do arquivo, o cabeçalho da tabela de componentes, os três passos do caminho de volta, o registro do tema escuro de acordo com `modes_ok` e a seção "Figma" do README com o link. Sai com código 1 em qualquer diferença.

```bash
verificar_1() {
node --input-type=module -e '
import { readFileSync } from "node:fs";
const a = JSON.parse(readFileSync("vostok/work/tasks/SPEC-005/figma/arquivo.json", "utf8"));
const doc = readFileSync("docs/figma.md", "utf8").split("\n");
const readme = readFileSync("README.md", "utf8").split("\n");
const secao = (linhas, titulo) => { const i = linhas.indexOf(titulo); if (i < 0) return null; const fim = linhas.findIndex((l, j) => j > i && l.startsWith("## ")); return linhas.slice(i + 1, fim < 0 ? undefined : fim); };
const link = doc.includes("Arquivo: " + a.url);
const comp = secao(doc, "## Componentes");
const tabela = comp !== null && comp.includes("| Componente | Lote | Nó no Figma | Estado |") && comp.includes("|---|---|---|---|");
const volta = secao(doc, "## Do Figma para o código");
const passos = volta === null ? 0 : volta.filter((l) => /^[123]\. /.test(l)).length;
const escuro = secao(doc, "## Tema escuro");
const esperado = a.modes_ok ? "Aceito:" : "Recusado:";
const temaOk = escuro !== null && escuro.some((l) => l.startsWith(esperado));
const fig = secao(readme, "## Figma");
const readmeOk = fig !== null && fig.some((l) => l.includes("](docs/figma.md)"));
console.log("titulo=" + (doc[0] === "# Vega no Figma" ? "ok" : "divergente"));
console.log("link_do_arquivo=" + (link ? "ok" : "divergente"));
console.log("equipe=" + a.team);
console.log("tabela_componentes=" + (tabela ? "ok" : "divergente"));
console.log("passos_caminho_de_volta=" + passos + "/3");
console.log("tema_escuro=" + (temaOk ? (a.modes_ok ? "aceito" : "recusado") + " registrado" : "divergente"));
console.log("readme_secao_figma=" + (readmeOk ? "ok" : "divergente"));
process.exit(doc[0] === "# Vega no Figma" && link && tabela && passos === 3 && temaOk && readmeOk ? 0 : 1);
'
}
# evidência: documento-figma.txt
verificar_1
```

Resultado esperado: `titulo=ok`, `link_do_arquivo=ok`, `tabela_componentes=ok`, `passos_caminho_de_volta=3/3`, `tema_escuro=aceito registrado` ou `tema_escuro=recusado registrado` (conforme `modes_ok` do retrato), `readme_secao_figma=ok` e código de saída 0.

### Evidências

- `documento-figma.txt` (automática, da verificação)
  - Título: Documento do Figma com link, mapa e caminho de volta
  - Mostra: o documento aponta para o arquivo "Vega" certo, tem a tabela de componentes, os três passos do caminho de volta e o resultado do tema escuro, e o README aponta para ele.
  - Cobre: RF-16, RF-17, RF-19, CT-01, CT-15, CT-18, CT-20
  - Onde olhar: uma linha por conferência, na ordem do documento; a linha `tema_escuro=` diz se o modo escuro foi aceito ou recusado.
  - Trecho: as linhas `titulo=ok`, `link_do_arquivo=ok`, `tabela_componentes=ok`, `passos_caminho_de_volta=3/3`, `registrado` e `readme_secao_figma=ok`.
  - Falha: se aparecer `link_do_arquivo=divergente`, o link não é o do arquivo criado; se aparecer `tema_escuro=divergente`, o documento não registra o resultado da checagem do modo escuro; se aparecer `readme_secao_figma=divergente`, o README não aponta para o documento.
  - Como: compara o documento e o README com o retrato do arquivo gravado do Figma.
- `figma-md.diff` (diff): `docs/figma.md`
  - Título: Documento novo com link, tabela e caminho de volta
  - Mostra: o texto completo do documento novo, com o link do arquivo, a tabela de componentes vazia, os três passos do caminho de volta e a seção do tema escuro.
  - Cobre: RF-16, RF-17, CT-15, CT-20
  - Trecho: as linhas `# Vega no Figma`, `## Do Figma para o código` e `## Tema escuro`.
  - Falha: se aparecer `Arquivo: <url>`, o link não foi trocado pelo do arquivo; se aparecer `<tema escuro>`, o resultado da checagem não foi registrado.
- `readme.diff` (diff): `README.md`
  - Título: README ganha a seção Figma com o link do documento
  - Mostra: a seção nova "Figma" no README, com o link para o documento do Figma.
  - Cobre: RF-19, CT-18
  - Trecho: as linhas `## Figma` e `[docs/figma.md](docs/figma.md)`.
  - Falha: se aparecer `](docs/figma)`, o link do README perdeu a extensão e fica quebrado.
