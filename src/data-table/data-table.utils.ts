/** Elementos da linha que respondem ao próprio clique. */
const INTERACTIVE = 'a, button, input, select, textarea, label, summary, [tabindex]';

export function joinClasses(...names: (string | undefined)[]): string {
  return names.filter(Boolean).join(' ');
}

/** Junta as linhas pela chave, na ordem em que cada grupo aparece. */
export function groupRows<T>(rows: readonly T[], keyOf: (row: T) => string): [string, T[]][] {
  const groups = new Map<string, T[]>();
  for (const row of rows) {
    const key = keyOf(row);
    const group = groups.get(key);
    if (group) group.push(row);
    else groups.set(key, [row]);
  }
  return [...groups];
}

/**
 * Diz se o clique foi na própria linha. Ela tem `tabindex`, então é o elemento interativo mais
 * próximo quando não há outro no caminho; um clique vindo de um portal nunca chega a ela.
 */
export function isRowClick(row: HTMLTableRowElement, target: EventTarget): boolean {
  return target instanceof Element && target.closest(INTERACTIVE) === row;
}

/** Diz se há texto selecionado na linha: o clique que termina uma seleção não pode acioná-la. */
export function hasSelectedText(row: HTMLTableRowElement): boolean {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0 || selection.toString() === '') return false;
  return selection.getRangeAt(0).intersectsNode(row);
}
