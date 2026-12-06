import styles from './chart-frame.module.css';
import type { ChartFrameTableProps } from './chart-frame.types';
import { formatCell, isNumericColumn } from './chart-frame.utils';

/** Tabela com os dados do gráfico, numa região que rola pelo teclado quando não cabe. */
export function ChartFrameTable<D>({
  title,
  data,
  columns,
  formatValue,
  id,
}: ChartFrameTableProps<D>) {
  const numeric = columns.map((c) => isNumericColumn(c, data) || undefined);
  return (
    // A região rola pelo teclado quando a tabela passa da largura (360 px).
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className={styles.tableWrap} role="region" aria-label={title} tabIndex={0} id={id}>
      <table className={styles.table}>
        <caption className={styles.srOnly}>{title}</caption>
        <thead>
          <tr>
            {columns.map((c, j) => (
              <th key={c.key} scope="col" data-numeric={numeric[j]}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            // As linhas não têm chave própria e não são reordenadas.
            <tr key={String(i)}>
              {columns.map((c, j) => (
                <td key={c.key} data-numeric={numeric[j]}>
                  {formatCell(c, d, formatValue)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
