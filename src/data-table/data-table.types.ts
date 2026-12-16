import type { ComponentPropsWithRef, ReactNode } from 'react';

/** Ordenação de uma coluna; quem usa guarda a direção e ordena as linhas. */
export interface DataTableSort {
  /** Direção atual, anunciada por `aria-sort`. */
  direction: 'ascending' | 'descending' | 'none';
  /** Chamada quando o botão do cabeçalho é acionado. */
  onToggle: () => void;
}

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
  /** Torna a coluna ordenável: o cabeçalho vira botão, com a seta da direção. */
  sort?: DataTableSort;
  /** Esconde o cabeçalho da tela e o mantém para o leitor de tela; não vale com `sort`. */
  hideHeader?: boolean;
}

/** Grupos de linhas, cada um com uma linha de cabeçalho que ocupa todas as colunas. */
export interface DataTableGroups<T> {
  /** Chave do grupo da linha; os grupos seguem a ordem em que aparecem em `rows`. */
  of: (row: T) => string;
  /** Conteúdo do cabeçalho do grupo, com o controle que o recolhe e expande. */
  header: (key: string, rows: T[]) => ReactNode;
  /** Diz se o grupo está aberto; recolhido, mostra só o cabeçalho. */
  isOpen: (key: string) => boolean;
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
  /** Grupos de linhas com cabeçalho; sem eles, a tabela é plana. */
  groups?: DataTableGroups<T>;
  /**
   * Ação da linha no clique, em Enter e em espaço; o clique em link, botão ou campo da linha não a
   * aciona. É ignorada quando há `rowHref`.
   */
  onRowActivate?: (row: T) => void;
  /** Linha que abre e fecha: o valor vira `aria-expanded`, e a tabela passa a `treegrid`. */
  rowExpanded?: (row: T) => boolean | undefined;
}

/** Props da linha de cabeçalho, montada pela `DataTable`. */
export interface DataTableHeaderProps<T> {
  columns: readonly DataTableColumn<T>[];
}

/** Props de uma linha de dados, montada pela `DataTable`. */
export interface DataTableRowProps<T> {
  row: T;
  columns: readonly DataTableColumn<T>[];
  href: string | undefined;
  onActivate: ((row: T) => void) | undefined;
  expanded: boolean | undefined;
}
