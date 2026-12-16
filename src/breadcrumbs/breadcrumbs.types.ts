import type { ComponentPropsWithRef, ReactNode } from 'react';

export interface BreadcrumbItem {
  /** Identificador estável do nível, usado como chave. */
  id: string;
  /** Rótulo visível do nível. */
  label: string;
  /** Endereço do nível; sem ele, o nível aparece como texto. */
  href?: string;
  /** Elemento ao lado do rótulo (ex.: um ícone ou um selo). */
  adornment?: ReactNode;
}

/** Desenha o link do nível com o roteador do produto, repassando as props recebidas. */
export type RenderBreadcrumbLink = (
  item: BreadcrumbItem,
  props: { className: string; children: ReactNode },
) => ReactNode;

/** Textos da trilha, sobrescrevíveis por quem usa. */
export interface BreadcrumbsLabels {
  /** Nome acessível da navegação. */
  navigation: string;
  /** Nome acessível do botão `…`. */
  more: string;
}

export interface BreadcrumbsProps extends Omit<ComponentPropsWithRef<'nav'>, 'children'> {
  /** Níveis da trilha, do mais alto ao atual; o último é a página atual. */
  items: readonly BreadcrumbItem[];
  /** Acima disso, os níveis do meio vão para o botão `…`. Padrão: `4`. */
  maxItems?: number;
  /** Com `false`, o primeiro nível não fica fixo: só os últimos `maxItems` níveis (mínimo 1) aparecem, e os outros vão para o botão `…`. Padrão: `true`. */
  keepFirst?: boolean;
  /** Desenha cada link com o roteador do produto; sem ele, um `<a href>` simples. */
  renderLink?: RenderBreadcrumbLink;
  /** Textos que trocam os padrões em pt-br. */
  labels?: Partial<BreadcrumbsLabels>;
}
