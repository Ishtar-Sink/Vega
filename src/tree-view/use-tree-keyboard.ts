import type { KeyboardEvent } from 'react';
import { findByInitial, hasChildren, type VisibleNode } from './tree-view.utils';

interface TreeKeyboardOptions {
  visible: readonly VisibleNode[];
  expanded: ReadonlySet<string>;
  focusedId: string | undefined;
  focusNode: (id: string | undefined) => void;
  toggle: (id: string) => void;
  activate: (id: string) => void;
}

/** Teclas do padrão `tree` da ARIA, a partir do nó em foco. */
export function useTreeKeyboard({
  visible,
  expanded,
  focusedId,
  focusNode,
  toggle,
  activate,
}: TreeKeyboardOptions) {
  const isOpen = ({ node }: VisibleNode) => hasChildren(node) && expanded.has(node.id);

  function handleArrowRight(entry: VisibleNode, index: number) {
    if (!hasChildren(entry.node)) return;
    if (isOpen(entry)) focusNode(visible[index + 1]?.node.id);
    else toggle(entry.node.id);
  }

  function handleArrowLeft(entry: VisibleNode) {
    if (isOpen(entry)) toggle(entry.node.id);
    else focusNode(entry.parentId);
  }

  return function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const index = visible.findIndex((entry) => entry.node.id === focusedId);
    const entry = visible[index];
    if (!entry || event.altKey || event.ctrlKey || event.metaKey) return;
    const handlers: Record<string, () => void> = {
      ArrowRight: () => {
        handleArrowRight(entry, index);
      },
      ArrowLeft: () => {
        handleArrowLeft(entry);
      },
      ArrowDown: () => {
        focusNode(visible[index + 1]?.node.id);
      },
      ArrowUp: () => {
        focusNode(visible[index - 1]?.node.id);
      },
      Home: () => {
        focusNode(visible[0]?.node.id);
      },
      End: () => {
        focusNode(visible.at(-1)?.node.id);
      },
      Enter: () => {
        activate(entry.node.id);
      },
    };
    const handler = handlers[event.key];
    if (handler) {
      event.preventDefault();
      handler();
      return;
    }
    if (event.key.length !== 1 || event.key === ' ') return;
    focusNode(findByInitial(visible, index, event.key));
  };
}
