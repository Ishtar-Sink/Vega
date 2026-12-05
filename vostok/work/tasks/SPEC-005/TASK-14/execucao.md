### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (RF-06 a RF-09 com os lotes, RF-12, RF-16, RN-05, CB-04, CT-08, CT-17, "Contratos e interfaces")
- `docs/figma.md` (seção "## Componentes", com as linhas gravadas pelas TASK-06, 07, 08, 10, 11 e 12)
- `src/index.ts` (componentes exportados)
- `src/prose/index.ts` (export do Prose, pelo subcaminho `@ishtar-sink/vega/prose`)
- `vostok/work/tasks/SPEC-005/figma/arquivo.json` (`url` do arquivo "Vega")
- `vostok/work/tasks/SPEC-005/figma/componentes-icones.json`, `componentes-lote1a.json`, `componentes-lote1b.json`, `componentes-lote2.json`, `componentes-lote3.json` e `componentes-lote4.json` (retratos dos lotes, com `unbound` por componente)

### Mudar

- `vostok/work/tasks/SPEC-005/figma/conferencia.json` (criar): retrato de todos os componentes do arquivo inteiro, com a página, o `id` e a contagem de valores sem variável ou estilo ligado de cada um (RF-12, CT-08).
- `docs/figma.md` (alterar): acerta a tabela "Componentes" quando a conferência apontar linha faltando, sobrando, repetida, com lote ou nó errado, ou componente desatualizado (RF-16, CT-17, CB-04).

### Passos

Nenhum passo muda `src/` (RN-01). Só a tabela da seção "## Componentes" de `docs/figma.md` pode mudar; as demais seções ficam como estão.

