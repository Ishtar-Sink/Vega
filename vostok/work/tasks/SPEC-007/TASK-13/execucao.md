### Ler

- `vostok/work/specs/refined/SPEC-007-paleta-categorica-de-graficos-nos-temas-claro-e-escuro.md` (RF-01, RF-02, RF-06, RF-23, RF-24, RF-25, RN-01 a RN-07, RNF-03, RNF-07, CT-21, CT-22, CT-23, FA-01, FA-05, "Contratos e interfaces", decisões 2, 15, 20, 24 e 26)
- `vostok/work/tasks/SPEC-007/TASK-02/tecnico.md` a `vostok/work/tasks/SPEC-007/TASK-12/tecnico.md` (nomes exportados por cada pasta, tipos públicos a mais e mudanças registradas no "O que foi feito")
- `vostok/rules/project/architecture.md` ([project/architecture-03]) e `vostok/rules/project/code-style.md` ([project/code-style-08])
- `vostok/rules/project/theme.md` ([project/theme-02] e [project/theme-04], com a exceção da paleta de gráficos escrita pela TASK-01)
- `src/index.ts` (formato: um `export` e um `export type` por módulo; o bloco do tema no fim) e `src/index.test.ts` (`RUNTIME_EXPORTS`, `PublicTypes` e os testes do `describe('índice público')`)
- `src/theme/index.ts` (o que a TASK-02 passou a exportar: `checkChartPalette`, `CHART_TOKENS`, `ChartToken`, `ChartPaletteViolation`, `ChartVision`)
- `src/chart-core/chart-core.types.ts` (`ChartSeries`, `ChartLabels`) e a lista de arquivos de `src/chart-core/` (internos que não podem vazar)
- `src/theme/tokens.ts` (`light.chart1` a `light.chart8` e `dark.chart1` a `dark.chart8`, com o comentário de provisório)
- `README.md` (seções Temas, Componentes, Tempo e conexão e Tema próprio) e `CHANGELOG.md` (entrada `[0.3.0]`: parágrafo de abertura e os quatro grupos)
- `package.json` (`version` e `dependencies`)
- `vostok/work/.archive/SPEC-004/tasks/TASK-04/execucao.md` e `vostok/work/.archive/SPEC-004/tasks/TASK-05/execucao.md` (como a 0.3.0 montou o índice, o CHANGELOG e o README)
- `vostok/work/.archive/SPEC-005/tasks/TASK-14/execucao.md` (conferência final dos componentes no Figma)
- `vostok/skills/custom/figma-to-spec/SKILL.md` (passo 4: funções `fnv`, `linha` e `assinatura`)
- `docs/figma.md` (tabela "## Componentes" e seção "## Tema escuro") e `docs/figma-retrato.json`
- `vostok/work/tasks/SPEC-007/figma/` (leituras de volta gravadas pelas TASK-04 a TASK-12)
- `../org/docs/identidade-ecossistema.md` (fora do projeto: seções "## Sistema visual: tema padrão do ecossistema", "### O truque de cor determinística por item" e "## Tipografia")

### Mudar

- `src/index.ts` (alterar): exporta os dez componentes de gráfico, os tipos das props, `ChartSeries` e `ChartLabels`, e passa a reexportar o barril do tema inteiro, que traz `checkChartPalette`, `CHART_TOKENS`, `ChartToken`, `ChartPaletteViolation` e `ChartVision` (RF-24, [project/architecture-03], [project/code-style-08]).
- `src/index.test.ts` (alterar): superfície pública com os 12 valores e os 15 tipos novos e um teste de que nenhum interno de `chart-core` sai pelo índice (CT-22).
- `README.md` (alterar): paleta, regra de uso, grupo Gráficos na tabela de componentes e seção "Gráficos" com o exemplo de `ChartFrame` com `BarChart` e a sobrescrita das `--chart-*` (RF-23, CT-21).
- `CHANGELOG.md` (alterar): entrada `[0.4.0]` com a paleta opcional num tema próprio e o exemplo de CSS (RF-23, CT-21).
- `package.json` (alterar): `version` de `0.3.0` para `0.4.0`, sem mexer em `dependencies` (RF-23, RNF-03).
- `vostok/work/tasks/SPEC-007/figma/conferencia.json` (criar): leitura de volta dos dez componentes de gráfico do arquivo "Vega" para a conferência final (CT-23).

Fora do projeto, sem entrar em "Mudar": `../org/docs/identidade-ecossistema.md` ganha a subseção "### Paleta de gráficos" (RN-06, RN-07); o passo 12 prepara a mudança e para antes do commit e do push.

