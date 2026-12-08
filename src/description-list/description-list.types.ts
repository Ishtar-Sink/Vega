import type { ComponentPropsWithRef, ReactNode } from 'react';

export interface DescriptionListItem {
  /** Rótulo do par, desenhado no `dt`. */
  label: string;
  /** Valor do par, texto ou elemento, desenhado no `dd`. */
  value: ReactNode;
}

export interface DescriptionListProps extends Omit<ComponentPropsWithRef<'dl'>, 'children'> {
  /** Pares de rótulo e valor, na ordem de exibição. */
  items: readonly DescriptionListItem[];
}
