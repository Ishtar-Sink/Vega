import styles from './data-table.module.css';

/** Classe de cada alinhamento de coluna. */
export const ALIGN = {
  start: styles.alignStart,
  center: styles.alignCenter,
  end: styles.alignEnd,
};

/** Seta de cada direção de ordenação. */
export const SORT_ARROW = { ascending: '▲', descending: '▼', none: null } as const;

/** Teclas que acionam a linha. */
export const ACTIVATION_KEYS: readonly string[] = ['Enter', ' '];

/** Conteúdo padrão da tabela sem linhas. */
export const DEFAULT_EMPTY = 'Nenhum item.';
