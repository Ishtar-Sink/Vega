### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md`: RF-06, RF-10, RF-11, RF-12, RF-13, CT-05, CT-07, CT-08, CT-09, CB-02, RN-03, RN-04, RN-05 e "Contratos e interfaces".
- `vostok/work/tasks/SPEC-005/figma/arquivo.json`: `fileKey` e `pages` (TASK-01).
- `vostok/work/tasks/SPEC-005/figma/variaveis-cor.json`, `vostok/work/tasks/SPEC-005/figma/variaveis-medida.json` e `vostok/work/tasks/SPEC-005/figma/estilos.json`: nomes das variáveis e dos estilos.
- `vostok/work/tasks/SPEC-005/figma/componentes-icones.json` e `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json`: ícones e componentes da TASK-06 e da TASK-07 usados como instância.
- `src/card/card.tsx` e `src/card/card.module.css`
- `src/page-header/page-header.tsx` e `src/page-header/page-header.module.css`
- `src/toolbar/toolbar.tsx` e `src/toolbar/toolbar.module.css`
- `src/tabs/tabs.tsx` e `src/tabs/tabs.module.css`
- `src/badge/badge.tsx` e `src/badge/badge.module.css`
- `src/callout/callout.types.ts`, `src/callout/callout.constants.ts`, `src/callout/callout.tsx` e `src/callout/callout.module.css`
- `src/toast/toast.tsx` e `src/toast/toast.module.css`
- `src/dialog/dialog.tsx` (tipo `DialogProps` e o JSX do fim) e `src/dialog/dialog.module.css`
- `src/confirm-dialog/confirm-dialog.tsx` e `src/confirm-dialog/confirm-dialog.module.css`
- `src/index.ts`: nome exportado e pasta de cada componente.
- `docs/figma.md`: a tabela "Componentes".

### Mudar

- `docs/figma.md` (alterar): acrescenta na tabela "Componentes" as 9 linhas desta tarefa, com o `id` do nó no Figma (RF-16).
- `vostok/work/tasks/SPEC-005/figma/componentes-lote1b.json` (criar): retrato dos 9 componentes lido do Figma, comparado com o código pela Verificação.
- `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json` (alterar): relido depois de ligar os valores soltos que restarem nos componentes da TASK-07, para a conferência do lote 1 inteiro (CT-08).

### Passos

Todo o trabalho no Figma é feito pelo conector MCP do Figma, no arquivo `fileKey` de `arquivo.json`. Não mude nada em `src/`.

1. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas. Confira: as duas skills carregadas.
2. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): anote o `fileKey` e o `id` da página cujo `name` contém `Componentes` (sem diferenciar maiúsculas). Confira: há exatamente uma; se não houver, **pare** e avise o usuário.
3. Figma (criar): crie com `use_figma` a seção "Lote 1 · Estrutura e avisos" na página do passo 2, 200 px abaixo do fim da seção "Lote 1 · Ações e campos". Confira: a seção aparece com `get_metadata` da página.
4. `src/<pasta>/<nome>.module.css` (ler): antes de desenhar cada componente, leia o CSS dele e traduza regra a regra pela tabela abaixo, que vale para todos os componentes desta tarefa:

   | No CSS | No Figma |
   |---|---|
   | `var(--<token>)` em `color`, `background` ou `border-color` | tinta ligada à variável `color/<token>` (ex.: `--border-strong` vira `color/border-strong`) |
   | `transparent` ou `none` | sem tinta |
   | `color-mix(in srgb, var(--a) N%, transparent)` | uma tinta ligada a `color/a` com opacidade N% |
   | `color-mix(in srgb, var(--a) N%, var(--b))` | duas tintas: embaixo `color/b`, em cima `color/a` com opacidade N% |
   | `var(--space)` e `calc(var(--space) * n)` em `padding` ou `gap` | auto layout com o padding ou o gap ligado a `space/n`, com o ponto da fração trocado por `_` (`var(--space)` é `space/1`; `* 0.5` é `space/0_5`) |
   | `calc(var(--space) / 4)` e `calc(var(--space) / 2)` em `padding` ou `gap` | `space/0_25` e `space/0_5` (ponto da fração trocado por `_`) |
   | `width`, `height`, `min-height`, `border` (espessura) e `outline` (espessura) | o valor em px (n × 4); medida e espessura não entram na contagem de valores soltos |
   | `var(--radius-<x>)` | os quatro cantos ligados a `radius/<x>` |
   | `font-family: var(--font-display)` com `--font-weight-semibold`, `bold` ou `extrabold` e `font-size: var(--font-size-<s>)` | estilo `display-semibold/<s>`, `display/<s>` ou `display-extrabold/<s>` |
   | `font-family: var(--font-body)` (ou herdada) com `font-size: var(--font-size-<s>)` | estilo `body/<s>`; com `--font-weight-semibold` ou `bold`, `body-strong/<s>`; sem `font-size`, `<s>` é `base` |
   | `text-transform: uppercase` e `letter-spacing` | o texto já escrito em maiúsculas, sem mudar o estilo (mudar caixa ou espaçamento solta o estilo) |
   | `box-shadow: var(--shadow-<x>)` | estilo de efeito `shadow-<x>` |
   | `opacity: N` | opacidade da camada |
   | `outline` e `outline-offset` do `:focus-visible` | retângulo "foco" com `anelDeFoco(no, largura, afastamento, raio)` do script de apoio |
   | ícone `currentColor` | instância do ícone de `componentes-icones.json` com `icone(pai, nome, tamanho, cor)`, na variável da cor do texto do elemento |

   Estados (`state`): `default` é a regra base; `hover` aplica `:hover` (ou `:hover:not(:disabled)`); `focus` aplica `:focus-visible`; `disabled` aplica `:disabled`, `[aria-disabled='true']` ou `:has(... :disabled)`; `error` aplica `[aria-invalid='true']` e mostra o texto `.error` "Mensagem de erro" abaixo do controle; `loading` aplica `[aria-busy='true']` e mostra o `.spinner`. **Sem regra no CSS para o estado, a variante repete a `default`.** Toda propriedade que não é eixo (texto, título, partes opcionais) vira propriedade de componente de texto ou booleana, nunca eixo de variante. Confira: cada valor do CSS do componente tem a linha correspondente na tabela; um valor sem linha (cor ou medida literal) é avisado ao usuário antes de seguir.
