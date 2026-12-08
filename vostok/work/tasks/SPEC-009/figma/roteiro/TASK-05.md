# TASK-05: Slot do menu lateral e Sidebar do Figma

Parte do Figma da TASK-05, movida para o lote da TASK-14 por decisão do usuário (conector do Figma no limite, sem data de volta). O código da TASK-05 já está feito. O `SlotPlaceholder` criado aqui é reutilizado pela TASK-14, pela TASK-15 e pela TASK-17.

## Ler

- `docs/figma.md` (seção `## Componentes`) e `docs/figma-retrato.json`
- `vostok/work/.archive/SPEC-007/tasks/TASK-07/execucao.md` (passos 11 a 15: leitura do Figma, assinatura, mapa e retrato, que esta tarefa estende)
- Memória KNW-002 (`vostok memory search knowledge figma`): raio 5 do `combineAsVariants` e leitura de páginas no conector.

## Mudar

- `docs/figma.md` (alterar): linhas `SlotPlaceholder` e `Sidebar/Item` (lote 6) e a linha `Sidebar` em dia (RF-21).
- `docs/figma-retrato.json` (alterar): entradas `SlotPlaceholder` e `Sidebar/Item`, e assinaturas novas de `Sidebar` e `AppShell` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/slot-placeholder.json` (criar): leitura de volta do `SlotPlaceholder` (RF-21).
- `vostok/work/tasks/SPEC-009/figma/sidebar-item.json` (criar): leitura de volta do `Sidebar/Item` (RF-15).
- `vostok/work/tasks/SPEC-009/figma/sidebar.json` (criar): leitura de volta da `Sidebar`, com a instância de teste do CT-15 e do CT-26 (RF-15, RF-26).
- `vostok/work/tasks/SPEC-009/figma/app-shell.json` (criar): leitura de volta do `AppShell`, que contém uma instância da `Sidebar` e muda de assinatura (RF-21).

## Passos

6. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1` ("Fundamentos e componentes"), aberta com `await figma.setCurrentPageAsync(pagina)` (o `loadAllPagesAsync` não funciona no conector, KNW-002). Leia a `Sidebar` `33:294` (COMPONENT 240 × 560, auto-layout vertical com `brand` `33:295`, `nav` `33:297` com três `link` e `footer` `33:312` com o texto `Configurações`) e anote: preenchimentos, estilos de texto e variáveis ligadas do `link` que tem o preenchimento ligado a `color/primary-soft` (o atual) e de um `link` sem preenchimento (não atual), e do `badge` `33:310`. Confira: a `Sidebar` existe e não é um `COMPONENT_SET`; a seção `Lote 3` (`32:193`) tem a região livre à direita da `Sidebar` (x de 400 a 1760, y de 2313 a 2873, em coordenadas da seção); se a `Sidebar` ou a seção não existirem, **pare** e avise.

7. Figma, seção `Lote 3` (criar o `SlotPlaceholder`): um `COMPONENT` chamado `SlotPlaceholder`, na posição (400, 2313) da seção, com auto-layout horizontal, alinhamento central nos dois eixos, largura fixa 200 e altura abraçando o conteúdo, `padding` nos quatro lados ligado a `space/3`, sem preenchimento, traço de largura 1 ligado a `color/border-strong` com `dashPattern = [4, 4]`, e os quatro cantos ligados a `radius/md`. Dentro, um `TEXT` chamado `label` com o texto `Slot`, estilo `body/xs` e preenchimento ligado a `color/text-muted`, ligado à propriedade de texto `label` (padrão `Slot`) criada com `addComponentProperty('label', 'TEXT', 'Slot')`. Descrição em duas linhas: `@ishtar-sink/vega · SlotPlaceholder` e `só no Figma`. Este é o espaço reservado único dos slots (instance swap) do arquivo: a TASK-14, a TASK-15 e a TASK-17 o reutilizam pelo nome. Confira: `get_metadata` da seção lista `SlotPlaceholder`.

