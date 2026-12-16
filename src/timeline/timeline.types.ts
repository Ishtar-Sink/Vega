import type { ComponentPropsWithRef, ReactNode } from 'react';

/** Tom do marcador de um item. */
export type TimelineTone = 'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger';

export interface TimelineItem {
  /** Texto da hora ou data, já formatado. */
  time: string;
  /** Texto principal do item. */
  title: string;
  /** Texto de apoio, abaixo do título. */
  description?: string;
  /** Tom do marcador; o título continua sendo a pista principal. Padrão: `neutral`. */
  tone?: TimelineTone;
  /** Ícone dentro do marcador. */
  icon?: ReactNode;
  /** Conteúdo extra abaixo da descrição (ex.: um botão). */
  adornment?: ReactNode;
}

export interface TimelineProps extends Omit<ComponentPropsWithRef<'ol'>, 'children'> {
  /** Nome acessível da lista. */
  label: string;
  /** Itens do mais novo para o mais antigo. */
  items: readonly TimelineItem[];
  /** `newest` mantém a ordem recebida; `oldest` a inverte. Padrão: `newest`. */
  order?: 'newest' | 'oldest';
}
