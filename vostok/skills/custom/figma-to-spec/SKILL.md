---
name: figma-to-spec
description: "Leva para uma spec o que foi desenhado ou editado no arquivo \"Vega\" do Figma: com o link de um frame, lê o desenho e compara com os componentes do código; sem link, varre a biblioteca inteira e compara com o retrato em docs/figma-retrato.json, listando os componentes novos, alterados e apagados. Confirma com o usuário as diferenças, cria a spec em rascunho e a refina junto com ele até o status refined. Use quando o usuário disser que editou ou desenhou algo no Figma, enviar o link de um frame do Figma, pedir para trazer, importar ou carregar os componentes do Figma, ou pedir uma spec a partir do Figma."
allowed-tools: Read Edit Bash(vostok *)
metadata:
  version: "1.0.0"
  author: "Victor Batalha"
  scripts: "vostok context load, vostok spec list, vostok spec new"
  templates: "templates/spec/new.md templates/responses/question.md templates/responses/blocker.md templates/responses/completion.md"
---

# Do Figma para a spec

Transforma o que mudou no arquivo "Vega" do Figma numa spec refinada com o usuário, sem mudar o código, o Figma, o mapa nem o retrato.

## Termos

- **Arquivo:** o arquivo "Vega" no Figma, com o link na linha `Arquivo:` do topo de `docs/figma.md`; o `fileKey` é o trecho do link depois de `/design/`. A página da biblioteca é "Fundamentos e componentes" (`0:1`).
- **Link:** o link de um frame ou componente do arquivo, com `node-id`, enviado pelo usuário.
- **Varredura:** a leitura de todos os componentes da página da biblioteca, feita quando o usuário não envia link.
- **Retrato:** `docs/figma-retrato.json`, com o nome, o nó, o número de variantes e a assinatura de cada componente da biblioteca. A tarefa que sincroniza um componente com o Figma o atualiza ([project/prototype-01]).
- **Assinatura:** o hash FNV-1a de 32 bits da estrutura de um componente, calculado pelo script do passo 4. Assinatura diferente da do retrato quer dizer componente alterado no Figma.
- **Diferença:** uma mudança achada no Figma em relação ao código: componente novo, alterado ou apagado, variante nova, valor fora das variáveis (cor, raio, espaço ou texto sem variável ou estilo) ou elemento solto.
- **Elemento solto:** um nó do desenho que não é instância de um componente do arquivo. Entra na spec como candidato a componente novo.
- **Rascunho:** a spec criada em `vostok/work/specs/draft/` pelo `vostok spec new`, com status `draft`.
- **Refinada:** a spec gerada pela skill `refine-spec` a partir do rascunho, com status `refined`.

## Regras

[figma-to-spec-01]: A skill só lê o Figma. Nunca altera `src/`, o arquivo, o mapa de `docs/figma.md` nem o retrato; quem os muda é a tarefa da spec, depois de aprovada ([project/prototype-02]).
[figma-to-spec-02]: Uma spec por pedido, com todas as diferenças que o usuário confirmar. Diferença recusada fica fora da spec e aparece na resposta.
[figma-to-spec-03]: Toda diferença na spec cita o nome do componente ou do nó, o `node-id` e o link do arquivo com esse nó.
[figma-to-spec-04]: Elemento solto entra como "candidato a componente novo", nunca como parte de um componente existente.
[figma-to-spec-05]: A spec segue até `refined` pela skill `refine-spec`, com as perguntas dela ao usuário. Esta skill nunca aprova a spec.
[figma-to-spec-06]: Sem as ferramentas do Figma conectadas, ou com o arquivo inacessível, **PARE** e responda com o template `blocker`.

## Checklist

Copie e marque o progresso:

```
- [ ] 1. Carregar o contexto
- [ ] 2. Escolher o modo
- [ ] 3. Ler o link
- [ ] 4. Varrer a biblioteca
- [ ] 5. Confirmar as diferenças
- [ ] 6. Criar o rascunho
- [ ] 7. Refinar com o usuário
- [ ] 8. Responder ao usuário
```