### Passos

1. Localize os nomes: para cada nome dos passos 2 e 3, rode `grep -rnE "export (function|const|interface|type) NOME\b" src --include='*.ts' --include='*.tsx' | grep -v '\.test\.'` e anote o arquivo. Origens esperadas: `BarChart` em `src/bar-chart/bar-chart.tsx` e `BarChartProps` em `src/bar-chart/bar-chart.types.ts`; o mesmo padrão para `LineChart` (`src/line-chart/`), `DonutChart` (`src/donut-chart/`), `ScatterChart` (`src/scatter-chart/`), `Heatmap` (`src/heatmap/`), `StatCard` (`src/stat-card/`), `Sparkline` (`src/sparkline/`), `ChartLegend` (`src/chart-legend/`), `ChartTooltip` (`src/chart-tooltip/`) e `ChartFrame` (`src/chart-frame/`); `ChartSeries` e `ChartLabels` em `src/chart-core/chart-core.types.ts`; `checkChartPalette`, `CHART_TOKENS`, `ChartToken` e `ChartPaletteViolation` saindo de `src/theme/index.ts`. Se um nome estiver em outro arquivo, ou se o `tecnico.md` de uma tarefa registrar um tipo público a mais (por exemplo, `ChartFrameColumn`), use o que o `grep` e o registro mostram, acrescente o tipo aos passos 2 e 3 e cite a diferença no `tecnico.md` desta tarefa. Nunca acrescente uma função, constante ou hook de `src/chart-core/` (decisão 20 da spec). Confira: todo nome tem arquivo de origem.
2. `src/index.test.ts` (alterar), antes do índice:
   - Em `RUNTIME_EXPORTS`, depois de `'daysBetween'` e antes de `'light'`, acrescente `'BarChart'`, `'LineChart'`, `'DonutChart'`, `'ScatterChart'`, `'Heatmap'`, `'StatCard'`, `'Sparkline'`, `'ChartLegend'`, `'ChartTooltip'`, `'ChartFrame'`; depois de `'CONTRAST_REQUIREMENTS'`, acrescente `'checkChartPalette'` e `'CHART_TOKENS'`.
   - No `import type` do topo e em `PublicTypes`, depois de `ConnectionState` e antes de `Theme`, acrescente `BarChartProps<{ day: string }, 'a'>`, `LineChartProps<{ t: number }, 'a'>`, `DonutChartProps<{ k: 'a' }, 'a'>`, `ScatterChartProps<{ x: number }, 'a'>`, `HeatmapProps<{ v: number }>`, `StatCardProps`, `SparklineProps`, `ChartLegendProps<'a'>`, `ChartTooltipProps`, `ChartFrameProps<{ day: string }, 'a'>`, `ChartSeries`, `ChartLabels` (no `import type`, sem os argumentos); depois de `ContrastViolation`, `ChartToken`, `ChartPaletteViolation` e `ChartVision`. Use os parâmetros de tipo que cada `*.types.ts` declarar.
   - Acrescente no `describe('índice público', ...)` o teste `it('não exporta os internos dos gráficos', ...)`: para cada nome de `['DEFAULT_CHART_LABELS', 'resolveSeries', 'seriesColor', 'othersValue', 'niceDomain', 'linearScale', 'bandScale', 'stackValues', 'timeBuckets', 'bucketStart', 'formatBucket', 'linePath', 'areaPath', 'arcPath', 'defaultFormatValue', 'markLabel', 'useChartWidth', 'useChartKeyboard', 'ChartFrameContext', 'useChartFrameWarning', 'ChartAxis', 'MAX_COLOR_SLOTS', 'OTHERS_KEY', 'OTHERS_COLOR', 'CHART_HEIGHT', 'CHART_MARGIN']`, `expect(vega).not.toHaveProperty(nome)`; acrescente também os nomes de funções e constantes que os `tecnico.md` das TASK-03 a TASK-12 registrarem em `src/chart-core/` ou nos `*.utils.ts`/`*.constants.ts` das pastas de gráfico.
   - Não mude os demais testes.
   Rode `pnpm vitest run src/index.test.ts`. Confira: falham os 12 `exporta <Nome>` novos e `exporta só a superfície pública`, e o `tsc` acusa os tipos ausentes.
