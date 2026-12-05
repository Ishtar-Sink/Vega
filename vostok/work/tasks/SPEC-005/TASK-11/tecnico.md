<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

Monta no arquivo "Vega" os 21 componentes do lote 3, com os exports extras das pastas, como conjuntos de variantes ou componentes simples ligados às variáveis e aos estilos, e acrescenta as linhas deles no mapa de `docs/figma.md`.

**Como funciona**

O trabalho acontece no Figma, pelo `use_figma`. Cada componente é montado a partir do JSX e do CSS da pasta, com a tabela de tradução de `var(--...)` para variáveis e estilos e com instâncias de Button, IconButton, TextField e dos ícones já montados. A ordem de montagem põe antes os usados dentro do lote: Skeleton antes de LoadingState, ProgressBar antes de FocusHeader, Disclosure antes de Accordion e Topbar, Sidebar e BottomNav antes de AppShell.

Os eixos foram levantados no detalhamento: `tone` de `DisclosureTone` no Disclosure, `tone` de `CardTone` no CardLink e no CardButton, `size` de `ProseSize` no Prose, o eixo `state` nos interativos de RF-11 (Disclosure, Accordion, CardLink, CardButton e ViewSwitcher) e `state` com `default` e `loading` no FormActions. Os outros 14 são componentes simples (CB-02). São 84 variantes.

No fim, um script de leitura grava o retrato do lote em `vostok/work/tasks/SPEC-005/figma/componentes-lote3.json`. A Verificação compara o retrato com a lista literal, confere no código que as uniões ainda são as levantadas, conta os valores soltos e confere as linhas do mapa.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| Arquivo "Vega" no Figma, página de componentes | Seção `Lote 3` com os 21 componentes e a descrição de cada um | RF-08, RF-10, RF-11, RF-12, RF-13 |
| `vostok/work/tasks/SPEC-005/figma/componentes-lote3.json` | Retrato do lote, lido do Figma | Base da Verificação (CT-07, CT-13) |
| `docs/figma.md`, tabela "Componentes" | 21 linhas novas, com o lote 3, o node-id e "em dia" | Mapa do componente para o nó (RF-16, pedido pelo plano) |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| FormActions com `state` só em `default` e `loading` | Os quatro estados de interação mais `loading` | O FormActions não está na lista de interativos de RF-11; os estados de mouse e foco ficam nas instâncias de Button dentro dele |
| Sem eixos para `type` do Accordion, `placement` do BottomSheet e `mobileNav` do AppShell | Um eixo por prop de escolha | RF-10 conta só `variant`, `tone` e `size`; o risco "componentes pesados" da spec pede variantes só para essas props e os estados |
| Gradientes com as paradas ligadas a `gradient/*` e `item-palette/*` | Cor fixa no BrandLogo e no ItemSwatch | RF-20 e a decisão 16 da spec: nenhuma cor solta |
| Lista de eixos literal, conferida contra o código pelo script | Derivar os eixos só por script | As uniões têm formatos diferentes; o script acusa `codigo_divergente` se o código mudar |

**Riscos**

- O AppShell e o BottomSheet são grandes; montá-los com instâncias de Topbar, Sidebar, BottomNav e IconButton evita duplicar desenho.
- O Prose depende do Markdown renderizado; a variante mostra um título, um parágrafo, uma lista e um bloco de código com os estilos de texto do arquivo.
- A tarefa corre na mesma onda da TASK-09, que não mexe em `docs/figma.md`; as linhas deste lote entram depois das da TASK-08, de que esta depende.

**Referências**

RF-08, RF-10, RF-11, RF-12, RF-13, CT-07 e CT-13; RN-03, RN-04, RN-05, CB-02 e as decisões 14, 15 e 16 da spec. Arquivos em comum com a TASK-09, da mesma onda: nenhum.

**Como ficou**

- Seção "Lote 3" no nó `32:193` da página `0:1`, com os 21 componentes listados no mapa; 14 são componentes simples e 7 são conjuntos (Disclosure 16, Accordion 4, FormActions 2, CardLink 28, CardButton 28, ViewSwitcher 4 e Prose 2 variantes).
- Propriedades além dos eixos: `aberto` no Disclosure (mostra o conteúdo) e `gaveta` no AppShell (mostra o botão de menu do modo compacto).
- Disclosure, CardLink, CardButton e ViewSwitcher não têm regra de desabilitado nem de hover própria em todos os casos no CSS: o desabilitado usa opacidade 0,55 e o hover do Disclosure escurece a borda.
- BrandLogo e ItemSwatch usam gradiente linear de 135° com as paradas ligadas a `gradient/brand-*` e `item-palette/1-*`.
- O `resize` deixava a altura fixa nos componentes verticais e o texto dos cartões vazava; a altura passou a abraçar o conteúdo, sem mudar ids nem variantes, e os anéis de foco foram reajustados.
- A leitura do passo 6 deu `unbound: 0` nos 21 componentes.
