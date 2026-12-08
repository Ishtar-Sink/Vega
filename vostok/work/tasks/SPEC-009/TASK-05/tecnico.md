<!-- Escrito no planejamento com o que a tarefa vai fazer e enriquecido na conclusão com o que foi feito. -->

**Em uma frase**

A `Sidebar` ganha o slot `children` entre a navegação e o rodapé. A parte do Figma (Sidebar com 8 itens, 3 itens de rodapé e o slot, e o `SlotPlaceholder`) vem no lote da TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-05.md`.

**Como funciona**

No código, `children` é desenhado num `div` próprio, filho do `aside`, depois da `nav` e antes do rodapé. Sem `children`, nada muda: a `nav` continua ocupando o espaço livre e empurrando o rodapé para o fim. Com `children`, a `nav` recebe a classe `navWithSlot` e passa a ocupar só o que precisa, e o slot fica logo abaixo dela, ocupa o resto e rola sozinho; o rodapé continua no fim.

O Figma desta tarefa (`SlotPlaceholder`, `Sidebar/Item`, Sidebar `33:294`, mapa, retrato e leituras) não é feito aqui: vem no lote da TASK-14, pelo roteiro `figma/roteiro/TASK-05.md`.

**O que muda**

| Onde | O que muda | Por quê |
|---|---|---|
| `src/app-shell/sidebar.types.ts`, `SidebarProps` | `children?: ReactNode` com JSDoc | RF-26, RN-02 |
| `src/app-shell/sidebar.tsx`, `Sidebar` | `div` do slot entre a `nav` e o rodapé; classe `navWithSlot` na `nav` com slot | RF-26, CT-26 |
| `src/app-shell/sidebar.module.css` | `.navWithSlot` e `.slot`, só com tokens | RF-26, RNF-02 |
| `src/app-shell/sidebar.test.tsx` | Testes da posição do slot, do desenho sem slot, do axe e dos tokens | CT-26, RN-02, RNF-01, RNF-02 |

**Decisões**

| Decisão | Descartado | Motivo |
|---|---|---|
| Slot num `div` próprio fora da `nav`. | Slot dentro da `nav`, depois da lista. | O conteúdo do slot não é navegação principal; dentro da `nav` ele entraria no marco "Principal" para o leitor de tela. |
| Classe `navWithSlot` só com `children`. | Mudar a `.nav` para todos. | Sem `children` o desenho fica idêntico (RN-02); com ele, o grupo fica colado aos itens, como no piloto, e não no fundo junto do rodapé. |

**Como foi verificado**

Os 23 testes de `Sidebar` e `AppShell` passam (posição do slot, desenho sem slot, axe com slot e estilos só com tokens), junto com TypeScript, ESLint e Prettier e a conferência de 200 linhas. O print `sidebar-slot.png` foi conferido pelo usuário.

**Riscos**

- O conteúdo do slot rola sozinho com `overflow-y: auto`; um conteúdo muito alto com muitos itens pode dividir a altura com a `nav`, que encolhe e rola (`flex: 0 1 auto`).

**Referências**

RF-15, RF-21, RF-26; CT-15, CT-26; RN-02; RNF-01, RNF-02, RNF-05. O Figma (RF-15, RF-21, CT-15 e a parte do RF-26 e do CT-26) é feito em lote pela TASK-14, pelo roteiro `vostok/work/tasks/SPEC-009/figma/roteiro/TASK-05.md`; o `SlotPlaceholder` criado nele é reutilizado pela TASK-14, pela TASK-15 e pela TASK-17.