3. `src/index.ts` (alterar):
   - Depois do bloco do `ConnectionStatus` (o `export type { ... } from './connection-status/connection-status.types';`), acrescente `export type { ChartSeries, ChartLabels } from './chart-core/chart-core.types';` e, por componente, na ordem do passo 2, uma linha `export { <Nome> } from './<pasta>/<pasta>';` e uma `export type { <Nome>Props } from './<pasta>/<pasta>.types';`, com os arquivos do passo 1.
   - Troque o bloco inteiro do tema (o `export { light, ..., CONTRAST_REQUIREMENTS } from './theme';` e o `export type { Theme, ..., ContrastViolation } from './theme';`) por uma linha: `export * from './theme';`. O barril `src/theme/index.ts` já é a lista exata do que o tema publica e passa a trazer `checkChartPalette`, `CHART_TOKENS`, `ChartToken`, `ChartPaletteViolation` e `ChartVision`; o teste `exporta só a superfície pública` continua barrando qualquer nome a mais. Sem isso, o índice passa de 200 linhas ([project/code-style-08]; decisão D-01 do técnico).
   - Nenhum outro `export *`.
   Confira: `pnpm vitest run src/index.test.ts` passa e `wc -l < src/index.ts` imprime um número até 200.
4. Rode `pnpm exec prettier --write src/index.ts src/index.test.ts package.json`, `pnpm exec eslint src/index.ts src/index.test.ts --max-warnings 0` e `pnpm typecheck`. Confira: os três com código 0 e `wc -l < src/index.ts` ainda até 200.
5. Teste antes da documentação: rode os comandos `changelog.txt` e `readme-pacote.txt` da Verificação (o segundo depois de `pnpm build`). Confira: o primeiro termina em `ERRO: versão 0.3.0 no package.json` e o segundo em `ERRO: ...` (seção Gráficos ausente).
6. `package.json` (alterar): troque `"version": "0.3.0"` por `"version": "0.4.0"`, sem mudar mais nada. Confira: `node -p "require('./package.json').version"` imprime `0.4.0` e o comando `dependencias.txt` da Verificação termina em `OK: ...`.
7. `CHANGELOG.md` (alterar): acima de `## [0.3.0] - 2026-11-10`, acrescente `## [0.4.0] - AAAA-MM-DD`, com a data do dia, e um parágrafo: paleta categórica de oito cores e dez componentes de gráfico em SVG próprio, pedidos pelo monitor de uso dos agentes, genéricos para qualquer produto, sem dependência nova e compatíveis com a 0.3.0. Depois, em pt-br e com o motivo de cada item, lendo os `tecnico.md` das TASK-01 a TASK-12:
   - `### Adicionado`: (a) a paleta: tokens `chart1` a `chart8` em `light` e `dark` e as variáveis `--chart-1` a `--chart-8` do `tokens.css`, com os valores claros, a observação de que a escura é provisória até a spec do novo tema escuro (RN-06) e a ordem fixa (violeta da marca primeiro); (b) `checkChartPalette`, `CHART_TOKENS`, `ChartToken`, `ChartPaletteViolation` e `ChartVision`, com as faixas de luminosidade, o croma mínimo e a separação mínima entre vizinhas (8 em protan e deutan, 15 na visão normal); (c) um item por componente: `BarChart` (`orientation`, `layout` `single`/`stacked`/`grouped`, `timeBucket`), `LineChart` (`variant` `line`/`area`/`stacked-area`, linha-guia), `DonutChart` (até 6 fatias, "Outros", total no centro), `ScatterChart`, `Heatmap` (escala derivada de `chart1`), `StatCard` (variação com ícone e texto), `Sparkline`, `ChartLegend` (liga e desliga séries sem mudar a cor das outras), `ChartTooltip` e `ChartFrame` (título, legenda, alternância para tabela, vazio); (d) as regras comuns: cor pela posição da série em `series` e `colorSlot`, "Outros" a partir da 9ª série, uma parada de Tab por gráfico com setas, `labels` e `formatValue`, `hiddenKeys`; (e) os tipos públicos `ChartSeries`, `ChartLabels` e as props de cada componente. Nomes de componentes, props, tokens e tipos sempre entre crases.
   - `### Alterado`: (a) `ThemeTokens` aceita a paleta de gráficos inteira ou ausente: um tema próprio sem `chart1` a `chart8` continua compilando e usa a paleta do Ishtar Sink; uma paleta parcial é recusada pelo tipo (RF-04, CB-07); (b) como trocar a paleta: o produto sobrescreve `--chart-1` a `--chart-8` no próprio CSS, nos dois temas, e declara os mesmos valores no objeto do tema para o `checkChartPalette` conferir (RF-06, FA-05), com um bloco ` ```css ` com `[data-theme='light'] { --chart-1: ...; ... --chart-8: ...; }` e `[data-theme='dark'] { ... }` com as oito variáveis em cada tema (valores de exemplo de um tema próprio, não os da Vega) e um bloco ` ```ts ` com `expect(checkChartPalette(meuTema)).toEqual([])`; (c) a regra [project/theme-02] da Vega ganhou a exceção da paleta de gráficos. Inclua qualquer mudança de contrato registrada nos `tecnico.md`.
   - `### Corrigido`: os bugs registrados nos `tecnico.md`; senão, "Nenhuma correção nesta versão."
   - `### Removido`: "Nada removido nesta versão." (salvo registro em contrário).
   Confira: o comando `changelog.txt` da Verificação termina em `OK: ...`.
