import type { ComponentPropsWithRef, ReactNode } from 'react';

/** Textos da coluna, sobrescrevíveis por quem usa. */
export interface BoardColumnLabels {
  /** Texto mostrado quando a coluna não tem cartões. */
  empty: string;
}

export interface BoardColumnProps extends Omit<
  ComponentPropsWithRef<'section'>,
  'title' | 'children'
> {
  /** Título da coluna; também dá o nome da região. */
  title: string;
  /** Tom do ponto ao lado do título; o título continua sendo a pista principal. Padrão: `neutral`. */
  tone?: 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  /** Sem `count`, a contagem não aparece; `0` aparece. */
  count?: number;
  /** Os cartões da coluna. */
  children?: ReactNode;
  /** Textos que trocam os padrões em pt-br. */
  labels?: Partial<BoardColumnLabels>;
}

export type BoardColumnTone = NonNullable<BoardColumnProps['tone']>;
