### Ler

- `vostok/work/specs/refined/SPEC-009-componentes-da-vega-para-o-painel-do-vostok.md` (RF-14, RF-21, CT-14, RN-02, RNF-01, RNF-05)
- `vostok/work/tasks/SPEC-009/TASK-07/tecnico.md`
- `src/icons/interface-icons.tsx` (import do `lucide-react`, `createIcon` e os grupos comentados), `src/icons/index.ts`, `src/icons/icon.types.ts` (`size` 16, 20 ou 24)
- `src/icons/interface-icons.test.tsx` (`ICON_NAMES`, o teste `exporta os 36 ícones da primeira leva` e o `it.each`)

### Mudar

- `src/icons/interface-icons.test.tsx` (alterar): `FileIcon` e `KanbanIcon` em `ICON_NAMES`, a contagem de 38 ícones e a reexportação pelo índice (CT-14).
- `src/icons/interface-icons.tsx` (alterar): `FileIcon` e `KanbanIcon` com `createIcon`, a partir de `File` e `Kanban` do `lucide-react` (RF-14).
- `src/icons/index.ts` (alterar): reexporta `FileIcon` e `KanbanIcon`, para a TASK-16 publicá-los pelo `export * from './icons'` (RF-14).

### Passos

1. `src/icons/interface-icons.test.tsx` (alterar):
   - Acrescente `'FileIcon'` e `'KanbanIcon'` ao fim de `ICON_NAMES`; o `it.each` passa a cobri-los (CT-14: `aria-hidden`, `currentColor`, 20 px, `ref`).
   - Troque o nome do teste `exporta os 36 ícones da primeira leva` por `exporta os 38 ícones de interface`, sem mudar o corpo.
   - Acrescente `import * as iconIndex from './index';` e, no fim do `describe`, `it('reexporta FileIcon e KanbanIcon pelo índice dos ícones')`: `expect(iconIndex.FileIcon).toBe(icons.FileIcon)` e `expect(iconIndex.KanbanIcon).toBe(icons.KanbanIcon)`.
   Confira: `pnpm vitest run src/icons` falha em `exporta os 38 ícones de interface`.

2. `src/icons/interface-icons.tsx` (alterar): no import do `lucide-react`, acrescente `File` e `Kanban` na ordem alfabética da lista (`File` depois de `Eye`, `Kanban` depois de `Info`). Depois do grupo `// estudo`, acrescente uma linha em branco, o comentário `// documentos e quadros` e as linhas `export const FileIcon = createIcon(File, 'FileIcon');` e `export const KanbanIcon = createIcon(Kanban, 'KanbanIcon');`. Confira: `pnpm vitest run src/icons/interface-icons.test.tsx` falha só em `reexporta FileIcon e KanbanIcon pelo índice dos ícones`.

3. `src/icons/index.ts` (alterar): no bloco `export { ... } from './interface-icons';`, depois de `TrashIcon,`, acrescente `FileIcon,` e `KanbanIcon,`. Rode `pnpm exec prettier --write src/icons`. Não mexa em `src/index.ts`: a TASK-16 cuida dele. Confira: `pnpm vitest run src/icons` passa inteiro.

4. Verificação do código (rodar): rode os comandos da Verificação até a contagem de linhas. Confira: todos com código 0.