8. Figma, seção `Lote 3` (criar o conjunto `Sidebar/Item`): duas variantes `current=false` e `current=true`, cada uma um `COMPONENT` com o mesmo auto-layout, tamanho, `padding`, espaçamento, raio e estilos do `link` lido no passo 6 (a de `current=true` com o preenchimento, a cor do texto e o estilo de texto do link atual; a de `current=false`, com os do link não atual). Filhos, na ordem: uma instância de `HomeIcon` (`13:21`) chamada `icon`, um `TEXT` `label` com `Início` e preenchendo a largura (`layoutGrow = 1`), e um `FRAME` `badge` igual ao `33:310`, com o `TEXT` `count` de texto `3`. Junte com `figma.combineAsVariants`, dê o nome `Sidebar/Item`, zere o raio do conjunto (`cornerRadius = 0`, KNW-002), posicione o conjunto em (400, 2313) da seção e desloque o `SlotPlaceholder` para logo abaixo dele, 80 abaixo da base do conjunto. Propriedades no conjunto: `label` (TEXT, `Início`, ligada ao `characters` de `label`), `icon` (INSTANCE_SWAP, padrão `13:21`, valores preferidos: todos os componentes da seção `Ícones` `13:2`, ligada ao `mainComponent` de `icon`), `showIcon` (BOOLEAN, `true`, ligada ao `visible` de `icon`), `badge` (BOOLEAN, `false`, ligada ao `visible` de `badge`) e `badgeText` (TEXT, `3`, ligada ao `characters` de `count`). Descrição: `@ishtar-sink/vega · Sidebar (item)` e `src/app-shell/`, em duas linhas. Confira: `get_metadata` da seção lista `Sidebar/Item` com 2 filhos.

9. Figma, `Sidebar` `33:294` (alterar no mesmo nó, sem recriar, para as instâncias do `AppShell` seguirem ligadas): mantenha o tamanho 240 × 560 fixo, o auto-layout, o `brand` e o texto `brandName`. Faça, nesta ordem:
   - `brand`: ligue o `characters` de `brandName` à propriedade nova `brand` (TEXT, `Vega`).
   - `nav`: apague os três `link` e ponha 8 instâncias de `Sidebar/Item` (`current=false`), chamadas `item 1` a `item 8`, cada uma com `isExposedInstance = true` e largura `FILL`. Textos e ícones: `Início` (`HomeIcon` `13:21`, com `current=true`), `Biblioteca` (`BookOpenIcon` `13:40`), `Coleções` (`LayersIcon` `13:62`, com `badge` ligado e `badgeText` `3`), `Agenda` (`CalendarIcon` `13:692`), `Equipe` (`UsersIcon` `13:109`), `Item 6` (`ListIcon` `13:763`), `Item 7` (`GridIcon` `13:771`), `Item 8` (`SettingsIcon` `13:548`). Cada `item N` tem o `visible` ligado à propriedade BOOLEAN `itemN` (`item1` a `item5` com padrão `true`; `item6` a `item8`, `false`). A `nav` passa a abraçar a altura (`layoutGrow = 0`, `primaryAxisSizingMode = 'AUTO'`).
   - Slot: logo depois da `nav`, uma instância do `SlotPlaceholder` chamada `children`, largura `FILL`, com o `visible` ligado à propriedade BOOLEAN `children` (`false`) e o `mainComponent` ligado à propriedade INSTANCE_SWAP `childrenSlot` (padrão: o `SlotPlaceholder`; valores preferidos: o `SlotPlaceholder`).
   - Espaçador: depois do slot, um `FRAME` `spacer` sem preenchimento, sem traço, sem auto-layout, largura `FILL` e `layoutGrow = 1`, que empurra o rodapé para o fim, como o `flex: 1` do código.
   - `footer`: apague o texto `footerText`; o `footer` passa a ter auto-layout vertical com espaçamento ligado a `space/1`, mantendo o `padding` de cima e o traço de cima atuais, e 3 instâncias de `Sidebar/Item` (`current=false`, `isExposedInstance = true`, largura `FILL`) chamadas `footer 1` a `footer 3`: `Configurações` (`SettingsIcon` `13:548`), `Tema escuro` (`MoonIcon` `13:626`) e `Sair` (`LogOutIcon` `13:570`), com o `visible` ligado às BOOLEAN `footer1` (`true`), `footer2` (`false`) e `footer3` (`false`).
   Grave a descrição `@ishtar-sink/vega · Sidebar` e `src/app-shell/`, em duas linhas (a atual). Tire `get_screenshot` da `Sidebar` e do `AppShell` `33:330` e compare com o print `sidebar-slot.png` (marca, itens, rodapé no fim); corrija a diferença. Confira: `get_metadata` da `Sidebar` mostra `brand`, `nav` com 8 filhos, `children`, `spacer` e `footer` com 3 filhos, nessa ordem.

