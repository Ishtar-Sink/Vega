import { ACTIVATION_KEYS, ALIGN } from './data-table.constants';
import styles from './data-table.module.css';
import type { DataTableColumn, DataTableRowProps } from './data-table.types';
import { hasSelectedText, isRowClick, joinClasses } from './data-table.utils';

function renderCell<T>(column: DataTableColumn<T>, index: number, row: T, href?: string) {
  const content = column.cell(row);
  return (
    <td key={column.id} className={joinClasses(styles.cell, ALIGN[column.align ?? 'start'])}>
      {index === 0 && href ? (
        <a className={styles.rowLink} href={href}>
          {content}
        </a>
      ) : (
        content
      )}
    </td>
  );
}

export function DataTableRow<T>({
  row,
  columns,
  href,
  onActivate,
  expanded,
}: DataTableRowProps<T>) {
  const cells = columns.map((column, index) => renderCell(column, index, row, href));
  if (!onActivate) {
    return (
      <tr className={href ? styles.linkRow : undefined} aria-expanded={expanded}>
        {cells}
      </tr>
    );
  }
  return (
    <tr
      className={styles.actionRow}
      tabIndex={0}
      aria-expanded={expanded}
      onClick={(event) => {
        const { currentTarget, target } = event;
        if (isRowClick(currentTarget, target) && !hasSelectedText(currentTarget)) onActivate(row);
      }}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || !ACTIVATION_KEYS.includes(event.key)) return;
        event.preventDefault();
        onActivate(row);
      }}
    >
      {cells}
    </tr>
  );
}
