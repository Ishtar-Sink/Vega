### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md`: RF-06, RF-10, RF-11, RF-12, RF-13, CT-05, CT-06, CT-07, CB-02, RN-03, RN-04 e "Contratos e interfaces".
- `vostok/work/tasks/SPEC-005/figma/arquivo.json`: `fileKey` e `pages` (TASK-01).
- `vostok/work/tasks/SPEC-005/figma/variaveis-cor.json` e `vostok/work/tasks/SPEC-005/figma/variaveis-medida.json`: nomes das variáveis `color/*`, `radius/*` e `space/*` (TASK-03 e TASK-04).
- `vostok/work/tasks/SPEC-005/figma/estilos.json`: nomes dos estilos de texto e de sombra (TASK-05).
- `vostok/work/tasks/SPEC-005/figma/componentes-icones.json`: ícones disponíveis para instância (TASK-06).
- `src/button/button.tsx` e `src/button/button.module.css`
- `src/icon-button/icon-button.tsx` e `src/icon-button/icon-button.module.css`
- `src/menu-button/menu-button.tsx` (fn `MenuButton`, tipos `MenuItem` e `MenuButtonProps`) e `src/menu-button/menu-button.module.css`
- `src/text-field/text-field.tsx` e `src/text-field/text-field.module.css`
- `src/select-field/select-field.tsx` (tipo `SelectFieldProps` e o JSX do fim) e `src/select-field/select-field.module.css`
- `src/text-area-field/text-area-field.types.ts`, `src/text-area-field/text-area-field.tsx` e `src/text-area-field/text-area-field.module.css`
- `src/checkbox/checkbox.tsx` e `src/checkbox/checkbox.module.css`
- `src/switch/switch.types.ts`, `src/switch/switch.tsx` e `src/switch/switch.module.css`
- `src/radio-group/radio-group.types.ts`, `src/radio-group/radio-option.tsx`, `src/radio-group/radio-group.tsx` e `src/radio-group/radio-group.module.css`
- `src/segmented-field/segmented-field.tsx` e `src/segmented-field/segmented-field.module.css`
- `src/index.ts`: nome exportado e pasta de cada componente.
- `docs/figma.md`: a tabela "Componentes".

### Mudar

- `docs/figma.md` (alterar): acrescenta na tabela "Componentes" as 10 linhas do lote 1 desta tarefa, com o `id` do nó no Figma (RF-16).
- `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json` (criar): retrato dos 10 componentes lido do Figma, comparado com o código pela Verificação.

### Passos

Todo o trabalho no Figma é feito pelo conector MCP do Figma, no arquivo `fileKey` de `arquivo.json`. Não mude nada em `src/`.

1. Figma (ler): antes do primeiro `use_figma`, carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` e siga as regras delas. Confira: as duas skills carregadas.
2. `vostok/work/tasks/SPEC-005/figma/arquivo.json` (ler): anote o `fileKey` e o `id` da página cujo `name` contém `Componentes` (sem diferenciar maiúsculas). Confira: há exatamente uma; se não houver, **pare** e avise o usuário.
3. Figma (criar): crie com `use_figma` uma seção "Lote 1 · Ações e campos" na página do passo 2, abaixo da seção "Ícones" (`figma.createSection()`, `name`, `y` 200 px abaixo do fim da seção "Ícones"). Confira: a seção aparece com `get_metadata` da página.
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

   Estados (`state`): `default` é a regra base; `hover` aplica `:hover` (ou `:hover:not(:disabled)`); `focus` aplica `:focus-visible`; `disabled` aplica `:disabled`, `[aria-disabled='true']` ou `:has(... :disabled)`; `error` aplica `[aria-invalid='true']` e mostra o texto `.error` "Mensagem de erro" abaixo do controle; `loading` aplica `[aria-busy='true']` e mostra o `.spinner`. **Sem regra no CSS para o estado, a variante repete a `default`.** Toda propriedade que não é eixo (texto do rótulo, `checked`, menu aberto) vira propriedade de componente de texto ou booleana, nunca eixo de variante. Confira: cada valor do CSS do componente tem a linha correspondente na tabela; um valor sem linha (cor ou medida literal) é avisado ao usuário antes de seguir.
5. Figma (ler): cada chamada `use_figma` do passo 6 começa com o bloco abaixo, trocando `__ID_DA_PAGINA__` pelo `id` do passo 2, e termina criando o conjunto com `conjunto(nome, pasta, variantes, secao, colunas)`, com `secao` igual à seção do passo 3 (`pagina.findOne((n) => n.type === "SECTION" && n.name === "Lote 1 · Ações e campos")`) e `colunas` igual ao número de valores de `state`. Cada variante é um `figma.createComponent()` com `name` no formato `eixo=valor, eixo=valor` na ordem dos eixos da tabela do passo 6 (ex.: `variant=primary, size=md, state=default`, RN-04).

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
   ```

   Confira: o script não lança `variável ausente` nem `estilo ausente`; se lançar, **pare** e avise o usuário com o nome que falta (a TASK-03, a TASK-04 ou a TASK-05 ficou incompleta).