10. `vostok/work/tasks/SPEC-009/figma/` (criar as quatro leituras): para cada linha da tabela abaixo, rode com `use_figma` o script deste passo trocando só as duas primeiras linhas (`NOME` e `CASO`) e grave o objeto devolvido, sem edição, no arquivo da linha (crie a pasta se não existir). O script é o da TASK-07 da SPEC-007, com as propriedades (`props`) e uma instância de teste (`teste`), criada, medida e apagada no próprio script; a TASK-04, a TASK-14, a TASK-15 e a TASK-17 usam o mesmo script.

    | Arquivo | `NOME` | `CASO` |
    |---|---|---|
    | `slot-placeholder.json` | `"SlotPlaceholder"` | `async (inst) => ({ rotulo: inst.findOne((n) => n.name === "label").characters })` |
    | `sidebar-item.json` | `"Sidebar/Item"` | `async () => ({})` |
    | `sidebar.json` | `"Sidebar"` | o `CASO` da Sidebar, abaixo |
    | `app-shell.json` | `"AppShell"` | `async () => ({})` |

    ```js
    const NOME = "Sidebar";
    const CASO = async (inst) => ({});
    function fnv(s) {
      let h = 0x811c9dc5;
      for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
      return h.toString(16).padStart(8, "0");
    }
    const pinta = (p) => p === figma.mixed ? "mixed" : JSON.stringify(p);
    function linha(n, nivel) {
      const partes = [nivel, n.type, n.name, Math.round(n.width), Math.round(n.height)];
      if ("fills" in n) partes.push(pinta(n.fills));
      if ("strokes" in n) partes.push(pinta(n.strokes));
      if ("cornerRadius" in n) partes.push(String(n.cornerRadius === figma.mixed ? "mixed" : n.cornerRadius));
      if ("layoutMode" in n) partes.push(n.layoutMode, n.paddingLeft, n.paddingRight, n.paddingTop, n.paddingBottom, n.itemSpacing);
      if (n.boundVariables) partes.push(JSON.stringify(n.boundVariables));
      if (n.type === "TEXT") partes.push(n.characters, String(n.textStyleId === figma.mixed ? "mixed" : n.textStyleId));
      if ("effectStyleId" in n) partes.push(n.effectStyleId);
      if ("description" in n) partes.push(n.description);
      if (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && !(n.parent && n.parent.type === "COMPONENT_SET")))
        partes.push(JSON.stringify(n.componentPropertyDefinitions));
      return partes.join("|");
    }
    function assinatura(raiz) {
      const linhas = [];
      (function andar(n, nivel) {
        linhas.push(linha(n, nivel));
        if ("children" in n) for (const f of n.children) andar(f, nivel + 1);
      })(raiz, 0);
      return fnv(linhas.join("\n"));
    }
    const solto = (n) => {
      let u = 0;
      const bv = n.boundVariables || {};
      const tintas = (lista, estilo) => {
        if (estilo || !Array.isArray(lista)) return;
        for (const p of lista) {
          if (p.visible === false) continue;
          if (p.type === "SOLID" && !(p.boundVariables && p.boundVariables.color)) u++;
          if (p.type.startsWith("GRADIENT") && p.gradientStops.some((s) => !(s.boundVariables && s.boundVariables.color))) u++;
        }
      };
      if ("fills" in n) tintas(n.fills, n.fillStyleId);
      if ("strokes" in n) tintas(n.strokes, n.strokeStyleId);
      for (const k of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) if (n[k] > 0 && !bv[k]) u++;
      if ("layoutMode" in n && n.layoutMode !== "NONE") {
        for (const k of ["paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "itemSpacing"]) if (n[k] !== 0 && !bv[k]) u++;
      }
      if (n.type === "TEXT" && (typeof n.textStyleId !== "string" || n.textStyleId === "")) u++;
      return u;
    };
    const conta = (n) => solto(n) + ("children" in n ? n.children.reduce((s, c) => s + conta(c), 0) : 0);
    const chave = (n, nome) => Object.keys(n.componentProperties).find((k) => k.replace(/#[^#]*$/, "") === nome);
    const define = (n, valores) => n.setProperties(Object.fromEntries(Object.entries(valores).map(([k, v]) => [chave(n, k), v])));
    const filho = (n, nome) => n.findOne((x) => x.name === nome);
    const pagina = figma.root.children.find((p) => p.id === "0:1");
    await figma.setCurrentPageAsync(pagina);
    const c = pagina.findOne((n) => n.name === NOME && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
    if (!c) return null;
    const set = c.type === "COMPONENT_SET";
    const defs = c.componentPropertyDefinitions;
    const eixos = set ? Object.fromEntries(Object.entries(defs).filter(([, d]) => d.type === "VARIANT").map(([k, d]) => [k, d.variantOptions])) : {};
    const props = Object.entries(defs).filter(([, d]) => d.type !== "VARIANT").map(([k, d]) => k.replace(/#[^#]*$/, "") + ":" + d.type).sort();
    const resumo = { name: c.name, id: c.id, type: c.type, description: c.description, variantAxes: eixos, variants: set ? c.children.map((v) => v.name) : [], props, unbound: set ? c.children.reduce((s, v) => s + conta(v), 0) : conta(c), assinatura: assinatura(c) };
    const inst = (set ? c.defaultVariant : c).createInstance();
    try { resumo.teste = await CASO(inst); } finally { inst.remove(); }
    return resumo;
    ```

    `CASO` da Sidebar (CT-15 e CT-26), em uma linha no lugar da segunda linha do script:

    ```js
    const CASO = async (inst) => { define(inst, { item6: false, item7: false, item8: false, footer1: true, footer2: false, footer3: false, children: true }); define(filho(inst, "item 1"), { current: "false" }); define(filho(inst, "item 2"), { current: "true" }); const nav = filho(inst, "nav"), slot = filho(inst, "children"), footer = filho(inst, "footer"); const vis = (f) => f.children.filter((x) => x.visible); return { itens: vis(nav).length, atuais: vis(nav).filter((x) => x.componentProperties[chave(x, "current")].value === "true").length, rodape: vis(footer).length, slotDepoisDosItens: nav.y + nav.height <= slot.y, slotAntesDoRodape: slot.y + slot.height <= footer.y, soltos: conta(inst) }; };
    ```

    Confira: `node -e 'for (const f of ["slot-placeholder", "sidebar-item", "sidebar", "app-shell"]) { const c = require("./vostok/work/tasks/SPEC-009/figma/" + f + ".json"); console.log(c.name, c.unbound, JSON.stringify(c.teste)); }'` imprime `SlotPlaceholder 0 {"rotulo":"Slot"}`, `Sidebar/Item 0 {}`, `Sidebar 0` com `"itens":5,"atuais":1,"rodape":1,"slotDepoisDosItens":true,"slotAntesDoRodape":true,"soltos":0` e `AppShell 0 {}`.

