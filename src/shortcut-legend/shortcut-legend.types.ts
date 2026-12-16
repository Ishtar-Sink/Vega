import type { ComponentPropsWithRef } from 'react';

/** Um atalho da legenda. */
export interface ShortcutItem {
  /** Teclas do atalho, na ordem em que são pressionadas. */
  keys: readonly string[];
  /** O que o atalho faz. */
  description: string;
}

export interface ShortcutLegendProps extends Omit<ComponentPropsWithRef<'ul'>, 'children'> {
  /** Nome acessível da lista. */
  label: string;
  /** Atalhos, na ordem em que aparecem. */
  items: readonly ShortcutItem[];
  /** `inline` quebra em linha; `grid` alinha teclas e descrições em colunas. Padrão: `inline`. */
  layout?: 'inline' | 'grid';
}