6. Figma (criar): monte os 10 conjuntos abaixo, um por chamada `use_figma`, nesta ordem. Os eixos e valores foram levantados no código (fonte na coluna) e são os mesmos que a Verificação compara; o eixo `state` segue RF-11. O nome do conjunto é o nome exportado (RN-03) e a pasta vai na descrição (RF-13).

   | Componente | Pasta | Eixos, na ordem, com a fonte | Variantes | Desenho |
   |---|---|---|---|---|
   | Button | `button` | `variant`: primary, secondary, ghost, muted, success (`ButtonVariant`, `src/button/button.tsx`, linha 4); `size`: md, lg (`size?: 'md' \| 'lg'`, linha 14); `state`: default, hover, focus, disabled (RF-11), loading (`loading?: boolean`, linha 10) | 5 × 2 × 5 = 50 | `.root` com o modificador do `variant` e `.lg` no `size=lg`; texto "Botão" (propriedade de texto `label`); `loading` mostra o `.spinner` (elipse de 16 px, traço de 2 px na cor do texto da variante, arco aberto à direita) antes do texto e usa as cores de `.primary[aria-busy='true']` no `primary` |
   | IconButton | `icon-button` | `variant`: ghost, secondary (`variant?: 'ghost' \| 'secondary'`, `src/icon-button/icon-button.tsx`, linha 13); `state`: default, hover, focus, disabled (RF-11) | 2 × 4 = 8 | `.root` com `.ghost` ou `.secondary` e instância de `CloseIcon` `size=20` |
   | MenuButton | `menu-button` | `state`: default, hover, focus, disabled (RF-11); sem prop de variação (o `tone?: 'danger'` é de cada `MenuItem`, `src/menu-button/menu-button.tsx`, linha 9, não do componente) | 4 | `.trigger` com instância de `MenuIcon` `size=20`; propriedade booleana `aberto` (padrão desligada) mostra o `.menu` em posição absoluta abaixo e à direita, com dois `.item`: "Editar" com `PencilIcon` `size=16` e "Excluir" com `TrashIcon` `size=16` e `.danger` |
   | TextField | `text-field` | `state`: default, hover, focus, disabled (RF-11), error (`error?: string`, `src/text-field/text-field.tsx`, linha 11) | 5 | `.root` em coluna com `.label` "RÓTULO" e `.control` com o valor "Texto"; propriedade booleana `ajuda` (padrão desligada) mostra `.help` "Texto de ajuda" |
   | SelectField | `select-field` | `state`: default, hover, focus, disabled (RF-11), error (`error?: string`, `src/select-field/select-field.tsx`, linha 19) | 5 | `.label` "RÓTULO" e `.control` com `.placeholder` "Selecione" e instância de `ChevronDownIcon` `size=16` (`.chevron`); lista fechada |
   | TextAreaField | `text-area-field` | `state`: default, hover, focus, disabled (RF-11), error (`error?: string`, `src/text-area-field/text-area-field.types.ts`, linha 9) | 5 | `.label` "RÓTULO" e `.control` com três linhas de altura e o valor "Texto" |
   | Checkbox | `checkbox` | `state`: default, hover, focus, disabled (RF-11); sem prop de variação | 4 | `.root` com a caixa `.control` de 20 px (traço de 1 px `color/border-strong`, sem raio) e `.label` "Opção"; propriedade booleana `checked` (padrão desligada) mostra a camada "marcado" sobre a caixa (tinta `color/primary` e `CheckIcon` `size=16` em `color/primary-on`) |
   | Switch | `switch` | `state`: default, hover, focus, disabled (RF-11); sem prop de variação | 4 | `.field` com `.root` (44 px) > `.track` > `.thumb` e o `.label` "Opção"; propriedade booleana `checked` (padrão desligada) mostra a camada "ligado" sobre o `.track` (regras de `[aria-checked='true']`: trilho `color/primary` e polegar 16 px à direita); o anel de foco fica no `.track` |
   | RadioGroup | `radio-group` | `variant`: default, card (`variant?: 'default' \| 'card'`, `src/radio-group/radio-group.types.ts`, linha 40); `state`: default, hover, focus, disabled (RF-11), error (`error?: string`, linha 46) | 2 × 5 = 10 | `.root` com `.legend` "Escolha" e `.options` com duas `.option`: "Opção A" marcada e "Opção B", que recebe o estado; no `card`, `.card`, `.card.checked` e `CheckIcon` `size=16` na marcada; o `tone` de `RadioOption` (linha 18) é de cada opção e não vira eixo; o `marker` opcional fica fora |
   | SegmentedField | `segmented-field` | `state`: default, hover, focus, disabled (RF-11), error (`error?: string`, `src/segmented-field/segmented-field.tsx`, linha 27) | 5 | `.legend` "PERÍODO" e `.group` com três `.segment`: "Dia", "Semana" (marcado) e "Mês"; o estado vale para "Dia" |

   Confira: depois de cada chamada, `get_metadata` da seção mostra o conjunto com o nome exportado e o número de variantes da coluna "Variantes" (100 no total).
