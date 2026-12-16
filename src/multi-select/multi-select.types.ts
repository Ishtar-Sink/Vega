import type { ComponentPropsWithRef } from 'react';

export interface MultiSelectOption {
  /** Valor entregue ao `onChange`. */
  value: string;
  /** Texto visível da opção. */
  label: string;
}

export interface MultiSelectShortcut {
  /** Texto do botão do atalho. */
  label: string;
  /** Valores que passam a ser a seleção inteira. */
  values: readonly string[];
}

export interface MultiSelectProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'onChange'
> {
  /** Nome do filtro: aparece no gatilho e nomeia a lista. */
  label: string;
  /** Opções, na ordem em que aparecem e em que `onChange` devolve os valores. */
  options: readonly MultiSelectOption[];
  /** Valores escolhidos. */
  selected: readonly string[];
  /** Chamado com a seleção nova inteira. */
  onChange: (values: string[]) => void;
  /** Resumo da seleção mostrado no gatilho (ex.: `Ativas`, `4 de 8`). */
  summary: string;
  /** Atalhos que trocam a seleção inteira de uma vez. */
  shortcuts?: readonly MultiSelectShortcut[];
}
