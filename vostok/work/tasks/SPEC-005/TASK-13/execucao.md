### Ler

- `vostok/work/specs/refined/SPEC-005-biblioteca-da-vega-no-figma-com-ida-e-volta.md` (RF-18, RN-02, FA-04, CB-03, CT-16)
- `docs/figma.md` (seção "Do Figma para o código", gravada pela TASK-02: é o roteiro seguido no teste)
- `vostok/work/tasks/SPEC-005/figma/arquivo.json` (`fileKey` e `url` do arquivo "Vega", gravados pela TASK-01)
- `vostok/work/tasks/SPEC-005/figma/telas.json` (`id` do frame da tela de formulário, gravado pela TASK-09)
- `vostok/skills/default/create-spec/SKILL.md` (passos 5 a 7: criar e preencher o rascunho)
- `vostok/templates/spec/new.md` (seções do rascunho)
- `src/index.ts` (nomes exportados, para comparar com as instâncias do frame)
- `src/button/button.tsx` (`ButtonVariant` e `size`, para descrever a diferença do botão)
- `src/theme/tokens.ts` (cores do tema, para confirmar que a cor nova do botão não é token)

### Mudar

- `vostok/work/tasks/SPEC-005/figma/caminho-de-volta.json` (criar): retrato do teste do caminho de volta, com o link da cópia, os componentes usados, a diferença do botão, o elemento solto, o texto da spec em rascunho gerada e o frame original antes e depois (RF-18, CT-16, CB-03).
- `vostok/config/sequences.yml` (alterar): avançado pelo `vostok spec new` do teste; o contador é mantido, porque o agente não edita config/ e o ID gasto não é reaproveitado.

### Passos

Nenhum passo muda `src/` nem o frame original (RN-01, RN-02). A cópia do frame e a spec em rascunho existem só durante o teste e são apagadas nos passos 9 e 10; o contador de specs em `vostok/config/sequences.yml`, avançado pelo `vostok spec new`, fica como está.