7. Figma (ler): rode com `use_figma` o script de leitura abaixo, trocando `__NOMES__` por `["Button", "IconButton", "MenuButton", "TextField", "SelectField", "TextAreaField", "Checkbox", "Switch", "RadioGroup", "SegmentedField"]`, e grave o texto devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json`.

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

   Confira: 10 objetos, todos com `"type": "COMPONENT_SET"`. Se algum tiver `unbound` maior que 0, procure no conjunto a tinta, o raio, o padding, o gap ou o texto sem variável ou estilo, ligue pela tabela do passo 4 e repita este passo até todos terem `"unbound": 0`.
8. Figma (ler): tire o print da seção "Lote 1 · Ações e campos" com `get_screenshot` e entregue ao usuário para anexar como a evidência `lote1a.png`. Confira: os 10 conjuntos aparecem com os estados lado a lado e as cores do tema claro.
9. `docs/figma.md` (alterar): gere as linhas do mapa com
   `node -e 'for (const x of require("./vostok/work/tasks/SPEC-005/figma/componentes-lote1a.json")) console.log("| " + x.name + " | 1 | " + x.id + " | em dia |")'`
   e acrescente as 10 linhas impressas, sem edição, no fim da tabela da seção "## Componentes", logo depois da última linha da tabela. Não mude as outras seções. Confira: `grep -c ' | 1 | ' docs/figma.md` mostra 10.
10. Terminal (ler): rode o bloco da Verificação. Confira: todas as contagens de problema em 0 e código de saída 0.
