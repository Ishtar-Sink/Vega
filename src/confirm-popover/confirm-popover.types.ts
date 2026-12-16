import type { ComponentPropsWithRef } from 'react';

/** Tom do botão de confirmar. */
export type ConfirmPopoverTone = 'primary' | 'danger' | 'neutral';

/** Teclas mostradas nos botões, sobrescrevíveis por quem usa. */
export interface ConfirmPopoverLabels {
  /** Tecla do botão de cancelar. */
  cancelKey: string;
  /** Tecla do botão de confirmar. */
  confirmKey: string;
}

export interface ConfirmPopoverProps extends Omit<
  ComponentPropsWithRef<'div'>,
  'title' | 'onSubmit' | 'children'
> {
  /** Mostra a caixa; ao abrir, limpa o campo e leva o foco a ele. */
  open: boolean;
  /** Título da caixa, lido como nome acessível. */
  title: string;
  /** Explicação curta, ligada por `aria-describedby`. */
  description: string;
  /** Nome acessível do campo de texto. */
  fieldLabel: string;
  /** Texto de exemplo do campo vazio. */
  placeholder?: string;
  /** Exige texto para confirmar. Padrão: texto opcional. */
  required?: boolean;
  /** Ctrl+Enter (ou ⌘+Enter) confirma, o Enter sozinho quebra a linha, e os botões mostram as teclas. Padrão: desligado. */
  keyHints?: boolean;
  /** Aviso quando falta o texto obrigatório. Padrão: `Obrigatório`. */
  requiredMessage?: string;
  /** Texto do botão de confirmar. */
  confirmLabel: string;
  /** Texto do botão de cancelar. Padrão: `Cancelar`. */
  cancelLabel?: string;
  /** `danger` pinta o confirmar como recusa. Padrão: `primary`. */
  tone?: ConfirmPopoverTone;
  /** Teclas mostradas nos botões com `keyHints`. Padrão: `Esc` e `Ctrl+Enter`. */
  labels?: Partial<ConfirmPopoverLabels>;
  /** Mostra o botão de confirmar ocupado. */
  loading?: boolean;
  /** Erro de quem confirmou, mostrado abaixo do campo. */
  error?: string;
  /** Chamado com o texto sem espaços nas pontas. */
  onConfirm: (text: string) => void;
  /** Chamado no botão Cancelar e no Esc; o Esc não sobe para o que está atrás. */
  onCancel: () => void;
}