1. Figma (ler): carregue, com `get_figma_skill`, as skills `figma-use` e `figma-design-to-code`, antes do primeiro `use_figma`. Adapte só a forma de devolver o valor dos scripts abaixo ao que a `figma-use` mandar; a lógica fica igual. Confira: as duas skills carregadas.
2. `vostok/work/tasks/SPEC-005/figma/arquivo.json` e `vostok/work/tasks/SPEC-005/figma/telas.json` (ler): anote `url` de `arquivo.json` e o `id` do frame da tela de formulário em `telas.json`. Confira: os dois valores existem; sem eles, **PARE** e avise que a TASK-01 ou a TASK-09 não gravou o retrato.
3. Figma (alterar a cópia): rode com `use_figma` o script abaixo, trocando `<ID_FORMULARIO>` e `<URL_ARQUIVO>` pelos valores do passo 2. Ele tira o retrato do frame original, duplica o frame ao lado, troca à mão o preenchimento do primeiro Button da cópia pela cor solta `#ff00aa` (fora dos tokens) e acrescenta na cópia o retângulo solto "Selo promocional", sem componente. Grave o objeto devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/caminho-de-volta.json`. Confira: o JSON tem `link`, `copia.id`, `componentes_usados` com ao menos `Button` e `original_antes` não vazio; se o script lançar "a cópia não tem instância de Button", apague a cópia criada e **PARE**, avisando que a tela de formulário da TASK-09 não tem botão.

   ```js
   const ORIGINAL_ID = '<ID_FORMULARIO>';
   const URL_ARQUIVO = '<URL_ARQUIVO>';
   async function nomeDoComponente(inst) {
     const m = await inst.getMainComponentAsync();
     if (!m) return null;
     return m.parent && m.parent.type === 'COMPONENT_SET' ? m.parent.name : m.name;
   }
   async function retrato(raiz) {
     const linhas = [];
     async function andar(n, nivel) {
       const partes = [nivel, n.type, n.name, Math.round(n.width), Math.round(n.height)];
       if (n.type === 'INSTANCE') {
         const m = await n.getMainComponentAsync();
         partes.push(m ? m.id : '-');
       }
       if (n.type === 'TEXT') partes.push(n.characters);
       if ('fills' in n) partes.push(typeof n.fills === 'symbol' ? 'mixed' : JSON.stringify(n.fills));
       linhas.push(partes.join('|'));
       if ('children' in n) for (const f of n.children) await andar(f, nivel + 1);
     }
     await andar(raiz, 0);
     return linhas;
   }
   function instanciasDeTopo(raiz) {
     const achadas = [];
     function andar(n) {
       if (n.type === 'INSTANCE') { achadas.push(n); return; }
       if ('children' in n) for (const f of n.children) andar(f);
     }
     for (const f of raiz.children) andar(f);
     return achadas;
   }
   const original = await figma.getNodeByIdAsync(ORIGINAL_ID);
   if (!original) throw new Error('frame original não encontrado');
   const original_antes = await retrato(original);
   const copia = original.clone();
   copia.name = original.name + ' (cópia do teste)';
   copia.x = original.x + original.width + 200;
   copia.y = original.y;
   const topo = instanciasDeTopo(copia);
   let botao = null;
   for (const i of topo) if ((await nomeDoComponente(i)) === 'Button') { botao = i; break; }
   if (!botao) throw new Error('a cópia não tem instância de Button');
   botao.fills = [{ type: 'SOLID', color: { r: 1, g: 0, b: 170 / 255 } }];
   const solto = figma.createRectangle();
   solto.name = 'Selo promocional';
   solto.resize(120, 32);
   solto.fills = [{ type: 'SOLID', color: { r: 1, g: 0.8, b: 0 } }];
   copia.appendChild(solto);
   const usados = [...new Set(await Promise.all(topo.map(nomeDoComponente)))].filter(Boolean).sort();
   return {
     link: URL_ARQUIVO.replace(/\?.*$/, '') + '?node-id=' + copia.id.replace(':', '-'),
     original: { id: original.id, name: original.name },
     copia: { id: copia.id, name: copia.name },
     botao: { id: botao.id, componente: 'Button', cor_nova: '#ff00aa' },
     elemento_solto: { id: solto.id, name: solto.name, type: solto.type },
     componentes_usados: usados,
     original_antes,
   };
   ```

4. Figma (print): tire o print da cópia com `get_screenshot` (nó `copia.id`) e guarde a imagem para a evidência `copia-alterada.png`. Confira: o print mostra o botão em magenta e o retângulo amarelo "Selo promocional".
5. Caminho de volta (ler): siga a seção "Do Figma para o código" de `docs/figma.md` com o `link` do JSON, como se o usuário o tivesse enviado: leia a cópia com `get_design_context` (o `fileKey` e o `node-id` vêm do link) e com `get_screenshot`, e compare cada elemento com os componentes exportados em `src/index.ts`. Anote: os componentes da Vega usados (instâncias de topo), a diferença do Button (preenchimento `#ff00aa`, que não está em `src/theme/tokens.ts` nem é valor de `ButtonVariant`) e o elemento sem componente ("Selo promocional"). Confira: a lista de componentes anotada é igual a `componentes_usados` do JSON; se diferir, refaça a leitura antes de seguir.
6. `vostok/work/specs/draft/` (criar o rascunho): rode `vostok spec new "Formulário com botão alterado no Figma"` e anote o ID e o caminho da saída `SPEC-NNN criada em <caminho>`. Confira: `vostok spec list draft` mostra o ID com o status `draft`.
7. `vostok/work/specs/draft/SPEC-NNN-formulario-com-botao-alterado-no-figma.md` (alterar): preencha, como no passo 6 da skill `create-spec`, só as linhas `_Insira ..._`, sem mudar o front-matter:
   - resumo: "Mudança desenhada no Figma no frame <link>, a partir da tela de formulário das telas de exemplo.";
   - Contexto: o link do frame, dizendo que o código é a fonte de verdade e que a mudança segue o fluxo normal de spec;
   - Recursos: um item "Componentes da Vega usados: <nomes do passo 5, separados por vírgula>", um item "Button: preenchimento `#ff00aa`, fora dos tokens de `src/theme/tokens.ts` (variante nova ou token novo)" e um item "Selo promocional (retângulo sem componente): candidato a componente novo";
   - Detalhes Técnicos: o `fileKey`, o `node-id` da cópia e os caminhos `src/button/` e `src/theme/tokens.ts`.
   As demais seções ficam com o texto do template. Confira: o arquivo cita o link, cada nome de `componentes_usados`, `Button` com `#ff00aa`, "Selo promocional" e "componente novo".
