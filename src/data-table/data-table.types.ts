import type { ComponentPropsWithRef, ReactNode } from 'react';

export interface DataTableColumn<T> {
  /** Chave estável da coluna. */
  id: string;
  /** Texto do cabeçalho da coluna. */
  header: string;
  /** Conteúdo da célula desta coluna para a linha recebida. */
  cell: (row: T) => ReactNode;
  /** Alinhamento do conteúdo da coluna. Padrão: `start`. */
  align?: 'start' | 'center' | 'end';
  /** Largura CSS da coluna, como `25%`. */
  width?: string;
}

export interface DataTableProps<T> extends Omit<ComponentPropsWithRef<'table'>, 'children'> {
  /** Legenda da tabela, lida por leitor de tela e escondida da tela. */
  caption: string;
  /** Colunas, na ordem em que aparecem. */
  columns: readonly DataTableColumn<T>[];
  /** Linhas exibidas. */
  rows: readonly T[];
  /** Chave estável de cada linha. */
  rowKey: (row: T) => string;
  /** Com ele, a linha inteira vira link; a primeira coluna não pode ter elemento interativo. */
  rowHref?: (row: T) => string;
  /** Conteúdo exibido sem linhas. Padrão: `Nenhum item.`. */
  empty?: ReactNode;
}
