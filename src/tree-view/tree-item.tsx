import type { ReactNode } from 'react';
import styles from './tree-view.module.css';
import type { RenderTreeLink, TreeNode } from './tree-view.types';
import { hasChildren } from './tree-view.utils';

/** O que cada nó recebe da árvore. */
export interface TreeItemContext {
  expanded: ReadonlySet<string>;
  selected: string | undefined;
  focusedId: string | undefined;
  renderLink: RenderTreeLink | undefined;
  toggle: (id: string) => void;
  choose: (id: string) => void;
}

function NodeLabel({ node, context }: { node: TreeNode; context: TreeItemContext }) {
  if (node.href === undefined) return <span className={styles.label}>{node.label}</span>;
  const current = context.selected === node.id ? ('page' as const) : undefined;
  if (context.renderLink) {
    return context.renderLink(node, {
      className: styles.label ?? '',
      'aria-current': current,
      tabIndex: -1,
      children: node.label,
    });
  }
  return (
    <a href={node.href} className={styles.label} aria-current={current} tabIndex={-1}>
      {node.label}
    </a>
  );
}

export function TreeItem({
  node,
  level,
  context,
}: {
  node: TreeNode;
  level: number;
  context: TreeItemContext;
}) {
  const branch = hasChildren(node);
  const open = branch && context.expanded.has(node.id);
  const twist: ReactNode = branch ? (
    // A seta é só um atalho do mouse; o teclado abre e fecha pelas setas da árvore.
    <span
      className={styles.twist}
      aria-hidden="true"
      data-open={open}
      onClick={(event) => {
        event.stopPropagation();
        context.toggle(node.id);
      }}
    >
      ›
    </span>
  ) : (
    <span className={styles.twist} aria-hidden="true" />
  );
  return (
    <li
      role="treeitem"
      aria-level={level}
      aria-expanded={branch ? open : undefined}
      aria-selected={context.selected === node.id}
      tabIndex={context.focusedId === node.id ? 0 : -1}
      data-node-id={node.id}
      className={styles.item}
    >
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- o clique na linha só escolhe o nó; o foco e as teclas ficam no treeitem */}
      <div
        className={styles.row}
        onClick={() => {
          context.choose(node.id);
        }}
      >
        {twist}
        {node.icon === undefined ? null : (
          <span className={styles.icon} aria-hidden="true">
            {node.icon}
          </span>
        )}
        <NodeLabel node={node} context={context} />
        {node.badge === undefined ? null : <span className={styles.badge}>{node.badge}</span>}
        {node.meta === undefined ? null : <span className={styles.meta}>{node.meta}</span>}
      </div>
      {open ? (
        <ul role="group" className={styles.group}>
          {(node.children ?? []).map((child) => (
            <TreeItem key={child.id} node={child} level={level + 1} context={context} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}
