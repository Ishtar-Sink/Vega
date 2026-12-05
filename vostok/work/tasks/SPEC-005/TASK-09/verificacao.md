### Baseline

- `git status --porcelain -- src`

### Verificação

```bash
verificar_1() {
node --input-type=module -e '
import fs from "node:fs";
const t = JSON.parse(fs.readFileSync("vostok/work/tasks/SPEC-005/figma/telas.json", "utf8"));
const exportados = fs.readFileSync("src/index.ts", "utf8");
const MINIMOS = { "Formulário": ["PageHeader", "TextField", "SelectField", "TextAreaField", "RadioGroup", "SegmentedField", "Checkbox", "Switch", "Button"], "Listagem": ["PageHeader", "Toolbar", "Tabs", "Card", "Badge", "MenuButton", "Button"] };
const n = { pagina_errada: 0, telas_faltando: 0, componentes_faltando: 0, instancias_fora_do_codigo: 0, instancias_de_fora_do_arquivo: 0, soltos: 0, unbound: 0 };
let instancias = 0;
if (t.page?.name !== "Telas de exemplo") { n.pagina_errada++; console.log("pagina_errada " + t.page?.name); }
for (const nome of Object.keys(MINIMOS)) {
  const tela = (t.telas ?? []).find((x) => x.name === nome);
  if (!tela || tela.instancias.length === 0) { n.telas_faltando++; console.log("tela_faltando " + nome); continue; }
  for (const i of tela.instancias) {
    instancias++;
    if (!i.componente || !new RegExp("export \\{[^}]*\\b" + i.componente + "\\b").test(exportados)) { n.instancias_fora_do_codigo++; console.log("fora_do_codigo " + nome + " " + i.name + " " + i.componente); }
    if (i.remoto !== false) { n.instancias_de_fora_do_arquivo++; console.log("de_fora_do_arquivo " + nome + " " + i.name); }
  }
  for (const m of MINIMOS[nome]) if (!tela.instancias.some((i) => i.componente === m)) { n.componentes_faltando++; console.log("componente_faltando " + nome + " " + m); }
  for (const s of tela.soltos) { n.soltos++; console.log("solto " + nome + " " + s.type + " " + s.name); }
  n.unbound += tela.unbound ?? 0;
  console.log("tela " + nome + " componentes=" + [...new Set(tela.instancias.map((i) => i.componente))].sort().join(","));
}
console.log("instancias=" + instancias);
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: telas-de-exemplo.txt
verificar_1
test -z "$(git status --porcelain -- src)" && echo src_inalterado=sim
```

Resultado esperado: código 0, com as linhas `tela Formulário componentes=...` e `tela Listagem componentes=...`, `pagina_errada=0`, `telas_faltando=0`, `componentes_faltando=0`, `instancias_fora_do_codigo=0`, `instancias_de_fora_do_arquivo=0`, `soltos=0`, `unbound=0` e `src_inalterado=sim`.

### Evidências

- `telas-de-exemplo.txt` (automática, da verificação)
  - Título: Telas de exemplo montadas só com componentes do arquivo
  - Mostra: a tela de formulário e a de listagem existem na página "Telas de exemplo" e cada elemento delas é uma instância de um componente da Vega do próprio arquivo, sem texto ou forma solta.
  - Cobre: RF-14, CT-10
  - Onde olhar: as duas linhas `tela ... componentes=...`, com os componentes usados, e as contagens no fim do log.
  - Trecho: `telas_faltando=0`, `componentes_faltando=0`, `soltos=0` e `instancias_de_fora_do_arquivo=0`.
  - Falha: se aparecer `tela_faltando`, uma das telas não existe; se aparecer `soltos=1`, há um elemento que não é instância; se aparecer `instancias_fora_do_codigo=1`, a tela usa um componente que não é da Vega.
  - Como: lê o retrato da página gravado do Figma e confere cada instância contra os exports de `src/index.ts`.
- `telas-de-exemplo.png` (manual): print da página "Telas de exemplo" do arquivo "Vega", com os frames `Formulário` e `Listagem`, tirado com `get_screenshot` e anexado pelo usuário ou pelo agente.
  - Título: Formulário e listagem desenhados com a Vega
  - Mostra: uma tela de formulário de cadastro e uma tela de listagem de projetos, montadas com os componentes da biblioteca.
  - Cobre: RF-14, CT-10
  - Onde olhar: à esquerda, o `Formulário` com os campos e os botões "Cancelar" e "Salvar"; à direita, a `Listagem` com as abas e os três itens com selo.
  - Trecho: os frames `Formulário` e `Listagem`.
  - Falha: uma tela vazia, com texto cortado ou com elementos sobrepostos.