## Passos

### 1. Carregar o contexto

Execute:

```bash
vostok context load --skill figma-to-spec
```

### 2. Escolher o modo

Leia a linha `Arquivo:` do topo de `docs/figma.md` para o `fileKey`. Antes do primeiro `use_figma`, carregue com `get_figma_skill` a skill `figma-use`; antes do primeiro `get_design_context`, a skill `figma-design-to-code`.

- Com link no pedido, de outro `fileKey`: **PARE** e pergunte com o template `question` se o link é mesmo do arquivo "Vega".
- Com link do arquivo: siga o passo 3 e pule o 4.
- Sem link: pule o passo 3 e siga o 4.

### 3. Ler o link

Tire o `node-id` do link (`37-421` vira `37:421`). Leia o nó com `get_design_context` e `get_screenshot`. Anote:

1. Os componentes da Vega usados: o nome do componente principal de cada instância de topo, comparado com os exports de `src/index.ts` e `src/prose/index.ts`.
2. Cada instância com valor trocado à mão: preenchimento, traço, raio, espaço ou texto que não usa variável nem estilo (no `get_design_context`, valor fixo como `bg-[#f0a]` em vez de `var(--...)`). Confira se o valor existe em `src/theme/tokens.ts`; sem ele, a diferença é "token novo ou variante nova".
3. Cada elemento solto (retângulo, texto ou frame que não é instância).
4. Se o nó é um componente da página da biblioteca, compare também a assinatura dele com a do retrato, pelo script do passo 4 restrito a esse nó.

Sem nenhuma diferença, responda com o template `general` que o desenho só usa os componentes como estão no código e encerre.

### 4. Varrer a biblioteca

Rode com `use_figma` o script abaixo. Ele lê a página da biblioteca e devolve, de cada conjunto de variantes e de cada componente fora de conjunto, o nome, o nó, o número de variantes e a assinatura.

```js
function fnv(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
const pinta = (p) => p === figma.mixed ? 'mixed' : JSON.stringify(p);
function linha(n, nivel) {
  const partes = [nivel, n.type, n.name, Math.round(n.width), Math.round(n.height)];
  if ('fills' in n) partes.push(pinta(n.fills));
  if ('strokes' in n) partes.push(pinta(n.strokes));
  if ('cornerRadius' in n) partes.push(String(n.cornerRadius === figma.mixed ? 'mixed' : n.cornerRadius));
  if ('layoutMode' in n) partes.push(n.layoutMode, n.paddingLeft, n.paddingRight, n.paddingTop, n.paddingBottom, n.itemSpacing);
  if (n.boundVariables) partes.push(JSON.stringify(n.boundVariables));
  if (n.type === 'TEXT') partes.push(n.characters, String(n.textStyleId === figma.mixed ? 'mixed' : n.textStyleId));
  if ('effectStyleId' in n) partes.push(n.effectStyleId);
  if ('description' in n) partes.push(n.description);
  if (n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && !(n.parent && n.parent.type === 'COMPONENT_SET')))
    partes.push(JSON.stringify(n.componentPropertyDefinitions));
  return partes.join('|');
}
function assinatura(raiz) {
  const linhas = [];
  (function andar(n, nivel) {
    linhas.push(linha(n, nivel));
    if ('children' in n) for (const f of n.children) andar(f, nivel + 1);
  })(raiz, 0);
  return fnv(linhas.join('\n'));
}
const pagina = figma.root.children.find((p) => p.id === '0:1');
await pagina.loadAsync();
const raizes = pagina
  .findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })
  .filter((n) => n.type === 'COMPONENT_SET' || !(n.parent && n.parent.type === 'COMPONENT_SET'));
const componentes = raizes
  .map((n) => ({ nome: n.name, no: n.id, variantes: n.type === 'COMPONENT_SET' ? n.children.length : 1, assinatura: assinatura(n) }))
  .sort((a, b) => a.nome.localeCompare(b.nome));
return JSON.stringify(componentes);
```