1. Figma (ler): carregue, com `get_figma_skill`, as skills `figma-use` e `figma-generate-library`, antes do primeiro `use_figma`. Adapte só a forma de devolver o valor do script abaixo ao que a `figma-use` mandar; a lógica fica igual. Confira: as duas skills carregadas.
2. Figma (ler, arquivo inteiro): rode com `use_figma` o script abaixo, trocando `<URL_ARQUIVO>` pelo `url` de `vostok/work/tasks/SPEC-005/figma/arquivo.json`. Ele percorre todas as páginas, pega cada conjunto de variantes e cada componente fora de conjunto e conta, no componente e em todos os descendentes, os preenchimentos, traços, raios, paddings, gaps e textos sem variável ou estilo ligado (valores 0 não contam; o próprio nó do conjunto de variantes não conta, só as variantes). Também conta os nós cujo nome termina em "(cópia do teste)", que a TASK-13 deveria ter apagado. Grave o objeto devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/conferencia.json`. Confira: o JSON tem `componentes` com 95 itens ou mais, `unbound` e `copias_de_teste`.

   ```js
   const URL_ARQUIVO = '<URL_ARQUIVO>';
   await figma.loadAllPagesAsync();
   const ligada = (n, campo) => Boolean(n.boundVariables && n.boundVariables[campo]);
   function pinturasSoltas(pinturas, estilo) {
     if (typeof estilo === 'string' && estilo !== '') return 0;
     if (pinturas === figma.mixed) return 1;
     let c = 0;
     for (const p of pinturas) {
       if (p.visible === false) continue;
       if (p.type === 'SOLID') {
         if (!(p.boundVariables && p.boundVariables.color)) c++;
       } else if (p.type.startsWith('GRADIENT_')) {
         for (const s of p.gradientStops) if (!(s.boundVariables && s.boundVariables.color)) c++;
       }
     }
     return c;
   }
   function soltos(n) {
     let c = 0;
     if ('fills' in n) c += pinturasSoltas(n.fills, n.fillStyleId);
     if ('strokes' in n) c += pinturasSoltas(n.strokes, n.strokeStyleId);
     for (const f of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'])
       if (f in n && typeof n[f] === 'number' && n[f] > 0 && !ligada(n, f)) c++;
     if ('layoutMode' in n && n.layoutMode !== 'NONE') {
       const campos = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing'];
       if (n.layoutWrap === 'WRAP') campos.push('counterAxisSpacing');
       for (const f of campos) if (n[f] !== 0 && !ligada(n, f)) c++;
     }
     if (n.type === 'TEXT') {
       if (n.textStyleId === figma.mixed)
         c += n.getStyledTextSegments(['textStyleId']).filter((s) => s.textStyleId === '').length;
       else if (n.textStyleId === '') c++;
     }
     return c;
   }
   function pagina(n) {
     while (n && n.type !== 'PAGE') n = n.parent;
     return n ? n.name : null;
   }
   const raizes = figma.root
     .findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })
     .filter((n) => n.type === 'COMPONENT_SET' || !(n.parent && n.parent.type === 'COMPONENT_SET'));
   const componentes = raizes.map((n) => {
     let u = n.type === 'COMPONENT_SET' ? 0 : soltos(n);
     for (const d of n.findAll()) u += soltos(d);
     return { name: n.name, id: n.id, type: n.type, page: pagina(n), unbound: u };
   });
   return {
     url: URL_ARQUIVO,
     componentes,
     total: componentes.length,
     unbound: componentes.reduce((a, c) => a + c.unbound, 0),
     copias_de_teste: figma.root.findAll((n) => n.name.endsWith('(cópia do teste)')).length,
   };
   ```

3. Verificação (rodar a primeira vez): rode o bloco da Verificação e guarde a saída. Confira: com código 0, vá para o passo 6; com código 1, siga os passos 4 e 5 na ordem, linha a linha da saída.
4. Figma ou retratos (parar ou limpar), pelas linhas da saída do passo 3:
   - `copias_de_teste=` com valor acima de 0: apague com `use_figma` cada nó cujo nome termina em "(cópia do teste)" (`node.remove()`) e repita o passo 2. Confira: `copias_de_teste=0` na nova rodada.
   - `retrato_faltando: componentes-<lote>.json`, `unbound_lotes=` ou `unbound_arquivo=` com valor acima de 0, ou `repetidos_no_figma=` com valor acima de 0: **PARE** sem mudar o Figma e avise o usuário, citando o lote e os componentes com `unbound` acima de 0 em `conferencia.json` ou o nome repetido; a correção é da tarefa do lote, não desta.
5. `docs/figma.md` (alterar), só na tabela da seção "## Componentes", no mesmo formato e na mesma ordem das linhas existentes, pelas linhas da saída do passo 3:
   - `faltando: <Nome>` com `<Nome>` em `conferencia.json`: acrescente a linha `| <Nome> | <lote> | <id de conferencia.json, no formato das linhas existentes> | em dia |`, com o lote da lista de RF-06 a RF-09 da spec (ícones no lote 4).
   - `faltando: <Nome>` sem `<Nome>` em `conferencia.json`: acrescente a linha `| <Nome> | <lote> | - | faltante |` (RN-05), **PARE** e avise o usuário que o componente não está no Figma; a tarefa do lote dele precisa ser retomada.
   - `sobrando: <Nome>` ou `toast_region_na_tabela`: remova a linha.
   - `duplicado: <Nome>`: mantenha só a linha com o `id` de `conferencia.json` e remova as demais.
   - `lote_divergente: <Nome> tabela=<x> spec=<y>`: troque o lote da linha por `<y>`.
   - `no_divergente: <Nome> tabela=<x> figma=<y>`: troque o nó da linha por `<y>`, no formato das linhas existentes.
   - `estado_divergente: <Nome> tabela=<x> esperado=<y>`: troque o estado da linha por `<y>` (`desatualizado` quando a pasta do componente em `src/` mudou depois da aprovação da spec, CB-04; `em dia` nos demais casos).
   Confira: rode a Verificação de novo; repita este passo até ela terminar com código 0.
6. Verificação (rodar a última vez): rode o bloco da Verificação. Confira: código 0, `faltando=0`, `estado_divergente=0`, `unbound_lotes=0`, `unbound_arquivo=0` e `copias_de_teste=0`.