5. Figma (ler): cada chamada `use_figma` do passo 7 começa com o bloco abaixo, trocando `__ID_DA_PAGINA__` pelo `id` do passo 2, e termina criando o conjunto com `conjunto(nome, pasta, variantes, secao, colunas)`, com `secao` igual à seção do passo 3 (`pagina.findOne((n) => n.type === "SECTION" && n.name === "Lote 1 · Estrutura e avisos")`) e `colunas` igual ao número de valores do eixo do componente. Cada variante é um `figma.createComponent()` com `name` no formato `eixo=valor` (ex.: `tone=primary`, `size=wide`, RN-04). PageHeader e Toolbar não têm eixo (CB-02): cada um é um único `figma.createComponent()` com `name` igual ao nome exportado, `description` no formato `@ishtar-sink/vega · <Nome>` + quebra de linha + `src/<pasta>/`, dentro da seção, sem `conjunto`. Instâncias de componentes da TASK-07 (Button, TextField) e do Dialog saem de `instancia(pai, nome, variante)`, com a variante pelo nome completo (ex.: `variant=primary, size=md, state=default`).

   ```js
   const PAGINA = "__ID_DA_PAGINA__";
   const pagina = figma.root.children.find((p) => p.id === PAGINA);
   await figma.setCurrentPageAsync(pagina);
   const vars = await figma.variables.getLocalVariablesAsync();
   const V = (nome) => { const x = vars.find((v) => v.name === nome); if (!x) throw new Error("variável ausente: " + nome); return x; };
   const tinta = (nome, opacidade = 1) => figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 }, opacity: opacidade }, "color", V(nome));
   const espaco = (no, campos, nome) => { for (const k of campos) no.setBoundVariable(k, V(nome)); };
   const raio = (no, nome) => { for (const k of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) no.setBoundVariable(k, V(nome)); };
   const estilosTexto = await figma.getLocalTextStylesAsync();
   const estilosEfeito = await figma.getLocalEffectStylesAsync();
   async function texto(pai, conteudo, estilo, cor) {
     const s = estilosTexto.find((x) => x.name === estilo);
     if (!s) throw new Error("estilo ausente: " + estilo);
     await figma.loadFontAsync(s.fontName);
     const t = figma.createText();
     t.fontName = s.fontName;
     t.characters = conteudo;
     await t.setTextStyleIdAsync(s.id);
     t.fills = [tinta(cor)];
     pai.appendChild(t);
     return t;
   }
   const sombra = async (no, nome) => no.setEffectStyleIdAsync(estilosEfeito.find((x) => x.name === nome).id);
   function icone(pai, nome, tamanho, cor) {
     const c = pagina.findOne((n) => n.name === nome && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
     const base = c.type === "COMPONENT_SET" ? c.children.find((v) => v.name === "size=" + tamanho) : c;
     const inst = base.createInstance();
     for (const n of inst.findAll((n) => "strokes" in n && n.strokes.length > 0)) n.strokes = [tinta(cor)];
     pai.appendChild(inst);
     return inst;
   }
   function anelDeFoco(no, largura, afastamento, nomeDoRaio) {
     const a = figma.createRectangle();
     a.name = "foco";
     no.appendChild(a);
     if ("layoutPositioning" in a && no.layoutMode && no.layoutMode !== "NONE") a.layoutPositioning = "ABSOLUTE";
     const d = largura + afastamento;
     a.x = -d; a.y = -d;
     a.resize(no.width + 2 * d, no.height + 2 * d);
     a.fills = [];
     a.strokes = [tinta("color/primary")];
     a.strokeWeight = largura;
     a.strokeAlign = "INSIDE";
     if (nomeDoRaio) raio(a, nomeDoRaio);
     return a;
   }
   function conjunto(nome, pasta, variantes, secao, colunas) {
     variantes.forEach((v, i) => { v.x = (i % colunas) * (v.width + 32); v.y = Math.floor(i / colunas) * (v.height + 32); });
     const s = figma.combineAsVariants(variantes, secao);
     s.name = nome;
     s.fills = [];
     s.strokes = [];
     s.cornerRadius = 0; // o Figma cria o conjunto com raio 5 nos cantos (KNW-002)
     s.description = "@ishtar-sink/vega · " + nome + "\nsrc/" + pasta + "/";
     return s;
   }
   function instancia(pai, nome, variante) {
     const c = pagina.findOne((n) => n.name === nome && n.type === "COMPONENT_SET");
     const inst = c.children.find((v) => v.name === variante).createInstance();
     pai.appendChild(inst);
     return inst;
   }
   ```

   Confira: o script não lança `variável ausente` nem `estilo ausente`; se lançar, **pare** e avise o usuário com o nome que falta (a TASK-03, a TASK-04, a TASK-05 ou a TASK-07 ficou incompleta).
6. Terminal (ler): na raiz do projeto, gere o SVG do ícone de cada tom do Toast a partir de `ICON_PATHS` de `src/toast/toast.tsx` (o Toast desenha o próprio ícone, sem os componentes de `src/icons`):

   ```bash
   node --input-type=module -e 'import { readFileSync as r } from "node:fs"; const s = r("src/toast/toast.tsx", "utf8"); const b = s.slice(s.indexOf("const ICON_PATHS"), s.indexOf("function ToneIcon")); const o = {}; for (const [, t, ps] of b.matchAll(/(\w+): \[([^\]]*)\]/g)) o[t] = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#000000\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" + (t === "warning" ? "<path d=\"M12 3l9 16H3z\"/>" : "<circle cx=\"12\" cy=\"12\" r=\"9\"/>") + [...ps.matchAll(/.(M[^\x27]+)./g)].map((m) => "<path d=\"" + m[1] + "\"/>").join("") + "</svg>"; console.log(JSON.stringify(o)); console.error("tons=" + Object.keys(o).length)'
   ```

   Confira: a saída de erro mostra `tons=4`. No Figma, o ícone é `figma.createNodeFromSvg(svg)` reescalado com `rescale(16 / 24)` (o `width="16"` do código), sem preenchimento e com o traço ligado à cor do texto do tom.