Compare a saída com `componentes` de `docs/figma-retrato.json`, pelo nó (e pelo nome quando o nó não existir mais):

| Situação | Diferença |
|---|---|
| Nó no Figma e fora do retrato | Componente novo |
| Nó nos dois, com assinatura diferente | Componente alterado |
| Nó no retrato e fora do Figma | Componente apagado |
| Nó nos dois, com o nome diferente | Componente renomeado |

Para cada componente novo ou alterado, leia o nó com `get_design_context` e compare com `src/<pasta>/` do componente (pasta pela linha dele no mapa de `docs/figma.md`): variantes contra as props, valores contra `src/theme/tokens.ts`. Anote o que mudou em palavras (ex.: "variante `size=lg` nova", "raio do controle trocado de `radius/md` para `radius/lg`").

Sem nenhuma diferença, responda com o template `general` que a biblioteca no Figma está igual ao retrato e encerre.

### 5. Confirmar as diferenças

Mostre as diferenças na [tabela de diferenças](#tabela-de-diferenças) e pergunte, com o template `question` e numa única rodada:

1. Quais diferenças entram na spec (todas, só algumas ou nenhuma).
2. O título da spec, com uma sugestão tirada das diferenças.

**PARE** até a resposta. Com "nenhuma", encerre sem criar a spec.

### 6. Criar o rascunho

Siga os passos 5 a 7 da skill `create-spec` (`vostok/skills/default/create-spec/SKILL.md`), com o título confirmado:

```bash
vostok spec new "<Título>"
```

Preencha só as linhas `_Insira ..._` do rascunho, sem mudar o front-matter:

- Resumo: uma frase dizendo que a mudança foi desenhada no Figma, com o link (do frame ou do arquivo, na varredura).
- Contexto: o link, a origem (link ou varredura) e que o código é a fonte de verdade: a mudança segue o fluxo normal de spec.
- Recursos: um item por diferença confirmada, no formato da [tabela de diferenças](#tabela-de-diferenças); os componentes da Vega usados, no modo link; cada elemento solto como "candidato a componente novo".
- Detalhes Técnicos: o `fileKey`, o `node-id` de cada diferença, as pastas de `src/` afetadas e, se houver valor fora das variáveis, `src/theme/tokens.ts`. Lembre que a tarefa que implementar a spec atualiza o Figma, o mapa e o retrato ([project/prototype-01]).

Confira com `vostok spec list draft` que o ID aparece com o status `draft`.

### 7. Refinar com o usuário

Siga a skill `refine-spec` (`vostok/skills/default/refine-spec/SKILL.md`) a partir do passo 1, com o ID do rascunho, até a spec ficar `refined`. As rodadas de perguntas dela são feitas ao usuário, como sempre ([figma-to-spec-05]). Use o print do `get_screenshot` e a leitura do passo 3 ou 4 como fonte na investigação.

### 8. Responder ao usuário

Execute `vostok commit check` e responda com o template `completion`:

- **O que foi feito:** a spec refinada, com o ID, e as diferenças que ela cobre.
- **Pendências:** as diferenças recusadas no passo 5 e o que a `refine-spec` deixou em aberto.
- **Próximos passos:** `"aprova a SPEC-NNN" (skill approve-spec)`.

## Formatos de resposta

Respostas ao usuário usam os templates de `templates/responses/`. Formatos próprios desta skill:

### Tabela de diferenças

```markdown
| # | Diferença | Componente ou nó | Nó | O que mudou |
|---|---|---|---|---|
| 1 | Alterado | Button | 15:133 | Variante `variant=danger` nova |
| 2 | Elemento solto | Selo promocional | 37:481 | Retângulo sem componente: candidato a componente novo |
```
