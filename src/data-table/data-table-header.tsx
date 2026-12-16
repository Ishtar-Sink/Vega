import { ALIGN, SORT_ARROW } from './data-table.constants';
import styles from './data-table.module.css';
import type { DataTableColumn, DataTableHeaderProps } from './data-table.types';
import { joinClasses } from './data-table.utils';

function renderLabel<T>({ header, sort, hideHeader }: DataTableColumn<T>) {
  if (sort) {
    const arrow = SORT_ARROW[sort.direction];
    return (
      <button
        type="button"
        className={styles.sortButton}
        onClick={() => {
          sort.onToggle();
        }}
      >
        {header}
        {arrow ? <span aria-hidden="true">{arrow}</span> : null}
      </button>
    );
  }
  return hideHeader ? <span className={styles.hiddenLabel}>{header}</span> : header;
}

export function DataTableHeader<T>({ columns }: DataTableHeaderProps<T>) {
  return (
    <tr>
      {columns.map((column) => (
        <th
          key={column.id}
          scope="col"
          className={joinClasses(styles.header, ALIGN[column.align ?? 'start'])}
          style={column.width ? { width: column.width } : undefined}
          aria-sort={column.sort?.direction}
        >
          {renderLabel(column)}
        </th>
      ))}
    </tr>
  );
}