8. `README.md` (alterar):
   - Em `## Temas`, acrescente o item "**Paleta de gráficos.**": oito cores categóricas nos dois temas, a escura provisória, opcional num tema próprio, trocada pelas variáveis `--chart-*` sem rebuild.
   - Na tabela de `## Componentes`, depois da linha `Tempo e conexão`, acrescente `| Gráficos | `BarChart`, `LineChart`, `DonutChart`, `ScatterChart`, `Heatmap`, `StatCard`, `Sparkline`, `ChartLegend`, `ChartTooltip`, `ChartFrame`, `checkChartPalette`, `CHART_TOKENS`, na 0.4.0 |` e termine o parágrafo de versões com "; o grupo Gráficos entrou na 0.4.0".
   - Acrescente `## Gráficos` depois de `## Tempo e conexão` e antes de `## Tema próprio`, com: (a) uma tabela `| Token | Variável CSS | Claro | Escuro (provisório) |` com as oito linhas copiadas de `src/theme/tokens.ts` (`chart1` / `--chart-1` / `#6D4CE2` / `#9887EF` e assim por diante); (b) a regra de uso em lista: a cor segue a posição da série em `series`, nunca o valor, e esconder uma série não muda as outras (RN-01); no máximo oito cores, a 9ª série em diante vira "Outros" na cor neutra (RN-02); gráfico com duas ou mais séries fica dentro de um `ChartFrame`, que garante legenda e tabela, porque três cores claras ficam abaixo de 3:1 (RN-03); as cores de estado (`success`, `warning`, `danger`, `info`) nunca viram série (RN-04); nada de dois eixos verticais (RN-05); (c) um bloco `tsx` com `import { BarChart, ChartFrame } from '@ishtar-sink/vega';` e uma função de exemplo com `<ChartFrame title=... series={series} data={dados} columns={colunas}>{({ hiddenKeys }) => <BarChart aria-label=... data={dados} series={series} x={(d) => d.dia} value={(d, k) => d[k]} layout="stacked" hiddenKeys={hiddenKeys} />}</ChartFrame>`, com as props existentes nos tipos; (d) um parágrafo sobre a paleta própria e um bloco `css` com a sobrescrita de `--chart-1` a `--chart-8` sob `[data-theme='light']` e `[data-theme='dark']`, seguido de um bloco `ts` com `import { checkChartPalette } from '@ishtar-sink/vega';` e o teste `expect(checkChartPalette(meuTema)).toEqual([])`.
   Mantenha as demais seções. Confira: o comando `readme-pacote.txt` da Verificação termina em `OK: ...` depois de um `pnpm build`.
9. Figma (ler): carregue com `get_figma_skill` as skills `figma-use` e `figma-generate-library` antes do primeiro `use_figma`; adapte só a forma de devolver o valor do script abaixo ao que a `figma-use` mandar. Rode-o com `use_figma` no arquivo `Arzmo5h6QLuT1Yn2aokL5X` e grave o objeto devolvido, sem edição, em `vostok/work/tasks/SPEC-007/figma/conferencia.json`. Confira: `node -e 'const c = require("./vostok/work/tasks/SPEC-007/figma/conferencia.json"); console.log(c.componentes.length, c.unbound)'` imprime `10` e um número (o zero é conferido na Verificação).

   ```js
   const NOMES = ["BarChart", "LineChart", "DonutChart", "ScatterChart", "Heatmap", "StatCard", "Sparkline", "ChartLegend", "ChartTooltip", "ChartFrame"];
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
   const pagina = figma.root.children.find((p) => p.id === "0:1");
   await figma.setCurrentPageAsync(pagina);
   const componentes = [];
   for (const nome of NOMES) {
     const achados = pagina.findAll((n) => n.name === nome && (n.type === "COMPONENT_SET" || (n.type === "COMPONENT" && n.parent.type !== "COMPONENT_SET")));
     for (const c of achados) {
       const set = c.type === "COMPONENT_SET";
       const eixos = set ? Object.fromEntries(Object.entries(c.componentPropertyDefinitions).filter(([, d]) => d.type === "VARIANT").map(([k, d]) => [k, d.variantOptions])) : {};
       componentes.push({
         name: c.name, id: c.id, type: c.type, description: c.description,
         secao: c.parent && c.parent.type === "SECTION" ? c.parent.name : null,
         variantAxes: eixos, variants: set ? c.children.map((v) => v.name) : [],
         unbound: set ? c.children.reduce((s, v) => s + conta(v), 0) : conta(c),
         assinatura: assinatura(c),
       });
     }
   }
   return JSON.stringify({ arquivo: "Arzmo5h6QLuT1Yn2aokL5X", componentes, unbound: componentes.reduce((s, c) => s + c.unbound, 0) });
   ```
