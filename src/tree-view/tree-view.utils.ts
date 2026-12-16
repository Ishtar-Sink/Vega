import type { TreeNode } from './tree-view.types';

/** Nó que aparece na tela, com o pai dele para a seta à esquerda. */
export interface VisibleNode {
  node: TreeNode;
  parentId: string | undefined;
}

export function hasChildren(node: TreeNode): boolean {
  return (node.children?.length ?? 0) > 0;
}

export function collectVisible(
  nodes: readonly TreeNode[],
  expanded: ReadonlySet<string>,
  parentId?: string,
): VisibleNode[] {
  return nodes.flatMap((node) => {
    const open = hasChildren(node) && expanded.has(node.id);
    return [
      { node, parentId },
      ...(open ? collectVisible(node.children ?? [], expanded, node.id) : []),
    ];
  });
}

export function findByInitial(
  visible: readonly VisibleNode[],
  from: number,
  letter: string,
): string | undefined {
  const ordered = [...visible.slice(from + 1), ...visible.slice(0, from + 1)];
  const found = ordered.find(
    ({ node }) => node.label.charAt(0).toLowerCase() === letter.toLowerCase(),
  );
  return found?.node.id;
}
