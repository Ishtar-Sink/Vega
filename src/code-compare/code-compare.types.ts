import type { ComponentPropsWithRef } from 'react';
import type { CodeBlockProps } from '../code-block/code-block.types';

/** Um lado da comparação: as props do `CodeBlock` e o rótulo. */
export interface CodeCompareSide extends Omit<CodeBlockProps, 'label'> {
  /** Rótulo visível que também nomeia a região do lado. */
  label: string;
  /** Nome acessível do código rolável (`maxLines`) sem `caption`. Padrão: `Código: ` e o rótulo. */
  blockLabel?: string;
}

export interface CodeCompareProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  /** Lado de antes; sem ele, só `after` aparece. */
  before?: CodeCompareSide;
  /** Lado de depois. */
  after: CodeCompareSide;
  /** `auto` empilha em tela estreita e divide em tela larga. Padrão: `auto`. */
  layout?: 'auto' | 'side' | 'stacked';
}
