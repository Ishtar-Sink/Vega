import type { ComponentPropsWithRef, ReactNode } from 'react';

/** Lado e alinhamento da caixa em relação à âncora. */
export type PopoverPlacement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';

export interface PopoverProps extends Omit<ComponentPropsWithRef<'div'>, 'children' | 'title'> {
  /** Mostra a caixa. */
  open: boolean;
  /** Chamado no Esc, no clique fora e, com `closeOnScroll`, na rolagem. */
  onClose: () => void;
  /** Nome acessível da caixa. */
  label: string;
  /** Com ele a caixa vai para o `body`, ou para o `<dialog>` em volta, fixa junto do elemento; sem ele, fica no lugar. */
  anchor?: HTMLElement | null;
  /** Lado preferido; a caixa troca de lado se faltar espaço. Padrão: `bottom-start`. */
  placement?: PopoverPlacement;
  /** Fecha no clique fora da caixa e da âncora. Padrão: `true`. */
  closeOnOutside?: boolean;
  /** Fecha quando a página rola. Padrão: `false`. */
  closeOnScroll?: boolean;
  /** Conteúdo da caixa. */
  children?: ReactNode;
}
