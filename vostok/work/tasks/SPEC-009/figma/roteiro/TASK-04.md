# TASK-04: Abas em pílula e abas do Figma

Parte do Figma movida para o lote da TASK-14 (copiada sem resumo do texto original da tarefa).

## Ler

- `docs/figma.md` (seção `## Componentes`) e `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-009/TASK-05/execucao.md` (passo 10: script de leitura do Figma com `props` e instância de teste, e passo 12: comando do retrato que troca a entrada no lugar)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução CSS → variáveis do Figma)
- Memória KNW-002 (`vostok memory search knowledge figma`).

## Mudar

- `docs/figma.md` (alterar): linha `Tabs/Tab` (lote 6); a linha `Tabs` continua no nó `20:87`, em dia (RF-21).
- `docs/figma-retrato.json` (alterar): entrada nova `Tabs/Tab` e entrada `Tabs` com 12 variantes e a assinatura nova (RF-21).
- `vostok/work/tasks/SPEC-009/figma/tabs-tab.json` (criar): leitura de volta do conjunto `Tabs/Tab` (RF-25).
- `vostok/work/tasks/SPEC-009/figma/tabs.json` (criar): leitura de volta do `Tabs`, com a instância de teste do CT-18 e da pílula (RF-18, RF-25).

## Passos

5. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1`, aberta com `await figma.setCurrentPageAsync(pagina)` (KNW-002). Leia o conjunto `Tabs` `20:87` (seção `Lote 1 · Estrutura e avisos` `19:24`, eixo `state` com `default`, `hover`, `focus` e `disabled`; cada variante com `list` e três `tab` e o `panel` com o texto `Conteúdo da aba`) e anote os preenchimentos, os traços, os estilos de texto e as variáveis ligadas da `tab` ativa (a de traço de baixo ligado a `color/primary`) e de uma inativa da variante `state=default` `20:46`, e a posição do `Dialog` `20:106` abaixo do `Tabs`. Confira: o `Tabs` é um `COMPONENT_SET` com 4 variantes; sem ele, **pare** e avise.

6. Figma, seção `Lote 1 · Estrutura e avisos` (criar o conjunto `Tabs/Tab`): 8 variantes `variant` × `state`, nomeadas `variant=<v>, state=<s>`, com `variant` em `underline` e `pill` e `state` em `default`, `active`, `hover` e `focus`. Cada variante é um `COMPONENT` com auto-layout horizontal, alinhamento central, altura e largura abraçando o conteúdo, espaçamento ligado a `space/2`, um `TEXT` `label` com `Aba` e um `FRAME` `count` (auto-layout, `padding` horizontal ligado a `space/2` e vertical 0, raio ligado a `radius/pill`, com o `TEXT` `countText` de texto `3`, estilo `body-strong/xs`). Tradução do CSS do passo 3 e de `.tab`:

   | No código | No Figma |
   |---|---|
   | `.tab`: `padding: calc(var(--space) * 2) calc(var(--space) * 4)`, texto `--font-size-md` semibold em `--text-muted`, traço de baixo de `calc(var(--space) / 2)` transparente | `underline`: `padding` vertical `space/2` e horizontal `space/4`; `label` com `body-strong/md` e preenchimento `color/text-muted`; sem traço |
   | `.tab[aria-selected='true']` | `underline, active`: traço só embaixo, largura 2, ligado a `color/primary`; `label` em `color/primary` |
   | `.tab:hover` | `underline, hover`: `label` em `color/text` |
   | `.tab:focus-visible`, contorno de `calc(var(--space) / 2)` em `--primary` para dentro | `focus` (nas duas variantes): o desenho de `default` com traço de largura 2 em volta, por dentro, ligado a `color/primary` |
   | `.pill`: `padding: var(--s1) var(--s3)`, borda de `calc(var(--space) / 4)` em `--border`, `--radius-pill`, `--font-size-sm` | `pill`: `padding` vertical `space/1` e horizontal `space/3`; traço de largura 1 em volta ligado a `color/border`; cantos ligados a `radius/pill`; `label` com `body-strong/sm` e `color/text-muted` |
   | `.pill[aria-selected='true']` | `pill, active`: preenchimento `color/primary-soft`, traço `color/primary`, `label` em `color/primary` |
   | `.pill:hover` | `pill, hover`: preenchimento `color/surface-hover`, `label` em `color/text` |
   | `.count` e `.tab[aria-selected='true'] .count` | `count` com preenchimento `color/surface-muted` e `countText` em `color/text-muted`; nos `active`, `color/primary` e `color/primary-on` |

   Junte com `figma.combineAsVariants`, dê o nome `Tabs/Tab`, zere o raio do conjunto (`cornerRadius = 0`, KNW-002), organize as variantes numa grade de 4 colunas (`state`) por 2 linhas (`variant`) com 24 entre elas, redimensione o conjunto para abraçar a grade com 24 de margem e posicione-o 80 à direita do `Tabs`, na mesma altura; se passar da largura da seção, aumente a largura da seção. Propriedades no conjunto: `label` (TEXT, `Aba`, ligada ao `characters` de `label`), `count` (BOOLEAN, `false`, ligada ao `visible` de `count`) e `countText` (TEXT, `3`, ligada ao `characters` de `countText`). Descrição: `@ishtar-sink/vega · Tabs (aba)` e `src/tabs/`, em duas linhas. Confira: `get_metadata` da seção lista `Tabs/Tab` com 8 filhos.

7. Figma, conjunto `Tabs` `20:87` (alterar no mesmo nó, sem recriar, para as instâncias `30:275`, `65:938` e `65:1109` seguirem ligadas):
   - Apague as variantes `state=hover` `20:56`, `state=focus` `20:66` e `state=disabled` `20:77` (nenhuma instância as usa) e renomeie `state=default` `20:46` para `variant=underline, ativa=1`.
   - Em `20:46`, apague as três `tab` da `list` e ponha 6 instâncias de `Tabs/Tab` chamadas `tab 1` a `tab 6`, com `isExposedInstance = true`, `variant=underline`, `state=default`, salvo a `tab 1` com `state=active`, e os rótulos `Resumo`, `Detalhes`, `Histórico`, `Aba 4`, `Aba 5` e `Aba 6`. A `list` mantém o traço de baixo atual. O `panel` continua com o texto.
   - Crie no conjunto as propriedades BOOLEAN `tab1` a `tab6` (`tab1` a `tab3` com padrão `true`; `tab4` a `tab6`, `false`), ligadas ao `visible` de cada `tab N`, e `panel` (`true`), ligada ao `visible` do `panel`.
   - Clone `20:46` 11 vezes dentro do conjunto e renomeie os clones para completar `variant` (`underline`, `pill`) × `ativa` (`1` a `6`). Em cada variante `ativa=K`, só a `tab K` fica com `state=active`; as outras, `state=default`. Nas variantes `variant=pill`, as 6 instâncias usam `variant=pill`, e a `list` fica sem traço e com o espaçamento ligado a `space/2` (como `.pillList`).
   - Organize as variantes numa grade de 6 colunas (`ativa`) por 2 linhas (`variant`), com 24 entre elas, e redimensione o conjunto para abraçar a grade com 24 de margem. Se a base do conjunto passar de 80 acima do topo do `Dialog` `20:106`, desloque para baixo, pela diferença, todos os nós da seção com `y` maior que o do `Tabs` e aumente a altura da seção na mesma medida.
   Mantenha a descrição `@ishtar-sink/vega · Tabs` e `src/tabs/`. Tire `get_screenshot` do conjunto e das telas `Listagem` `30:255`, `Vostok · Spec · documento` `65:850` e `Vostok · Spec · plano` `65:1023`, compare com o print `tabs-pill.png` e corrija a diferença nas instâncias (rótulos das abas que perderam o texto). Confira: `get_metadata` do conjunto lista 12 variantes.

8. `vostok/work/tasks/SPEC-009/figma/` (criar as duas leituras): rode com `use_figma` o script do passo 10 da TASK-05 (`vostok/work/tasks/SPEC-009/TASK-05/execucao.md`), trocando só as duas primeiras linhas, e grave o objeto devolvido, sem edição, no arquivo (crie a pasta se não existir). O script só é lido de lá: esta tarefa não depende da execução da TASK-05.
   - `tabs-tab.json`: `const NOME = "Tabs/Tab";` e `const CASO = async () => ({});`.
   - `tabs.json`: `const NOME = "Tabs";` e, numa linha:

   ```js
   const CASO = async (inst) => { const abas = () => filho(inst, "list").children.filter((x) => x.visible); const valor = (x, p) => x.componentProperties[chave(x, p)].value; const ativa = () => abas().findIndex((x) => valor(x, "state") === "active") + 1; define(inst, { variant: "underline", ativa: "2", tab1: true, tab2: true, tab3: true, tab4: true, tab5: false, tab6: false }); const r = { abas: abas().length, ativa: ativa(), ativas: abas().filter((x) => valor(x, "state") === "active").length }; define(inst, { variant: "pill", ativa: "3" }); define(filho(inst, "tab 3"), { count: true }); r.pilulaAtiva = ativa(); r.pilulas = abas().filter((x) => valor(x, "variant") === "pill").length; r.contagens = abas().filter((x) => valor(x, "count") === true).length; r.soltos = conta(inst); return r; };
   ```

   Confira: `node -e 'for (const f of ["tabs-tab", "tabs"]) { const c = require("./vostok/work/tasks/SPEC-009/figma/" + f + ".json"); console.log(c.name, c.variants.length, c.unbound, JSON.stringify(c.teste)); }'` imprime `Tabs/Tab 8 0 {}` e `Tabs 12 0` com `"abas":4,"ativa":2,"ativas":1,"pilulaAtiva":3,"pilulas":4,"contagens":1,"soltos":0`.

9. `docs/figma.md` (alterar): acrescente, logo depois da última linha da tabela de `## Componentes` (a última linha que começa com `| ` antes do primeiro parágrafo ou título depois da tabela), a linha `| Tabs/Tab | 6 | <id> | em dia |`, com o `id` de `tabs-tab.json`, sem crases. A linha `| Tabs | 1 | 20:87 | em dia |` não muda. Confira: `grep -c '^| Tabs/Tab | 6 | ' docs/figma.md` imprime `1`.

