import type { ComponentPropsWithRef } from 'react';

export interface CodeBlockProps extends Omit<ComponentPropsWithRef<'figure'>, 'children'> {
  /** Código a mostrar e a copiar, com quebras de linha. */
  code: string;
  /** Linguagem, só informativa (sem realce de sintaxe). */
  language?: string;
  /** Legenda visível que também nomeia o bloco. */
  caption?: string;
  /** Mostra o número de cada linha. */
  lineNumbers?: boolean;
  /** Linhas a realçar, contadas a partir de 1. */
  highlightLines?: readonly number[];
  /** Quebra as linhas longas em vez de rolar na horizontal. */
  wrap?: boolean;
  /** Limita a altura a esse número de linhas e passa a rolar. */
  maxLines?: number;
  /** Nome acessível da região rolável (`maxLines`) sem `caption`. Padrão: `Código`. */
  label?: string;
  /** Nome acessível do botão de copiar. Padrão: `Copiar código`. */
  copyLabel?: string;
}
