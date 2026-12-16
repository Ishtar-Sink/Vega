import type { ComponentPropsWithRef } from 'react';

/** Nomes acessíveis dos botões de passo; cada um recebe o rótulo do campo. */
export interface NumberFieldLabels {
  /** Botão que subtrai o passo. */
  decrease: (label: string) => string;
  /** Botão que soma o passo. */
  increase: (label: string) => string;
}

export interface NumberFieldProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'onChange' | 'children'
> {
  /** Nome do campo, lido como nome acessível. */
  label: string;
  /** Explicação curta, ligada por `aria-describedby`. */
  help?: string;
  /** Valor atual; `null` deixa o campo vazio. */
  value: number | null;
  /** Unidade mostrada ao lado do número. */
  unit?: string;
  /** Limite inferior repassado ao campo; o componente não corrige o valor. */
  min?: number;
  /** Limite superior repassado ao campo; o componente não corrige o valor. */
  max?: number;
  /** Mostra os botões de diminuir e aumentar, que somam este passo ao valor, dentro de min e max. */
  step?: number;
  /** Mensagem de erro, vinda de fora; marca o campo como inválido. */
  error?: string;
  /** Recebe o número digitado, ou `null` com o campo vazio ou sem número. */
  onChange: (value: number | null) => void;
  /** Nomes dos botões de passo. Padrão: em pt-br, com o rótulo do campo. */
  labels?: Partial<NumberFieldLabels>;
}