11. `docs/figma.md` (alterar): acrescente, logo depois da última linha da tabela de `## Componentes` (a última linha que começa com `| ` antes de `## Do Figma para o código`), as linhas `| SlotPlaceholder | 6 | <id> | em dia |` e `| Sidebar/Item | 6 | <id> | em dia |`, com o `id` de `slot-placeholder.json` e de `sidebar-item.json`, sem crases. A linha `| Sidebar | 3 | 33:294 | em dia |` não muda, porque o nó é o mesmo. Logo depois da tabela, antes de `## Do Figma para o código`, se o parágrafo não existir, acrescente: `O SlotPlaceholder existe só no Figma: é o espaço reservado das propriedades de troca de instância (slots), trocado no uso pelo conteúdo do slot. Componentes com slot: Sidebar.` (a TASK-14 e a TASK-15 acrescentam os seus nomes a essa lista) Confira: `grep -c '^| SlotPlaceholder | 6 | \|^| Sidebar/Item | 6 | ' docs/figma.md` imprime `2`.

12. `docs/figma-retrato.json` (alterar): para cada leitura, nesta ordem, `slot-placeholder.json`, `sidebar-item.json`, `sidebar.json` e `app-shell.json`, rode `node --input-type=module -e 'import fs from "node:fs"; const f = "docs/figma-retrato.json"; const r = JSON.parse(fs.readFileSync(f, "utf8")); const c = JSON.parse(fs.readFileSync(process.argv[1], "utf8")); const e = { nome: c.name, no: c.id, variantes: c.variants.length || 1, assinatura: c.assinatura }; const j = r.componentes.findIndex((x) => x.nome === c.name); if (j >= 0) r.componentes[j] = e; else { const i = r.componentes.findIndex((x) => x.nome.localeCompare(c.name) > 0); r.componentes.splice(i < 0 ? r.componentes.length : i, 0, e); } r.gerado_em = process.argv[2]; fs.writeFileSync(f, JSON.stringify(r, null, 2) + "\n");' "vostok/work/tasks/SPEC-009/figma/<arquivo>" "$(date +%F)"`. O comando troca a entrada existente no mesmo lugar e insere a nova antes do primeiro `nome` que vem depois dela pela `localeCompare`, sem reordenar a lista. Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'const l = require("./docs/figma-retrato.json").componentes; for (const n of ["SlotPlaceholder", "Sidebar/Item", "Sidebar", "AppShell"]) console.log(n, l.filter((c) => c.nome === n).length)'` imprime `1` para os quatro.

13. Verificação (rodar): rode o bloco inteiro; com `faltando`, `eixos_diferentes`, `props_faltando`, `descricao_errada`, `sem_variavel`, `teste_errado`, `mapa_faltando` ou `retrato_faltando` maior que 0, corrija no Figma ou nos documentos e repita os passos 10 a 12. Confira: código 0.

14. Evidência manual (gerar): tire `get_screenshot` de uma instância temporária da `Sidebar` com 5 itens, o 2º atual, o slot ligado com o `SlotPlaceholder` e um item no rodapé (os mesmos valores do `CASO`), anexe a imagem como `sidebar-figma.png` e apague a instância. Confira: a imagem mostra os 5 itens, o slot logo depois deles e o rodapé no fim.

## Verificação

Comando de prettier da Verificação, com o retrato: `pnpm exec prettier --check src/app-shell docs/figma-retrato.json`.

Baseline do Figma (a linha `(muda)` e a do mapa), para a TASK-14 comparar:

- `grep '^| ' docs/figma.md`
- `node -e 'for (const c of require("./docs/figma-retrato.json").componentes) console.log(c.nome, c.no, c.variantes, c.assinatura)'` (muda): as assinaturas de `Sidebar` e de `AppShell`, que contém uma instância dela, mudam com a Sidebar nova

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const PASTA = "vostok/work/tasks/SPEC-009/figma/";
const ALVOS = [
  { arquivo: "slot-placeholder.json", nome: "SlotPlaceholder", tipo: "COMPONENT", descricao: "@ishtar-sink/vega · SlotPlaceholder\nsó no Figma", eixos: {}, props: ["label:TEXT"], teste: { rotulo: "Slot" } },
  { arquivo: "sidebar-item.json", nome: "Sidebar/Item", tipo: "COMPONENT_SET", descricao: "@ishtar-sink/vega · Sidebar (item)\nsrc/app-shell/", eixos: { current: ["false", "true"] }, props: ["label:TEXT", "icon:INSTANCE_SWAP", "showIcon:BOOLEAN", "badge:BOOLEAN", "badgeText:TEXT"], teste: {} },
  { arquivo: "sidebar.json", nome: "Sidebar", tipo: "COMPONENT", descricao: "@ishtar-sink/vega · Sidebar\nsrc/app-shell/", eixos: {}, props: ["brand:TEXT", "item1:BOOLEAN", "item2:BOOLEAN", "item3:BOOLEAN", "item4:BOOLEAN", "item5:BOOLEAN", "item6:BOOLEAN", "item7:BOOLEAN", "item8:BOOLEAN", "children:BOOLEAN", "childrenSlot:INSTANCE_SWAP", "footer1:BOOLEAN", "footer2:BOOLEAN", "footer3:BOOLEAN"], teste: { itens: 5, atuais: 1, rodape: 1, slotDepoisDosItens: true, slotAntesDoRodape: true, soltos: 0 } },
  { arquivo: "app-shell.json", nome: "AppShell", tipo: "COMPONENT", descricao: null, eixos: {}, props: [], teste: {} },
];
const ler = (f) => fs.readFileSync(f, "utf8");
const igual = (a, b) => [...a].sort().join(",") === [...b].sort().join(",");
const n = { faltando: 0, eixos_diferentes: 0, props_faltando: 0, descricao_errada: 0, sem_variavel: 0, teste_errado: 0, mapa_faltando: 0, retrato_faltando: 0 };
const mapa = ler("docs/figma.md").split("\n");
const lista = JSON.parse(ler("docs/figma-retrato.json")).componentes;
for (const a of ALVOS) {
  const f = PASTA + a.arquivo;
  const c = fs.existsSync(f) ? JSON.parse(ler(f)) : null;
  if (!c || c.name !== a.nome || c.type !== a.tipo) { n.faltando++; console.log("faltando " + a.nome); continue; }
  const eixos = c.variantAxes ?? {};
  const total = Object.keys(a.eixos).length ? Object.values(a.eixos).reduce((s, v) => s * v.length, 1) : 0;
  if (!igual(Object.keys(eixos), Object.keys(a.eixos)) || Object.entries(a.eixos).some(([k, v]) => !igual(eixos[k] ?? [], v)) || c.variants.length !== total) { n.eixos_diferentes++; console.log("eixos_diferentes " + a.nome + ": " + JSON.stringify(eixos) + " com " + c.variants.length + " variantes"); }
  const faltam = a.props.filter((p) => !(c.props ?? []).includes(p));
  if (faltam.length) { n.props_faltando++; console.log("props_faltando " + a.nome + ": " + faltam.join(", ")); }
  if (a.descricao !== null && (c.description ?? "").trim() !== a.descricao) { n.descricao_errada++; console.log("descricao_errada " + a.nome); }
  n.sem_variavel += c.unbound ?? 1;
  for (const [k, v] of Object.entries(a.teste)) if (String(c.teste?.[k]) !== String(v)) { n.teste_errado++; console.log("teste_errado " + a.nome + ": " + k + " é " + String(c.teste?.[k]) + ", esperado " + String(v)); }
  const linha = mapa.find((l) => l.startsWith("| " + a.nome + " |"));
  const cel = linha ? linha.split("|").slice(1, -1).map((x) => x.trim()) : [];
  if (a.nome !== "AppShell" && (cel[2] !== c.id || cel[3] !== "em dia")) { n.mapa_faltando++; console.log("mapa_faltando " + a.nome); }
  const r = lista.filter((x) => x.nome === a.nome);
  if (r.length !== 1 || r[0].no !== c.id || r[0].variantes !== (c.variants.length || 1) || r[0].assinatura !== c.assinatura) { n.retrato_faltando++; console.log("retrato_faltando " + a.nome); }
  console.log(a.nome + ": variantes=" + c.variants.length + " teste=" + JSON.stringify(c.teste ?? null));
}
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: figma-sidebar.txt
verificar_figma
```

