import { useId, useMemo, useState } from 'react';
import { Button } from '../button/button';
import { DEFAULT_CHART_LABELS } from '../chart-core/chart-core.constants';
import { ChartFrameContext } from '../chart-core/chart-frame-context';
import { defaultFormatValue } from '../chart-core/format.utils';
import { ChartLegend } from '../chart-legend/chart-legend';
import { EmptyState } from '../empty-state/empty-state';
import { ChartFrameTable } from './chart-frame-table';
import { FRAME_CONTEXT_VALUE } from './chart-frame.constants';
import styles from './chart-frame.module.css';
import type { ChartFrameProps } from './chart-frame.types';
import { allSeriesHidden } from './chart-frame.utils';
import { useHiddenKeys } from './use-chart-frame';

export type { ChartFrameColumn, ChartFrameProps } from './chart-frame.types';

/** Quadro de gráfico: título, legenda, troca entre gráfico e tabela e estado vazio. */
export function ChartFrame<D, K extends string>({
  title,
  description,
  series,
  data,
  columns,
  hiddenKeys: controlled,
  onHiddenKeysChange,
  children,
  labels,
  className,
  ...rest
}: ChartFrameProps<D, K>) {
  const texts = { ...DEFAULT_CHART_LABELS, ...labels };
  const formatValue = useMemo(() => defaultFormatValue(), []);
  const [hiddenKeys, toggle] = useHiddenKeys(controlled, onHiddenKeysChange);
  const [view, setView] = useState<'chart' | 'table'>('chart');
  const contentId = useId();
  const titleId = useId();
  const empty = data.length === 0;
  const showEmpty = empty || (view === 'chart' && allSeriesHidden(series, hiddenKeys));

  const renderContent = () => {
    if (showEmpty) return <EmptyState title={texts.empty} description="" />;
    if (view === 'table') {
      return (
        <ChartFrameTable title={title} data={data} columns={columns} formatValue={formatValue} />
      );
    }
    return (
      <ChartFrameContext.Provider value={FRAME_CONTEXT_VALUE}>
        {children({ hiddenKeys })}
      </ChartFrameContext.Provider>
    );
  };

  return (
    <figure
      aria-labelledby={titleId}
      {...rest}
      data-view={view}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      <figcaption className={styles.caption}>
        <span id={titleId} className={styles.title}>
          {title}
        </span>
        {description ? <span className={styles.description}>{description}</span> : null}
      </figcaption>
      <div className={styles.toolbar}>
        {series.length >= 2 ? (
          <ChartLegend
            className={styles.legend}
            series={series}
            hiddenKeys={hiddenKeys}
            onToggle={toggle}
            labels={texts}
          />
        ) : null}
        {empty ? null : (
          <Button
            variant="ghost"
            className={styles.toggle}
            aria-controls={contentId}
            onClick={() => {
              setView(view === 'chart' ? 'table' : 'chart');
            }}
          >
            {view === 'chart' ? texts.showTable : texts.showChart}
          </Button>
        )}
      </div>
      <div id={contentId} className={styles.content}>
        {renderContent()}
      </div>
    </figure>
  );
}
