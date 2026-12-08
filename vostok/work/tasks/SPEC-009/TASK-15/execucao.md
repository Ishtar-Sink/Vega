### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-19, RF-20, RF-21, CT-19, CT-20, RNF-05, "Troca dos componentes locais do piloto": linha `Vostok/Cartão de spec em andamento`)
- `vostok/work/tasks/SPEC-009/TASK-15/tecnico.md`
- `src/card/card.tsx` e `src/card/card.module.css` (conteúdo livre em `children`, `padding: calc(var(--space) * 5)`)
- `src/autocomplete/autocomplete.tsx` (props `multiple`, lista `pills` depois do campo) e `src/autocomplete/autocomplete.module.css` (`.pills`, `.pill` e `.remove`)
- `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-05.md` (passo 7: o `SlotPlaceholder`; passo 10: script de leitura com `props` e instância de teste; passo 12: comando do retrato)
- `vostok/work/tasks/SPEC-009/TASK-14/execucao.md` (passo 3: o `SlotPlaceholder` criado no lote; passo 9: o parágrafo "Componentes com slot" em `docs/figma.md`)
- `vostok/work/.archive/SPEC-005/tasks/TASK-12/execucao.md` (passo 5: tabela de tradução CSS → variáveis do Figma)
- `docs/figma.md` (seção `## Componentes` e o parágrafo do `SlotPlaceholder`) e `docs/figma-retrato.json`
- Memória KNW-002 (`vostok memory search knowledge figma`).

### Mudar

- `docs/figma.md` (alterar): `Card` entra na lista "Componentes com slot" do parágrafo do `SlotPlaceholder`; as linhas `Card` e `Autocomplete` seguem nos mesmos nós, em dia (RF-21).
- `docs/figma-retrato.json` (alterar): entrada `Card` com a assinatura nova e entrada `Autocomplete` com 10 variantes e a assinatura nova (RF-21).
- `vostok/work/tasks/SPEC-009/figma/card.json` (criar): leitura de volta do Card, com a instância de teste do CT-19 (RF-19).
- `vostok/work/tasks/SPEC-009/figma/autocomplete.json` (criar): leitura de volta do Autocomplete, com a instância de teste do CT-20 (RF-20).

### Passos

1. Dependências (conferir): rode `ls vostok/work/tasks/SPEC-009/figma/slot-placeholder.json && grep -c '^| SlotPlaceholder | 6 | ' docs/figma.md && grep -c 'Componentes com slot:' docs/figma.md`. Confira: o arquivo existe e os dois `grep` imprimem `1`; senão, **pare** e avise que a TASK-14 não terminou.

2. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas em todos os scripts. Arquivo `Arzmo5h6QLuT1Yn2aokL5X`, página `0:1`, aberta com `await figma.setCurrentPageAsync(pagina)` (KNW-002). Leia o conjunto `Card` `19:39` (seção `Lote 1 · Estrutura e avisos`, eixo `tone` com 7 valores, propriedade `conteudo` de texto, cada variante com o `TEXT` `conteudo`), o conjunto `Autocomplete` `27:222` (seção `Lote 2` `23:65`, eixo `state` com `default`, `hover`, `focus`, `disabled` e `error`, cada variante com `label`, `control` e, em `error`, o `error`), a `TagField` `27:296` (procure nela um frame cujo nome contém `pill`) e o `SlotPlaceholder` (pelo `id` de `vostok/work/tasks/SPEC-009/figma/slot-placeholder.json`). Anote o auto-layout das variantes do Card e a posição da `TagField` abaixo do `Autocomplete`. Confira: os conjuntos existem com 7 e 5 variantes; senão, **pare** e avise.