10. `docs/figma-retrato.json` (alterar): rode o comando `node` do passo 12 da TASK-05 para `tabs-tab.json` e depois para `tabs.json` (troca a entrada existente no mesmo lugar e insere a nova pela `localeCompare`). Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'const l = require("./docs/figma-retrato.json").componentes; console.log(l.find((c) => c.nome === "Tabs").variantes, l.filter((c) => c.nome === "Tabs/Tab").length)'` imprime `12 1`.

11. Verificação (rodar): rode o bloco inteiro; com `faltando`, `eixos_diferentes`, `props_faltando`, `descricao_errada`, `sem_variavel`, `teste_errado`, `mapa_faltando` ou `retrato_faltando` maior que 0, corrija e repita os passos 8 a 10. Confira: código 0.

12. Evidência manual (gerar): tire `get_screenshot` de uma instância temporária do `Tabs` com 4 abas, `variant=pill`, `ativa=2` e a contagem ligada na 3ª aba, anexe a imagem como `tabs-figma.png` e apague a instância. Confira: a imagem mostra 4 pílulas, a 2ª ativa e a contagem na 3ª.

## Verificação

Comando de prettier da Verificação, antes da mudança: `pnpm exec prettier --check src/tabs docs/figma-retrato.json` (a tarefa de código passa a checar só `src/tabs`). Baseline, sem mudança: o mesmo comando e `grep '^| ' docs/figma.md` e o `node -e` do retrato (`Tabs` de 4 para 12 variantes, com a assinatura nova).

```bash
verificar_figma() {
node --input-type=module -e '
import fs from "node:fs";
const PASTA = "vostok/work/tasks/SPEC-009/figma/";
const ALVOS = [
  { arquivo: "tabs-tab.json", nome: "Tabs/Tab", tipo: "COMPONENT_SET", descricao: "@ishtar-sink/vega · Tabs (aba)\nsrc/tabs/", eixos: { variant: ["underline", "pill"], state: ["default", "active", "hover", "focus"] }, props: ["label:TEXT", "count:BOOLEAN", "countText:TEXT"], teste: {} },
  { arquivo: "tabs.json", nome: "Tabs", tipo: "COMPONENT_SET", descricao: "@ishtar-sink/vega · Tabs\nsrc/tabs/", eixos: { variant: ["underline", "pill"], ativa: ["1", "2", "3", "4", "5", "6"] }, props: ["tab1:BOOLEAN", "tab2:BOOLEAN", "tab3:BOOLEAN", "tab4:BOOLEAN", "tab5:BOOLEAN", "tab6:BOOLEAN", "panel:BOOLEAN"], teste: { abas: 4, ativa: 2, ativas: 1, pilulaAtiva: 3, pilulas: 4, contagens: 1, soltos: 0 } },
];
const TIPOS = fs.readFileSync("src/tabs/tabs.tsx", "utf8");
const m = /\bvariant\?:\s*([^;]+);/.exec(TIPOS);
const codigo = m ? [...m[1].matchAll(/\x27([^\x27]+)\x27/g)].map((x) => x[1]) : [];
for (const a of ALVOS) if ([...codigo].sort().join(",") !== [...a.eixos.variant].sort().join(",")) { console.log("variant no código: " + codigo.join(" | ")); a.eixos.variant = codigo; }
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
  if ((cel[2] !== c.id || cel[3] !== "em dia")) { n.mapa_faltando++; console.log("mapa_faltando " + a.nome); }
  const r = lista.filter((x) => x.nome === a.nome);
  if (r.length !== 1 || r[0].no !== c.id || r[0].variantes !== (c.variants.length || 1) || r[0].assinatura !== c.assinatura) { n.retrato_faltando++; console.log("retrato_faltando " + a.nome); }
  console.log(a.nome + ": variantes=" + c.variants.length + " teste=" + JSON.stringify(c.teste ?? null));
}
for (const [k, v] of Object.entries(n)) console.log(k + "=" + v);
process.exit(Object.values(n).some((v) => v > 0) ? 1 : 0);
'
}
# evidência: figma-tabs.txt
verificar_figma
```

Resultado esperado (parte do Figma): a checagem do Figma imprime `Tabs: variantes=12` com o teste `"abas":4`, `"ativa":2`, `"pilulaAtiva":3`, `"contagens":1` e `faltando=0`, `eixos_diferentes=0`, `props_faltando=0`, `descricao_errada=0`, `sem_variavel=0`, `teste_errado=0`, `mapa_faltando=0` e `retrato_faltando=0`.

## Evidências

- `figma-tabs.txt` (automática, da verificação)
  - Título: Tabs do Figma com 6 abas, aba ativa e pílula
  - Mostra: o Tabs do arquivo "Vega" tem 6 abas ligadas por propriedade, a aba ativa escolhida de 1 a 6 e a variante em pílula; uma instância com 4 abas e a 2ª ativa sai certa, e na pílula a contagem aparece; o mapa e o retrato estão em dia.
  - Cobre: RF-18, RF-21, RF-25, CT-18
  - Onde olhar: a linha `Tabs: variantes=12 teste=...` e as contagens no fim do log.
  - Trecho: `Tabs: variantes=12`, `"abas":4`, `"ativa":2`, `"ativas":1`, `"pilulaAtiva":3`, `"contagens":1`, `eixos_diferentes=0`, `teste_errado=0` e `retrato_faltando=0`.
  - Falha: se aparecer `eixos_diferentes=1`, o Tabs não tem as variantes de desenho e de aba ativa esperadas; se aparecer `teste_errado=1`, a instância de teste não mostrou 4 abas com a 2ª ativa; se aparecer `faltando=1`, alguma leitura não foi gravada.
  - Como: compara as leituras de volta do Figma com a união de `variant` do código, as propriedades e a instância de teste esperadas, o mapa e o retrato.
- `tabs-figma.png` (manual): print de uma instância temporária do `Tabs` no arquivo "Vega", com 4 abas, `variant=pill`, `ativa=2` e a contagem ligada na 3ª aba, tirado com `get_screenshot` e anexado pelo agente.
  - Título: Tabs do Figma em pílula com 4 abas
  - Mostra: o Tabs do Figma com 4 abas em pílula, a segunda ativa e a contagem na terceira, montado só por propriedades.
  - Cobre: RF-18, RF-25, CT-18
  - Onde olhar: a fileira de pílulas no topo da instância.
  - Trecho: 4 pílulas, a 2ª no tom primário e a 3ª com a contagem `3`.
  - Falha: mais ou menos de 4 abas, nenhuma ou duas ativas, ou abas sublinhadas na variante em pílula.

## Concluída quando

- [ ] O Tabs do Figma tem 6 abas, cada uma ligada por uma propriedade de visibilidade e com texto próprio, a aba ativa escolhida de 1 a 6 e a variante em pílula com contagem; uma instância com 4 abas e a 2ª ativa sai certa e sem valor solto (RF-18, RF-25, CT-18).

  > Como comprovar: em `figma-tabs.txt`, ver `Tabs: variantes=12`, `"abas":4`, `"ativa":2`, `"ativas":1`, `"pilulaAtiva":3`, `"contagens":1`, `sem_variavel=0` e `teste_errado=0`; abrir `tabs-figma.png` e ver 4 pílulas com a 2ª ativa.

- [ ] O mapa `docs/figma.md` e o retrato `docs/figma-retrato.json` registram o `Tabs/Tab` e o Tabs com 12 variantes (RF-21).

  > Como comprovar: em `figma-tabs.txt`, ver `mapa_faltando=0` e `retrato_faltando=0`.