8. `vostok/work/tasks/SPEC-005/figma/caminho-de-volta.json` (alterar): grave o texto do rascunho no retrato, antes de apagá-lo, trocando o caminho final pelo do passo 6. Confira: o JSON ganhou `spec_rascunho.arquivo` e `spec_rascunho.texto`.

   ```bash
   node --input-type=module -e '
   import { readFileSync, writeFileSync } from "node:fs";
   const p = "vostok/work/tasks/SPEC-005/figma/caminho-de-volta.json";
   const r = JSON.parse(readFileSync(p, "utf8"));
   r.spec_rascunho = { arquivo: process.argv[1], texto: readFileSync(process.argv[1], "utf8") };
   writeFileSync(p, JSON.stringify(r, null, 2) + "\n");
   ' vostok/work/specs/draft/SPEC-NNN-formulario-com-botao-alterado-no-figma.md
   ```

9. Figma (apagar a cópia): rode com `use_figma` o script abaixo, trocando `<ID_COPIA>` e `<ID_FORMULARIO>` pelos ids do JSON e colando antes dele a mesma função `retrato` do passo 3, sem mudança. Grave o objeto devolvido, sem edição, em `vostok/work/tasks/SPEC-005/figma/caminho-de-volta-depois.json`. Confira: `copia_existe` é `false`.

   ```js
   const copia = await figma.getNodeByIdAsync('<ID_COPIA>');
   if (copia) copia.remove();
   const original = await figma.getNodeByIdAsync('<ID_FORMULARIO>');
   return {
     copia_existe: Boolean(await figma.getNodeByIdAsync('<ID_COPIA>')),
     original_depois: await retrato(original),
   };
   ```

10. `vostok/work/specs/draft/SPEC-NNN-formulario-com-botao-alterado-no-figma.md` (remover): apague o rascunho com `rm` no caminho do passo 6. O contador de specs em `vostok/config/sequences.yml`, avançado pelo `vostok spec new` do passo 6, fica como está: não o edite nem o volte. Confira: `vostok spec list draft` mostra só as specs em rascunho de antes do teste (a mesma saída do baseline).
11. `vostok/work/tasks/SPEC-005/figma/caminho-de-volta.json` (alterar): junte o resultado do passo 9 ao retrato e apague o arquivo intermediário. Confira: o JSON tem `depois.copia_existe` e `depois.original_depois`, e `caminho-de-volta-depois.json` não existe mais.

   ```bash
   node --input-type=module -e '
   import { readFileSync, writeFileSync, rmSync } from "node:fs";
   const p = "vostok/work/tasks/SPEC-005/figma/caminho-de-volta.json";
   const d = "vostok/work/tasks/SPEC-005/figma/caminho-de-volta-depois.json";
   const r = JSON.parse(readFileSync(p, "utf8"));
   r.depois = JSON.parse(readFileSync(d, "utf8"));
   writeFileSync(p, JSON.stringify(r, null, 2) + "\n");
   rmSync(d);
   '
   ```

12. Verificação (rodar): rode o bloco da Verificação. Confira: termina com código 0 e todas as linhas com o valor esperado.