10. Verificação (rodar a primeira vez): rode o bloco da Verificação inteiro. Uma linha `faltando`, `repetido`, `tipo_errado`, `variante_faltando`, `variante_extra`, `descricao_errada`, `fora_da_secao`, `mapa_faltando`, `retrato_faltando` ou `sem_variavel` acima de 0 em `figma-conferencia.txt` aponta um defeito da tarefa que criou o componente: **pare** sem mudar o Figma, o mapa nem o retrato e avise o usuário com o nome do componente e a linha, para retomar aquela tarefa. Um `codigo_divergente` quer dizer que uma união de variação mudou depois do detalhamento: **pare** e avise. `ERRO` em `tamanho-dist.txt` quer dizer que os gráficos passaram de 40 KB minificados e comprimidos com gzip: **pare** e avise com o número (RNF-07). Confira: o bloco termina com código 0 até antes da linha `# evidência: org-paleta.txt`, que só passa depois do passo 11.
11. `../org/docs/identidade-ecossistema.md` (fora do projeto, alterar; RN-06, RN-07): antes, rode `git -C ../org status --short` e `git -C ../org branch --show-current`; com mudança pendente de outro assunto, **pare** e pergunte. Acrescente, depois da subseção "### O truque de cor determinística por item" e antes de `## Tipografia`, a subseção `### Paleta de gráficos` com: (a) uma citação de origem: "Decidido em AAAA-MM-DD, na SPEC-007 da Vega (versão 0.4.0)"; (b) um parágrafo: oito cores categóricas para séries de gráfico, nos temas claro e escuro, separadas da paleta de marca e das cores de estado; a escura é **provisória** até a spec do novo tema escuro (RN-06); (c) a tabela `| Posição | Token | Variável CSS | Claro | Escuro (provisório) |` com as oito linhas, valores copiados de `src/theme/tokens.ts`; (d) a regra de uso em lista: cor pela posição da série, nunca pelo valor; no máximo oito, o resto em "Outros" na cor neutra; duas ou mais séries sempre com legenda e tabela (`ChartFrame` da Vega); cores de estado nunca como série; sem eixo duplo; (e) a regra para paleta própria: opcional; sem ela vale esta; com ela, o produto sobrescreve `--chart-1` a `--chart-8` nos dois temas e roda `checkChartPalette` nos testes (luminosidade OKLCH, croma mínimo 0,10, separação mínima de 8 em protan e deutan e 15 na visão normal entre vizinhas). Siga a quebra de linha em cerca de 95 colunas do documento. Confira: o comando `org-paleta.txt` da Verificação termina em `OK: ...`.
12. **PARE** antes do commit e do push em `../org` e peça o aval do usuário com o template `question`, mostrando a saída de `git -C ../org diff --stat` e de `git -C ../org diff -- docs/identidade-ecossistema.md`, a branch atual de `../org` e a mensagem de commit proposta `docs: paleta de gráficos da Vega 0.4.0`. Com o aval, rode `git -C ../org add docs/identidade-ecossistema.md`, `git -C ../org commit -m "docs: paleta de gráficos da Vega 0.4.0"` e `git -C ../org push` (na branch atual, ou na que o usuário indicar); sem o aval, deixe a mudança sem commit e registre isso no `tecnico.md`. Nenhum commit no repositório da Vega nesta tarefa: o commit da onda é da condução. Confira: o usuário respondeu, e `git -C ../org status --short` mostra o arquivo modificado (sem aval) ou nada (commitado com o aval).
13. Rode o bloco da Verificação inteiro de novo. Confira: código 0.
