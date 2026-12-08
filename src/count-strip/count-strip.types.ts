import type { ComponentPropsWithRef } from 'react';

export interface CountStripItem {
  /** Chave estável do item. */
  id: string;
  /** Rótulo visível do item. */
  label: string;
  /** Contagem mostrada ao lado do rótulo, inclusive 0. */
  count: number;
  /** Com a função, o item vira um botão que a chama. */
  onSelect?: () => void;
}

export interface CountStripProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  /** Itens da faixa, na ordem. */
  items: readonly CountStripItem[];
  /** Nome acessível do grupo, lido antes dos itens. */
  label: string;
}