Resultado esperado: a checagem do Figma imprime `Sidebar: variantes=0` com o teste `"itens":5`, `"atuais":1`, `"rodape":1`, `"slotDepoisDosItens":true`, `"slotAntesDoRodape":true` e `faltando=0`, `eixos_diferentes=0`, `props_faltando=0`, `descricao_errada=0`, `sem_variavel=0`, `teste_errado=0`, `mapa_faltando=0` e `retrato_faltando=0`.

## Evidências

- `figma-sidebar.txt` (automática, da verificação)
  - Título: Sidebar do Figma com 8 itens, rodapé e slot
  - Mostra: a Sidebar do arquivo "Vega" liga cada um dos 8 itens e dos 3 itens do rodapé por uma propriedade, tem o slot entre os itens e o rodapé com o espaço reservado único, e uma instância com 5 itens e o 2º atual sai sem valor solto; o mapa e o retrato estão em dia.
  - Cobre: RF-15, RF-21, RF-26, CT-15
  - Onde olhar: a linha `Sidebar: variantes=0 teste=...` e as contagens no fim do log.
  - Trecho: `"itens":5`, `"atuais":1`, `"slotDepoisDosItens":true`, `"slotAntesDoRodape":true`, `props_faltando=0`, `sem_variavel=0`, `teste_errado=0` e `retrato_faltando=0`.
  - Falha: se aparecer `faltando=1`, alguma leitura do Figma não foi gravada; se aparecer `props_faltando=1`, falta uma propriedade de item, de rodapé ou do slot; se aparecer `teste_errado=1`, a instância de teste não mostrou 5 itens, um atual e o slot no lugar.
  - Como: compara as leituras de volta do Figma (propriedades, instância de teste, valores soltos e assinatura) com o esperado, o mapa em `docs/figma.md` e o retrato em `docs/figma-retrato.json`.
