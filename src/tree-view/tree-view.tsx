import { useCallback, useRef, useState } from 'react';
import type { FocusEvent } from 'react';
import { attachRef } from '../popover/popover.utils';
import { TreeItem, type TreeItemContext } from './tree-item';
import styles from './tree-view.module.css';
import type { TreeViewProps } from './tree-view.types';
import { collectVisible } from './tree-view.utils';
import { useTreeKeyboard } from './use-tree-keyboard';

export type { RenderTreeLink, TreeNode, TreeViewProps } from './tree-view.types';

/** Árvore com o padrão `tree` da ARIA: setas abrem, fecham e movem; a letra busca o próximo nó. */
export function TreeView({
  label,
  nodes,
  expanded,
  onExpandedChange,
  selected,
  onSelect,
  renderLink,
  className,
  ref,
  onKeyDown,
  onFocus,
  ...rest
}: TreeViewProps) {
  const root = useRef<HTMLUListElement>(null);
  const open = new Set(expanded);
  const visible = collectVisible(nodes, open);
  const [focusedState, setFocusedState] = useState<string | undefined>(selected);
  const focusedId = visible.some((entry) => entry.node.id === focusedState)
    ? focusedState
    : (visible.find((entry) => entry.node.id === selected) ?? visible[0])?.node.id;

  const attachRoot = useCallback(
    (node: HTMLUListElement) => {
      root.current = node;
      const detach = attachRef(ref, node);
      return () => {
        root.current = null;
        detach();
      };
    },
    [ref],
  );

  function findItem(id: string): HTMLElement | undefined {
    const items = root.current?.querySelectorAll<HTMLElement>('[data-node-id]') ?? [];
    return Array.from(items).find((item) => item.dataset.nodeId === id);
  }

  function focusNode(id: string | undefined) {
    if (id === undefined) return;
    setFocusedState(id);
    findItem(id)?.focus();
  }

  function toggle(id: string) {
    onExpandedChange(open.has(id) ? expanded.filter((value) => value !== id) : [...expanded, id]);
  }

  function choose(id: string) {
    focusNode(id);
    onSelect?.(id);
  }

  /** O clique no link sobe até a linha, que chama `choose`; sem link, a escolha é direta. */
  function activate(id: string) {
    const link = findItem(id)?.querySelector<HTMLElement>(':scope > div a[href]');
    if (link) link.click();
    else onSelect?.(id);
  }

  function handleFocus(event: FocusEvent<HTMLUListElement>) {
    onFocus?.(event);
    const id = (event.target as HTMLElement).dataset.nodeId;
    if (id !== undefined) setFocusedState(id);
  }

  const handleKeyDown = useTreeKeyboard({
    visible,
    expanded: open,
    focusedId,
    focusNode,
    toggle,
    activate,
  });

  const context: TreeItemContext = {
    expanded: open,
    selected,
    focusedId,
    renderLink,
    toggle,
    choose,
  };
  return (
    <ul
      {...rest}
      ref={attachRoot}
      role="tree"
      aria-label={label}
      className={[styles.tree, className].filter(Boolean).join(' ')}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) handleKeyDown(event);
      }}
      onFocus={handleFocus}
    >
      {nodes.map((node) => (
        <TreeItem key={node.id} node={node} level={1} context={context} />
      ))}
    </ul>
  );
}
