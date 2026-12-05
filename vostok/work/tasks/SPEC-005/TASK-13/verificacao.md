### Baseline

- `git status --porcelain -- src`
- `vostok spec list draft`

### Verificação

```bash
verificar_1() {
node --input-type=module -e '
import { readFileSync, existsSync } from "node:fs";
const D = process.env.FIGMA_DIR || "vostok/work/tasks/SPEC-005/figma";
const r = JSON.parse(readFileSync(D + "/caminho-de-volta.json", "utf8"));
const arq = JSON.parse(readFileSync(D + "/arquivo.json", "utf8"));
const exportados = new Set();
for (const f of ["src/index.ts", "src/prose/index.ts"])
  for (const m of readFileSync(f, "utf8").matchAll(/^export \{([^}]*)\} from/gm))
    for (const n of m[1].split(",").map((s) => s.trim())) if (/^[A-Z][a-z]/.test(n)) exportados.add(n);
const tokens = readFileSync("src/theme/tokens.ts", "utf8").toLowerCase();
const texto = r.spec_rascunho.texto;
const cita = (s) => texto.includes(s);
const palavra = (s) => new RegExp("\\b" + s + "\\b").test(texto);
const v = {};
v.link_da_copia = r.link === arq.url.replace(/\?.*$/, "") + "?node-id=" + r.copia.id.replace(":", "-") ? 1 : 0;
v.spec_em_rascunho = r.spec_rascunho.arquivo.startsWith("vostok/work/specs/draft/") && /^status: draft$/m.test(texto) ? 1 : 0;
v.spec_cita_link = cita(r.link) ? 1 : 0;
v.componentes_usados = r.componentes_usados.length;
v.componentes_fora_do_codigo = r.componentes_usados.filter((n) => !exportados.has(n)).length;
v.componentes_sem_citacao = r.componentes_usados.filter((n) => !palavra(n)).length;
for (const n of r.componentes_usados) if (!palavra(n)) console.log("sem_citacao: " + n);
v.botao_e_button = r.botao.componente === "Button" ? 1 : 0;
v.cor_fora_dos_tokens = tokens.includes(r.botao.cor_nova) ? 0 : 1;
v.spec_cita_diferenca_do_botao = palavra("Button") && cita(r.botao.cor_nova) ? 1 : 0;
v.spec_cita_elemento_solto = cita(r.elemento_solto.name) ? 1 : 0;
v.spec_cita_componente_novo = /componente novo/i.test(texto) ? 1 : 0;
v.original_diferencas = JSON.stringify(r.original_antes) === JSON.stringify(r.depois.original_depois) ? 0 : 1;
v.original_nos = r.depois.original_depois.length;
v.copia_restante = r.depois.copia_existe ? 1 : 0;
v.spec_restante = existsSync(r.spec_rascunho.arquivo) ? 1 : 0;
for (const [k, x] of Object.entries(v)) console.log(k + "=" + x);
const ok = v.link_da_copia && v.spec_em_rascunho && v.spec_cita_link && v.componentes_usados > 0 && !v.componentes_fora_do_codigo && !v.componentes_sem_citacao
  && v.botao_e_button && v.cor_fora_dos_tokens && v.spec_cita_diferenca_do_botao && v.spec_cita_elemento_solto && v.spec_cita_componente_novo
  && !v.original_diferencas && v.original_nos > 0 && !v.copia_restante && !v.spec_restante;
process.exit(ok ? 0 : 1);
'
}
# evidência: caminho-de-volta.txt
verificar_1
```

Resultado esperado: código 0, com `link_da_copia=1`, `spec_em_rascunho=1`, `spec_cita_link=1`, `componentes_fora_do_codigo=0`, `componentes_sem_citacao=0`, `cor_fora_dos_tokens=1`, `spec_cita_diferenca_do_botao=1`, `spec_cita_elemento_solto=1`, `spec_cita_componente_novo=1`, `original_diferencas=0`, `copia_restante=0` e `spec_restante=0`.

### Evidências

- `caminho-de-volta.txt` (automática, da verificação)
  - Título: Desenho alterado no Figma vira spec em rascunho
  - Mostra: a cópia alterada do formulário gerou uma spec em rascunho com o link, os componentes usados, a cor nova do botão e o retângulo solto como componente novo; o frame original ficou igual e a cópia e a spec foram apagadas.
  - Cobre: RF-18, CT-16, CB-03
  - Onde olhar: as linhas `spec_cita_*` no meio do log e `original_diferencas`, `copia_restante` e `spec_restante` no fim.
  - Trecho: as linhas `spec_cita_link=1`, `componentes_sem_citacao=0`, `spec_cita_diferenca_do_botao=1`, `spec_cita_elemento_solto=1`, `spec_cita_componente_novo=1`, `original_diferencas=0`, `copia_restante=0` e `spec_restante=0`.
  - Falha: se aparecer `spec_cita_link=0`, a spec não cita o link; se aparecer `componentes_sem_citacao=1`, faltou um componente usado na spec; se aparecer `spec_cita_elemento_solto=0` ou `spec_cita_componente_novo=0`, o elemento solto não virou candidato a componente novo; se aparecer `original_diferencas=1`, o frame original mudou; se aparecer `copia_restante=1` ou `spec_restante=1`, a limpeza do teste não foi feita.
  - Como: script Node que lê o retrato `caminho-de-volta.json` e compara com os exports de `src/index.ts` e com as cores de `tokens.ts`.
- `copia-alterada.png` (manual): print da cópia do frame de formulário, tirado com `get_screenshot` no passo 4 antes de apagá-la, com o botão em magenta e o retângulo "Selo promocional".
  - Título: Cópia do formulário com o botão alterado e o selo solto
  - Mostra: a cópia do formulário no Figma com o botão trocado à mão para magenta e um retângulo amarelo sem componente, o desenho que o teste enviou pelo caminho de volta.
  - Cobre: CT-16, CB-03
  - Onde olhar: o botão em magenta e o retângulo amarelo no fim do formulário.
  - Trecho: o botão em magenta e o retângulo "Selo promocional" aparecem na cópia.
  - Falha: se aparecer o botão com a cor original, a alteração à mão não foi aplicada na cópia.
