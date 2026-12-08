import { useId } from 'react';
import { DEFAULT_EMPTY } from './data-table.constants';
import styles from './data-table.module.css';
import type { DataTableColumn, DataTableProps } from './data-table.types';

export type { DataTableColumn, DataTableProps } from './data-table.types';

const ALIGN = {
  start: styles.alignStart,
  center: styles.alignCenter,
  end: styles.alignEnd,
};

function join(...names: (string | undefined)[]) {
  return names.filter(Boolean).join(' ');
}

function renderCell<T>(column: DataTableColumn<T>, index: number, row: T, href?: string) {
  const content = column.cell(row);
  return (
    <td key={column.id} className={join(styles.cell, ALIGN[column.align ?? 'start'])}>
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

export function DataTable<T>({
  caption,
  columns,
  rows,
  rowKey,
  rowHref,
  empty = DEFAULT_EMPTY,
  className,
  ...rest
}: DataTableProps<T>) {
  const captionId = useId();
  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- região rolável precisa de foco (axe scrollable-region-focusable)
    <div className={styles.scroll} role="region" tabIndex={0} aria-labelledby={captionId}>
      <table {...rest} className={join(styles.root, className)}>
        <caption id={captionId} className={styles.caption}>
          {caption}
        </caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                className={join(styles.header, ALIGN[column.align ?? 'start'])}
                style={column.width ? { width: column.width } : undefined}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className={styles.empty} colSpan={columns.length}>
                {empty}
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const href = rowHref?.(row);
              return (
                <tr key={rowKey(row)} className={href ? styles.linkRow : undefined}>
                  {columns.map((column, index) => renderCell(column, index, row, href))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
