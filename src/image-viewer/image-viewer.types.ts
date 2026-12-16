import type { ComponentPropsWithRef } from 'react';

/** Textos do visualizador, sobrescrevíveis por quem usa. */
export interface ImageViewerLabels {
  /** Nome da miniatura; recebe o `alt` da imagem. */
  enlarge: (alt: string) => string;
  /** Nome do botão de fechar. */
  close: string;
}

export interface ImageViewerProps extends Omit<
  ComponentPropsWithRef<'button'>,
  'aria-label' | 'children' | 'onClick' | 'type'
> {
  /** Endereço da imagem, usado na miniatura e na tela cheia. */
  src: string;
  /** Texto da imagem e nome do diálogo. */
  alt: string;
  /** Textos que trocam os padrões em pt-br. */
  labels?: Partial<ImageViewerLabels>;
}

export interface Point {
  x: number;
  y: number;
}

/** Posição e escala da miniatura em relação à imagem centralizada, de onde ela cresce e para onde volta. */
export interface Origin extends Point {
  scale: number;
}

/** Ampliação e deslocamento da imagem. */
export interface ZoomView {
  zoom: number;
  offset: Point;
}