7. Figma (criar): monte os 9 componentes abaixo, um por chamada `use_figma`, nesta ordem. Os eixos e valores foram levantados no código (fonte na coluna) e são os mesmos que a Verificação compara. O nome é o nome exportado (RN-03) e a pasta vai na descrição (RF-13). Só o Tabs é interativo pela lista de RF-11.

   | Componente | Pasta | Eixos, com a fonte | Variantes | Desenho |
   |---|---|---|---|---|
   | Card | `card` | `tone`: default, primary, accent, success, warning, danger, info (`CardTone`, `src/card/card.tsx`, linha 4) | 7 | `.root` com o modificador do tom (no `default`, só `.root`) e o texto "Conteúdo do cartão" (propriedade de texto `conteudo`) |
   | PageHeader | `page-header` | nenhum: sem prop de variação (CB-02); `stuck` e `compact` são booleanos de comportamento | componente simples | `.root` com `.titleBlock` (`.eyebrow` "SEÇÃO", `.pageHeading` "Título da página" e `.subtitle` "Texto de apoio") e `.actions` com a instância de Button `variant=primary, size=md, state=default` com o texto "Novo"; propriedades booleanas `eyebrow`, `subtitle` e `actions` (padrão ligadas) |
   | Toolbar | `toolbar` | nenhum: sem prop de variação (CB-02) | componente simples | `.root` com `.search` contendo a instância de TextField `state=default` com o rótulo "BUSCAR" e o valor "Buscar" na cor `color/text-faint`; `filters` e `children` são encaixes livres e ficam fora |
   | Tabs | `tabs` | `state`: default, hover, focus, disabled (RF-11); sem prop de variação | 4 | `.list` com três `.tab`: "Aba 1" com `[aria-selected='true']`, "Aba 2", que recebe o estado, e "Aba 3"; `.panel` com o texto "Conteúdo da aba" |
   | Badge | `badge` | `tone`: neutral, primary, accent, success, warning, danger, info (`BadgeTone`, `src/badge/badge.tsx`, linhas 4 e 5) | 7 | `.root` com o modificador do tom e o texto "Selo" |
   | Callout | `callout` | `tone`: neutral, accent, info, success, warning, danger (`CalloutTone`, `src/callout/callout.types.ts`, linha 3) | 6 | `.root` com o modificador do tom; em `.icon`, a instância de `size=20` do ícone de `TONE_ICONS` (`src/callout/callout.constants.ts`: neutral e info `InfoIcon`, accent `LightbulbIcon`, success `CircleCheckIcon`, warning `AlertTriangleIcon`, danger `CircleAlertIcon`); `.body` com `.title` "Título do aviso" e o texto "Texto do aviso" |
   | Toast | `toast` | `tone`: info, success, warning, danger (`ToastTone`, `src/toast/toast.tsx`, linha 4) | 4 | `.root` com o modificador do tom, o ícone do tom do passo 6 e o texto "Mensagem do aviso"; o `.srOnly` e o `ToastRegion` ficam fora (RN-05) |
   | Dialog | `dialog` | `size`: default, wide (`size?: 'default' \| 'wide'`, `src/dialog/dialog.tsx`, linha 22) | 2 | `.root` (com `.wide` no `wide`) > `.inner` com `.title` "Título do diálogo", `.body` "Conteúdo do diálogo" e `.actions` com as instâncias de Button `variant=secondary, size=md, state=default` ("Cancelar") e `variant=primary, size=md, state=default` ("Confirmar"); o `::backdrop` fica fora |
   | ConfirmDialog | `confirm-dialog` | `size`: default, wide (herdado de `DialogProps`, `src/dialog/dialog.tsx`, linha 22; o `Omit` de `src/confirm-dialog/confirm-dialog.tsx`, linha 8, não tira `size`) | 2 | cada variante tem a instância do Dialog do mesmo `size` (`instancia(pai, "Dialog", "size=<valor>")`), com o título "Confirmar ação?", o corpo `.description` "Esta ação não pode ser desfeita." e os botões "Cancelar" e "Confirmar", como no JSX de `confirm-dialog.tsx` |

   Confira: depois de cada chamada, `get_metadata` da seção mostra o componente com o nome exportado e o número de variantes da coluna "Variantes" (32 variantes nos 7 conjuntos, mais os 2 componentes simples).
