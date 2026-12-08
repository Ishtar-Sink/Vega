import type { ComponentPropsWithRef } from 'react';

export interface PagerNavLink {
  /** Nome do item de destino, como o título ou o código dele. */
  label: string;
  /** Endereço do item de destino. */
  href: string;
}

export interface PagerNavLabels {
  /** Nome acessível da navegação. Padrão: "Anterior e próximo". */
  navigation: string;
  /** Texto acima do item anterior. Padrão: "Anterior". */
  previous: string;
  /** Texto acima do próximo item. Padrão: "Próximo". */
  next: string;
}

export interface PagerNavProps extends Omit<ComponentPropsWithRef<'nav'>, 'children'> {
  /** Item anterior; sem ele, o lado esquerdo não aparece. */
  previous?: PagerNavLink;
  /** Próximo item; sem ele, o lado direito não aparece. */
  next?: PagerNavLink;
  /** Textos da navegação, para traduzir ou trocar. */
  labels?: Partial<PagerNavLabels>;
}
