import type { ComponentPropsWithRef, ReactNode } from 'react';

/** Decisão de um item: passou, falhou ou não se aplica. */
export type ReviewValue = 'ok' | 'fail' | 'na';

export interface ReviewItem {
  /** Identificador estável do item. */
  id: string;
  /** Texto do que deve acontecer; nomeia o grupo de botões. */
  text: ReactNode;
  /** Valor escolhido; `null` quando ainda não há decisão. */
  value: ReviewValue | null;
  /** Selo de origem da decisão (por exemplo, quem decidiu). */
  source?: ReactNode;
  /** Trava o item já decidido por outra fonte. */
  locked?: boolean;
}

/** Textos dos botões, por valor. */
export type ReviewLabels = Partial<Record<ReviewValue, string>>;

export interface ReviewChecklistProps extends Omit<
  ComponentPropsWithRef<'ul'>,
  'onChange' | 'children'
> {
  /** Nome acessível da lista. */
  label: string;
  /** Itens a conferir. */
  items: readonly ReviewItem[];
  /** Chamada com o id e o valor; repetir o clique no valor atual envia `null`. */
  onChange: (id: string, value: ReviewValue | null) => void;
  /** Textos dos três botões; o que faltar usa o padrão. */
  labels?: ReviewLabels;
}