8. Figma (ler): rode com `use_figma` o script de leitura abaixo, trocando `__NOMES__` por `["Card", "PageHeader", "Toolbar", "Tabs", "Badge", "Callout", "Toast", "Dialog", "ConfirmDialog"]`, e grave o texto devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/componentes-lote1b.json`.

   ```js
   const NOMES = __NOMES__;
   const ligado = (n, k) => Boolean(n.boundVariables && n.boundVariables[k]);
   const tintaSolta = (p) => p.visible !== false && (p.type === "SOLID" ? !(p.boundVariables && p.boundVariables.color) : Array.isArray(p.gradientStops) && p.gradientStops.some((s) => !(s.boundVariables && s.boundVariables.color)));
   const comEstilo = (id) => typeof id === "string" && id !== "";
   function soltos(n) {
     let c = 0;
     if (Array.isArray(n.fills) && !comEstilo(n.fillStyleId)) c += n.fills.filter(tintaSolta).length;
     if (Array.isArray(n.strokes) && !comEstilo(n.strokeStyleId)) c += n.strokes.filter(tintaSolta).length;
     for (const k of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) if (typeof n[k] === "number" && n[k] !== 0 && !ligado(n, k)) c++;
     if (n.layoutMode && n.layoutMode !== "NONE") {
       for (const k of ["paddingLeft", "paddingRight", "paddingTop", "paddingBottom"]) if (n[k] !== 0 && !ligado(n, k)) c++;
       if (n.itemSpacing !== 0 && n.primaryAxisAlignItems !== "SPACE_BETWEEN" && !ligado(n, "itemSpacing")) c++;
       if (n.layoutWrap === "WRAP" && n.counterAxisSpacing !== 0 && !ligado(n, "counterAxisSpacing")) c++;
     }
     if (n.type === "TEXT" && !comEstilo(n.textStyleId)) c++;
     if ("children" in n) for (const f of n.children) c += soltos(f);
     return c;
   }
   const lado = (n) => Math.round(n.width) + "x" + Math.round(n.height);
   const alvo = figma.root.findAll((n) => NOMES.includes(n.name) && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
   const resultado = alvo.map((n) => ({
     name: n.name,
     id: n.id,
     type: n.type,
     description: n.description,
     variantAxes: Object.fromEntries(Object.entries(n.componentPropertyDefinitions).filter(([, d]) => d.type === "VARIANT").map(([k, d]) => [k, d.variantOptions])),
     variants: n.type === "COMPONENT_SET" ? n.children.map((v) => v.name) : [],
     dims: Object.fromEntries(n.type === "COMPONENT_SET" ? n.children.map((v) => [v.name, lado(v)]) : [[n.name, lado(n)]]),
     unbound: soltos(n),
   })).sort((a, b) => a.name.localeCompare(b.name));
   return JSON.stringify(resultado, null, 2);
   ```

   Confira: 9 objetos, 7 com `"type": "COMPONENT_SET"` e PageHeader e Toolbar com `"type": "COMPONENT"`. Se algum tiver `unbound` maior que 0, procure a tinta, o raio, o padding, o gap ou o texto sem variável ou estilo, ligue pela tabela do passo 4 e repita este passo até todos terem `"unbound": 0`.
9. Figma (ler e, se preciso, alterar): rode o mesmo script de leitura com `__NOMES__` trocado por `["Button", "IconButton", "MenuButton", "TextField", "SelectField", "TextAreaField", "Checkbox", "Switch", "RadioGroup", "SegmentedField"]` e grave o texto devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json`, por cima do retrato da TASK-07. Se algum tiver `unbound` maior que 0, ligue o valor pela tabela do passo 4 no conjunto da TASK-07, sem mudar eixos, variantes nem nomes, e repita este passo até todos terem `"unbound": 0`. Confira: os 10 objetos com `"unbound": 0` e os mesmos `id` da tabela de `docs/figma.md`.
10. Figma (ler): tire o print da seção "Lote 1 · Estrutura e avisos" com `get_screenshot` e entregue ao usuário para anexar como a evidência `lote1b.png`. Confira: os 9 componentes aparecem com as cores do tema claro.
11. `docs/figma.md` (alterar): gere as linhas do mapa com
   `node -e 'for (const x of require("./vostok/work/tasks/SPEC-005/figma/componentes-lote1b.json")) console.log("| " + x.name + " | 1 | " + x.id + " | em dia |")'`
   e acrescente as 9 linhas impressas, sem edição, no fim da tabela da seção "## Componentes", logo depois da última linha da tabela. Não mude as outras seções. Confira: `grep -c ' | 1 | ' docs/figma.md` mostra 19.
12. Terminal (ler): rode o bloco da Verificação. Confira: todas as contagens de problema em 0 e código de saída 0 nos dois comandos.
