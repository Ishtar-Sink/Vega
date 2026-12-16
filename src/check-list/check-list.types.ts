import type { ComponentPropsWithRef } from 'react';

/** Tom do resultado de um item. */
export type CheckTone = 'good' | 'bad' | 'neutral';

export interface CheckItem {
  /** Identificador do item, entregue a `onSelect`. */
  id: string;
  /** Texto conferido, mostrado em código. */
  label: string;
  /** Resultado escrito, por exemplo `apareceu · 1 linha`. */
  result: string;
  /** `good` pinta de sucesso (✓), `bad` de perigo (✕) e `neutral` de cinza (–), para o que não dá para conferir. */
  tone: CheckTone;
}

export interface CheckListProps extends Omit<ComponentPropsWithRef<'ul'>, 'onSelect' | 'children'> {
  /** Nome acessível da lista. */
  label: string;
  /** Itens, um por linha. */
  items: readonly CheckItem[];
  /** Id do item ativo. */
  active?: string | null;
  /** Chamado com o id do item clicado; sem ele os itens não são botões. */
  onSelect?: (id: string) => void;
  /** Dica (`title`) dos botões. */
  itemTitle?: string;
}
