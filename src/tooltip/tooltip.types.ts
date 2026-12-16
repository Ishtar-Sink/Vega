import type { ComponentPropsWithRef, ReactElement } from 'react';

export interface TooltipProps extends Omit<ComponentPropsWithRef<'span'>, 'content' | 'children'> {
  /** Texto da dica. */
  content: string;
  /** O elemento que ganha a dica, um só. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  /** Lado da dica em relação ao elemento. Padrão: `bottom`. */
  placement?: 'top' | 'bottom';
}
