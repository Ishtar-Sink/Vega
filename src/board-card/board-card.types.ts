import type { ComponentPropsWithRef } from 'react';

export interface BoardCardProps extends Omit<ComponentPropsWithRef<'div'>, 'title' | 'children'> {
  /** Identificador curto no topo, como o código do item. */
  eyebrow?: string;
  /** Linha auxiliar ao lado do identificador. */
  meta?: string;
  /** Título do cartão. */
  title: string;
  /** Fatos curtos abaixo do título, um por item da lista. */
  facts?: readonly string[];
  /** Com endereço, o cartão inteiro vira um link. */
  href?: string;
}