3. Figma, conjunto `Card` `19:39` (alterar no mesmo nó, sem recriar, para as instâncias das telas seguirem ligadas): em cada uma das 7 variantes, se ela não tiver auto-layout, aplique auto-layout vertical com o `padding` dos quatro lados ligado a `space/5` (`.root`), sem mudar o tamanho atual; o espaçamento entre os filhos fica ligado a `space/3`. Depois do `TEXT` `conteudo`, ponha uma instância do `SlotPlaceholder` chamada `content`, com largura `FILL`. Crie no conjunto as propriedades `showText` (BOOLEAN, `true`), ligada ao `visible` de `conteudo` nas 7 variantes, `slot` (BOOLEAN, `false`), ligada ao `visible` de `content`, e `content` (INSTANCE_SWAP, padrão: o `SlotPlaceholder`; valores preferidos: o `SlotPlaceholder`), ligada ao `mainComponent` de `content`. A propriedade `conteudo` e o eixo `tone` não mudam, nem a descrição `@ishtar-sink/vega · Card` e `src/card/`. Tire `get_screenshot` do conjunto e da tela `Listagem` `30:255` e do `Vostok · Projeto` `64:726` (página `1:4`), que usam o Card; com o `slot` desligado, eles ficam iguais aos de antes. Confira: `get_metadata` de uma variante mostra `conteudo` e `content`.

4. Figma, conjunto `Autocomplete` `27:222` (alterar no mesmo nó): renomeie cada variante `state=<s>` para `state=<s>, multiple=false`. Clone cada uma dentro do conjunto e renomeie o clone para `state=<s>, multiple=true`. Em cada clone, logo depois do `control` (antes do `error`, na variante de erro), ponha um `FRAME` `pills`: auto-layout horizontal com quebra de linha (`layoutWrap = 'WRAP'`), espaçamento nos dois sentidos ligado a `space/1` (`.pills`), sem preenchimento, largura `FILL`, com duas pílulas `Backend` e `Frontend`. Cada pílula: se a `TagField` tiver o frame de pílula lido no passo 2, uma cópia dele com o texto trocado; senão, monte pela tabela:

   | No código | No Figma |
   |---|---|
   | `.pill`: `gap: var(--space)`, `padding: calc(var(--space) / 2) calc(var(--space) * 2) calc(var(--space) / 2) calc(var(--space) * 3)`, `--radius-pill`, fundo `--primary-soft`, texto `--primary` em `--font-size-sm` semibold | `FRAME` `pill` com auto-layout horizontal, alinhamento central, espaçamento `space/1`, `padding` de cima e de baixo `space/0_5`, direita `space/2`, esquerda `space/3`, cantos `radius/pill`, preenchimento `color/primary-soft`; `TEXT` `label` com `body-strong/sm` e `color/primary` |
   | `.remove`: `calc(var(--space) * 5)` de lado, `--radius-pill`, `×` em `inherit` | `FRAME` `remove` de 20 × 20 com alinhamento central, cantos `radius/pill`, sem preenchimento; `TEXT` `×` com `body-strong/sm` e `color/primary` |

   Organize as 10 variantes numa grade de 5 colunas (`state`, na ordem atual) por 2 linhas (`multiple`, `false` em cima), com o espaçamento atual entre elas, e redimensione o conjunto para abraçar a grade com a margem atual. Se a base do conjunto passar de 80 acima do topo da `TagField`, desloque para baixo, pela diferença, os nós da seção com `y` maior que o do `Autocomplete` e aumente a altura da seção. A descrição `@ishtar-sink/vega · Autocomplete` e `src/autocomplete/` não muda. Confira: `get_metadata` do conjunto lista 10 variantes.

