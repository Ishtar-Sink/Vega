import { Fragment, useId } from 'react';
import { DataTableHeader } from './data-table-header';
import { DataTableRow } from './data-table-row';
import { DEFAULT_EMPTY } from './data-table.constants';
import styles from './data-table.module.css';
import type { DataTableProps } from './data-table.types';
import { groupRows, joinClasses } from './data-table.utils';

export type {
  DataTableColumn,
  DataTableGroups,
  DataTableProps,
  DataTableSort,
} from './data-table.types';

export function DataTable<T>({
  caption,
  columns,
  rows,
  rowKey,
  rowHref,
  empty = DEFAULT_EMPTY,
  groups,
  onRowActivate,
  rowExpanded,
  className,
  ...rest
}: DataTableProps<T>) {
  const captionId = useId();

  const renderRow = (row: T) => (
    <DataTableRow
      key={rowKey(row)}
      row={row}
      columns={columns}
      href={rowHref?.(row)}
      onActivate={rowHref ? undefined : onRowActivate}
      expanded={rowExpanded?.(row)}
    />
  );

  const renderBody = () => {
    if (rows.length === 0) {
      return (
        <tr>
          <td className={styles.empty} colSpan={columns.length}>
            {empty}
          </td>
        </tr>
      );
    }
    if (!groups) return rows.map(renderRow);
    return groupRows(rows, groups.of).map(([key, groupedRows]) => (
      <Fragment key={key}>
        <tr>
          <td className={styles.groupHeader} colSpan={columns.length}>
            {groups.header(key, groupedRows)}
          </td>
        </tr>
        {groups.isOpen(key) ? groupedRows.map(renderRow) : null}
      </Fragment>
    ));
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- região rolável precisa de foco (axe scrollable-region-focusable)
    <div className={styles.scroll} role="region" tabIndex={0} aria-labelledby={captionId}>
      <table
        role={rowExpanded ? 'treegrid' : undefined}
        {...rest}
        className={joinClasses(styles.root, className)}
      >
        <caption id={captionId} className={styles.caption}>
          {caption}
        </caption>
        <thead>
          <DataTableHeader columns={columns} />
        </thead>
        <tbody>{renderBody()}</tbody>
      </table>
    </div>
  );
}
