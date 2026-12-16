import type { ComponentPropsWithRef } from 'react';

/** Avisos do resultado da cópia, sobrescrevíveis por quem usa. */
export interface CopyButtonLabels {
  /** Anunciado quando o texto foi copiado. */
  copied: string;
  /** Anunciado quando a cópia falhou ou o navegador não a oferece. */
  failed: string;
}

/** `className` e `style` vão para a raiz; as demais props nativas e o `ref`, para o botão. */
export interface CopyButtonProps extends Omit<
  ComponentPropsWithRef<'button'>,
  'children' | 'onClick' | 'type' | 'aria-label'
> {
  /** Texto a copiar; a função é lida só na hora do clique. */
  text: string | (() => string);
  /** Nome acessível do botão. Padrão: `Copiar`. */
  label?: string;
  /** Textos que trocam os padrões em pt-br. */
  labels?: Partial<CopyButtonLabels>;
}