5. `vostok/work/tasks/SPEC-009/figma/` (criar as duas leituras): rode com `use_figma` o script do passo 10 de `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-05.md`, trocando só as duas primeiras linhas, e grave o objeto devolvido, sem edição, no arquivo.
   - `card.json`: `const NOME = "Card";` e, numa linha, o `CASO` abaixo, que monta um componente temporário com ID, título, `Badge` e `ProgressBar`, põe no slot, mede e apaga:

   ```js
   const CASO = async (inst) => { const estilos = await figma.getLocalTextStylesAsync(); const texto = async (t, nome) => { const s = estilos.find((x) => x.name === nome); await figma.loadFontAsync(s.fontName); const x = figma.createText(); x.textStyleId = s.id; x.characters = t; return x; }; const instancia = async (id) => { const n = await figma.getNodeByIdAsync(id); return (n.type === "COMPONENT_SET" ? n.defaultVariant : n).createInstance(); }; const tmp = figma.createComponent(); tmp.name = "Teste/Conteúdo do cartão"; tmp.layoutMode = "VERTICAL"; tmp.primaryAxisSizingMode = "AUTO"; tmp.counterAxisSizingMode = "AUTO"; tmp.fills = []; tmp.appendChild(await texto("SPEC-001", "body/xs")); tmp.appendChild(await texto("Catálogo", "body-strong/base")); tmp.appendChild(await instancia("19:54")); tmp.appendChild(await instancia("32:213")); try { const padrao = (await filho(inst, "content").getMainComponentAsync()).name; define(inst, { showText: false, slot: true, content: tmp.id }); const ct = filho(inst, "content"); const m = await ct.getMainComponentAsync(); return { padrao, texto: filho(inst, "conteudo").visible, slot: ct.visible, filhos: m.children.length, dentro: ct.x >= 0 && ct.y >= 0 && ct.x + ct.width <= inst.width && ct.y + ct.height <= inst.height, soltos: conta(inst) }; } finally { tmp.remove(); } };
   ```

   - `autocomplete.json`: `const NOME = "Autocomplete";` e, numa linha:

   ```js
   const CASO = async (inst) => { define(inst, { multiple: "true" }); const p = filho(inst, "pills"); return { pilulas: p.children.length, valores: p.children.map((x) => x.findOne((n) => n.type === "TEXT").characters).join(", "), soltos: conta(inst) }; };
   ```

   O `CASO` do Card apaga só o componente temporário; a instância de teste é apagada pelo próprio script. Confira: `node -e 'for (const f of ["card", "autocomplete"]) { const c = require("./vostok/work/tasks/SPEC-009/figma/" + f + ".json"); console.log(c.name, c.variants.length, c.unbound, JSON.stringify(c.teste)); }'` imprime `Card 7 0` com `"padrao":"SlotPlaceholder","texto":false,"slot":true,"filhos":4,"dentro":true,"soltos":0` e `Autocomplete 10 0` com `"pilulas":2,"valores":"Backend, Frontend","soltos":0`.

6. `docs/figma.md` (alterar): rode o comando abaixo, que só acrescenta `Card` à lista "Componentes com slot" e não toca no resto do arquivo:

   ```sh
   node --input-type=module -e 'import fs from "node:fs"; const f = "docs/figma.md"; const t = fs.readFileSync(f, "utf8"); const m = /Componentes com slot: ([^.]*)\./.exec(t); if (!m) { console.error("parágrafo do SlotPlaceholder ausente"); process.exit(1); } const nomes = [...new Set([...m[1].split(", "), "Card"])].sort(); fs.writeFileSync(f, t.replace(m[0], "Componentes com slot: " + nomes.join(", ") + "."));'
   ```

   As linhas `| Card | 1 | 19:39 | em dia |` e `| Autocomplete | 2 | 27:222 | em dia |` não mudam. Confira: `grep -c 'Componentes com slot: .*Card' docs/figma.md` imprime `1`.

7. `docs/figma-retrato.json` (alterar): rode o comando `node` do passo 12 de `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-05.md` para `card.json` e depois para `autocomplete.json` (cada um troca a entrada existente no mesmo lugar). Confira: `pnpm exec prettier --check docs/figma-retrato.json` passa e `node -e 'const l = require("./docs/figma-retrato.json").componentes; console.log(l.find((c) => c.nome === "Card").variantes, l.find((c) => c.nome === "Autocomplete").variantes)'` imprime `7 10`.

8. Verificação (rodar): rode o bloco inteiro; com `faltando`, `eixos_diferentes`, `props_faltando`, `descricao_errada`, `sem_variavel`, `teste_errado`, `mapa_faltando` ou `retrato_faltando` maior que 0, corrija e repita os passos 5 a 7. Confira: código 0.

9. Evidências manuais (gerar): crie uma instância temporária do Card com o slot ligado e o mesmo conteúdo do `CASO` (ID, título, `Badge` e `ProgressBar`) e uma do Autocomplete com `multiple=true`, tire `get_screenshot` de cada uma, anexe as imagens como `card-figma.png` e `autocomplete-figma.png` e apague as instâncias e o componente temporário. Confira: o cartão mostra o conteúdo livre dentro da borda; o campo mostra as pílulas `Backend` e `Frontend` abaixo dele.
