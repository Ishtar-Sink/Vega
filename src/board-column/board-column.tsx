import { Children, useId } from 'react';
import styles from './board-column.module.css';
import { DEFAULT_BOARD_COLUMN_LABELS, DEFAULT_BOARD_COLUMN_TONE } from './board-column.constants';
import type { BoardColumnProps } from './board-column.types';

export function BoardColumn({
  title,
  tone = DEFAULT_BOARD_COLUMN_TONE,
  count,
  children,
  labels,
  className,
  ...rest
}: BoardColumnProps) {
  const titleId = useId();
  const texts = { ...DEFAULT_BOARD_COLUMN_LABELS, ...labels };
  const hasCards = Children.toArray(children).length > 0;

  return (
    <section
      aria-labelledby={titleId}
      {...rest}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      <header className={styles.header}>
        <span aria-hidden="true" className={[styles.dot, styles[tone]].join(' ')} />
        <span id={titleId} className={styles.title}>
          {title}
        </span>
        {count !== undefined && <span className={styles.count}>{count}</span>}
      </header>
      {hasCards ? (
        <div className={styles.cards}>{children}</div>
      ) : (
        <p className={styles.empty}>{texts.empty}</p>
      )}
    </section>
  );
}

export type { BoardColumnLabels, BoardColumnProps, BoardColumnTone } from './board-column.types';