- `sidebar-figma.png` (manual): print de uma instância temporária da `Sidebar` no arquivo "Vega", com 5 itens, o 2º atual, o slot ligado e um item no rodapé, tirado com `get_screenshot` e anexado pelo agente.
  - Título: Sidebar do Figma montada sem ajuste à mão
  - Mostra: a Sidebar do Figma com 5 itens, o segundo marcado como atual, o espaço reservado do slot logo abaixo dos itens e o rodapé no fim.
  - Cobre: RF-15, CT-15
  - Onde olhar: o item "Biblioteca" com o fundo do item atual e o retângulo tracejado "Slot" abaixo de "Equipe".
  - Trecho: os itens `Início`, `Biblioteca`, `Coleções`, `Agenda` e `Equipe`, o espaço reservado `Slot` e o rodapé `Configurações`.
  - Falha: itens sobrando ou faltando, dois itens atuais, o slot fora do lugar ou o rodapé subindo para o meio da barra.

## Concluída quando

- [ ] A Sidebar do Figma tem 8 itens e 3 itens de rodapé, cada um ligado por uma propriedade de visibilidade, com texto, ícone trocável ou oculto e a marcação de atual, e uma instância com 5 itens, o 2º atual e o rodapé sai sem ajuste à mão e sem valor solto (RF-15, CT-15).

  > Como comprovar: em `figma-sidebar.txt`, ver `"itens":5`, `"atuais":1`, `"rodape":1`, `props_faltando=0`, `sem_variavel=0` e `teste_errado=0`; abrir `sidebar-figma.png` e ver os 5 itens com "Biblioteca" atual.

- [ ] A Sidebar do Figma tem o slot entre os itens e o rodapé, com o espaço reservado único `SlotPlaceholder`, que fica no arquivo para os outros slots (RF-26, CT-26).

  > Como comprovar: em `figma-sidebar.txt`, ver `"slotDepoisDosItens":true`, `"slotAntesDoRodape":true` e a linha `SlotPlaceholder: variantes=0 teste={"rotulo":"Slot"}`.

- [ ] O mapa `docs/figma.md` e o retrato `docs/figma-retrato.json` registram o `SlotPlaceholder` e o `Sidebar/Item`, e o retrato traz as assinaturas novas da Sidebar e do AppShell (RF-21).

  > Como comprovar: em `figma-sidebar.txt`, ver `mapa_faltando=0` e `retrato_faltando=0`; abrir `docs/figma.md` e ver as linhas `SlotPlaceholder` e `Sidebar/Item` do lote 6.
