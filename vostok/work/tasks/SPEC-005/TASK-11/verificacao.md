### Baseline

- `git status --porcelain -- src`
- `grep '^## ' docs/figma.md`
- `grep -c '^| ' docs/figma.md` (muda): o lote 3 acrescenta 21 linhas na tabela "Componentes".

### Verificação

```bash
verificar_1() {
node --input-type=module -e '
import fs from "node:fs";
const LOTE = "3";
const RETRATO = "vostok/work/tasks/SPEC-005/figma/componentes-lote3.json";
const S = ["default", "hover", "focus", "disabled"];
const TONS = ["default", "primary", "accent", "success", "warning", "danger", "info"];
const ESPERADO = {
  EmptyState: { pasta: "empty-state", tipos: ["src/empty-state/empty-state.tsx", "interface EmptyStateProps"], eixos: {} },
  ErrorState: { pasta: "error-state", tipos: ["src/error-state/error-state.tsx", "interface ErrorStateProps"], eixos: {} },
  LoadingState: { pasta: "loading-state", tipos: ["src/loading-state/loading-state.tsx", "interface LoadingStateProps"], eixos: {} },
  Skeleton: { pasta: "loading-state", tipos: ["src/loading-state/loading-state.tsx", "interface SkeletonProps"], eixos: {} },
  ProgressBar: { pasta: "progress-bar", tipos: ["src/progress-bar/progress-bar.tsx", "interface ProgressBarProps"], eixos: {} },
  Disclosure: { pasta: "disclosure", tipos: ["src/disclosure/disclosure.types.ts", "interface DisclosureProps"], eixos: { tone: ["default", "accent", "warning", "info"], state: S }, uniao: { tone: ["src/disclosure/disclosure.types.ts", "type DisclosureTone ="] } },
  Accordion: { pasta: "disclosure", tipos: ["src/disclosure/disclosure.types.ts", "interface AccordionProps"], eixos: { state: S } },
  BottomSheet: { pasta: "bottom-sheet", tipos: ["src/bottom-sheet/bottom-sheet.types.ts", "interface BottomSheetProps"], eixos: {} },
  AppShell: { pasta: "app-shell", tipos: ["src/app-shell/app-shell.types.ts", "interface AppShellProps"], eixos: {} },
  Topbar: { pasta: "app-shell", tipos: ["src/app-shell/topbar.types.ts", "interface TopbarProps"], eixos: {} },
  Sidebar: { pasta: "app-shell", tipos: ["src/app-shell/sidebar.types.ts", "interface SidebarProps"], eixos: {} },
  BottomNav: { pasta: "app-shell", tipos: ["src/app-shell/bottom-nav.types.ts", "interface BottomNavProps"], eixos: {} },
  FocusHeader: { pasta: "focus-header", tipos: ["src/focus-header/focus-header.types.ts", "interface FocusHeaderProps"], eixos: {} },
  FormGrid: { pasta: "form-layout", tipos: ["src/form-layout/form-layout.tsx", "type FormGridProps"], eixos: {} },
  FormActions: { pasta: "form-layout", tipos: ["src/form-layout/form-layout.tsx", "interface FormActionsProps"], eixos: { state: ["default", "loading"] }, props: [["src/form-layout/form-layout.tsx", "loading?: boolean", true]] },
  CardLink: { pasta: "card-link", tipos: ["src/card-link/card-link.types.ts", "interface CardLinkProps"], eixos: { tone: TONS, state: S }, uniao: { tone: ["src/card/card.tsx", "type CardTone ="] } },
  CardButton: { pasta: "card-link", tipos: ["src/card-link/card-link.types.ts", "interface CardButtonProps"], eixos: { tone: TONS, state: S }, uniao: { tone: ["src/card/card.tsx", "type CardTone ="] } },
  ViewSwitcher: { pasta: "view-switcher", tipos: ["src/view-switcher/view-switcher.tsx", "interface ViewSwitcherProps"], eixos: { state: S } },
  BrandLogo: { pasta: "brand-logo", tipos: ["src/brand-logo/brand-logo.tsx", "interface BrandLogoProps"], eixos: {} },
  ItemSwatch: { pasta: "item-swatch", tipos: ["src/item-swatch/item-swatch.tsx", "interface ItemSwatchProps"], eixos: {} },
  Prose: { pasta: "prose", tipos: ["src/prose/prose.types.ts", "interface ProseProps"], eixos: { size: ["base", "reading"] }, uniao: { size: ["src/prose/prose.types.ts", "type ProseSize ="] } },
};
const ler = (f) => fs.readFileSync(f, "utf8");
const bloco = ([f, m]) => { const t = ler(f); const i = t.indexOf(m); if (i < 0) return null; return t.slice(i, t.indexOf("\n}", i)); };
const uniao = ([f, m]) => { const t = ler(f); const i = t.indexOf(m); if (i < 0) return []; return [...t.slice(i, t.indexOf(";", i)).matchAll(/\x27([^\x27]+)\x27/g)].map((x) => x[1]); };
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const exportados = ler("src/index.ts") + ler("src/prose/index.ts");
const retrato = JSON.parse(ler(RETRATO));
const mapa = new Map(ler("docs/figma.md").split("\n").filter((l) => l.startsWith("| ")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim().replaceAll("`", ""))).map((c) => [c[0], c]));
const n = { codigo_divergente: 0, faltando: 0, tipo_errado: 0, eixos_diferentes: 0, variantes_faltando: 0, variantes_extras: 0, descricao_diferente: 0, unbound: 0, mapa_faltando: 0 };
let total = 0;
for (const [nome, e] of Object.entries(ESPERADO)) {
  const b = bloco(e.tipos);
  const achados = b ? [...new Set([...b.matchAll(/^\s+(variant|tone|size)\??:/gm)].map((x) => x[1]))] : null;
  const uniaoEsperada = Object.keys(e.uniao ?? {}).filter((k) => ["variant", "tone", "size"].includes(k));
  let ok = achados !== null && igual(achados, uniaoEsperada) && new RegExp("export \\{[^}]*\\b" + nome + "\\b").test(exportados);
  for (const [eixo, fonte] of Object.entries(e.uniao ?? {})) ok = ok && igual(uniao(fonte), e.eixos[eixo]);
  for (const [f, trecho, presente] of e.props ?? []) ok = ok && ler(f).includes(trecho) === presente;
  if (!ok) { n.codigo_divergente++; console.log("codigo_divergente " + nome); }
  const c = retrato.find((x) => x.name === nome);
  if (!c) { n.faltando++; console.log("faltando " + nome); continue; }
  const eixos = Object.keys(e.eixos);
  if (c.type !== (eixos.length ? "COMPONENT_SET" : "COMPONENT")) { n.tipo_errado++; console.log("tipo_errado " + nome); }
  const ax = c.variantAxes ?? {};
  if (!igual(Object.keys(ax), eixos) || eixos.some((k) => !igual(ax[k] ?? [], e.eixos[k]))) { n.eixos_diferentes++; console.log("eixos_diferentes " + nome); }
  const combos = eixos.reduce((acc, k) => acc.flatMap((p) => e.eixos[k].map((v) => ({ ...p, [k]: v }))), [{}]);
  const chave = (o) => eixos.map((k) => k + "=" + o[k]).join(", ");
  const esperadas = eixos.length ? combos.map(chave) : [];
  const reais = (c.variants ?? []).map((v) => chave(Object.fromEntries(v.split(",").map((p) => p.trim().split("=")))));
  for (const v of esperadas) if (!reais.includes(v)) { n.variantes_faltando++; console.log("variante_faltando " + nome + " " + v); }
  for (const v of reais) if (!esperadas.includes(v)) { n.variantes_extras++; console.log("variante_extra " + nome + " " + v); }
  total += reais.length;
  const pacote = nome === "Prose" ? "@ishtar-sink/vega/prose" : "@ishtar-sink/vega";
  if ((c.description ?? "").trim() !== pacote + " · " + nome + "\nsrc/" + e.pasta + "/") { n.descricao_diferente++; console.log("descricao_diferente " + nome); }
  n.unbound += c.unbound ?? 0;
  const linha = mapa.get(nome);
  if (!linha || linha[1] !== LOTE || linha[2] !== c.id || linha[3] !== "em dia") { n.mapa_faltando++; console.log("mapa_faltando " + nome); }
}
console.log("componentes=" + Object.keys(ESPERADO).length);
console.log("variantes_total=" + total);
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: componentes-lote3.txt
verificar_1
test -z "$(git status --porcelain -- src)" && echo src_inalterado=sim
```

Resultado esperado: código 0, com `componentes=21`, `variantes_total=84`, `codigo_divergente=0`, `faltando=0`, `tipo_errado=0`, `eixos_diferentes=0`, `variantes_faltando=0`, `variantes_extras=0`, `descricao_diferente=0`, `unbound=0`, `mapa_faltando=0` e `src_inalterado=sim`.

### Evidências

- `componentes-lote3.txt` (automática, da verificação)
  - Título: Lote 3 no Figma com variantes, estados e sem valor solto
  - Mostra: os 21 componentes do lote 3 estão no Figma, com as variantes de tom, tamanho e estado, a descrição certa, tudo ligado a variáveis e estilos, e uma linha no mapa.
  - Cobre: RF-08, RF-10, RF-11, RF-12, RF-13, CT-07, CT-13
  - Onde olhar: no fim do log, as linhas de contagem; antes delas, uma linha por diferença achada.
  - Trecho: `componentes=21`, `variantes_total=84`, `faltando=0` e `unbound=0`.
  - Falha: se aparecer `variante_faltando`, falta uma combinação de eixos; se aparecer `descricao_diferente=1`, uma descrição não segue o formato; se aparecer `mapa_faltando=1`, falta a linha do componente no mapa; se aparecer `codigo_divergente=1`, o código mudou depois do detalhamento.
  - Como: compara o retrato lido do Figma com os eixos levantados no código, confere as uniões de tipos em `src/` e lê o mapa em `docs/figma.md`.
- `lote3-figma.png` (manual): print da seção `Lote 3` da página de componentes do arquivo "Vega", tirado com `get_screenshot` (node-id da seção) e anexado pelo usuário ou pelo agente.
  - Título: Componentes do lote 3 desenhados como no código
  - Mostra: os 21 componentes do lote 3, com as variantes de tom, tamanho e estado.
  - Cobre: RF-08, RF-10, RF-11, CT-13
  - Onde olhar: na seção `Lote 3`, os conjuntos CardLink e CardButton em grade de sete tons por quatro estados, o Disclosure em quatro tons por quatro estados e o Prose nos tamanhos `base` e `reading`.
  - Trecho: os componentes `EmptyState`, `AppShell`, `FormActions`, `CardLink`, `BrandLogo`, `ItemSwatch` e `Prose`.
  - Falha: um conjunto com menos colunas de estado que a tabela da tarefa, ou um componente desenhado sem os ícones e componentes internos.
