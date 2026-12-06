import { useState } from 'react';
import {
  CHART_HEIGHT,
  CHART_MARGIN,
  DEFAULT_CHART_LABELS,
} from '../chart-core/chart-core.constants';
import type { ChartTick, ResolvedSeries } from '../chart-core/chart-core.types';
import { useChartFrameWarning } from '../chart-core/chart-frame-context';
import { defaultFormatValue } from '../chart-core/format.utils';
import { resolveSeries } from '../chart-core/series.utils';
import { useChartKeyboard } from '../chart-core/use-chart-keyboard';
import { useChartWidth } from '../chart-core/use-chart-width';
import type { ChartTooltipItem } from '../chart-tooltip/chart-tooltip.types';
import type { BarCategory, BarChartProps, BarRect } from './bar-chart.types';
import { barCategories, barGeometry, barMatrix } from './bar-chart.utils';

type DataProps<D, K extends string> = Pick<
  BarChartProps<D, K>,
  | 'data'
  | 'series'
  | 'x'
  | 'value'
  | 'timeBucket'
  | 'hiddenKeys'
  | 'formatValue'
  | 'labels'
  | 'orientation'
  | 'layout'
>;

interface TipState {
  column: number;
  x: number;
  y: number;
}

/** Barra pronta para o JSX: o retângulo, a série, a categoria e a coluna no teclado. */
export interface BarMark<K extends string> extends BarRect {
  series: ResolvedSeries<K>;
  category: BarCategory;
  dataColumn: number;
}

const shift = (ticks: readonly ChartTick[], offset: number): ChartTick[] =>
  ticks.map((t) => ({ value: t.value, position: t.position - offset }));

export function useBarChart<D, K extends string>(props: DataProps<D, K>) {
  const { data, series, x, value, timeBucket, hiddenKeys, formatValue, labels } = props;
  const orientation = props.orientation ?? 'vertical';
  const texts = { ...DEFAULT_CHART_LABELS, ...labels };
  const format = formatValue ?? defaultFormatValue();
  const { ref: widthRef, width } = useChartWidth<HTMLDivElement>();
  const palette = resolveSeries(series, hiddenKeys ?? [], texts.others);
  const { categories, indexOf } = barCategories(data, x, timeBucket);
  const matrix = barMatrix(
    data,
    categories.length,
    indexOf,
    palette.visible,
    value,
    palette.overflow,
  );
  const geometry = barGeometry({
    matrix,
    categories,
    layout: props.layout ?? 'single',
    orientation,
    width,
    height: CHART_HEIGHT,
    formatValue: format,
  });
  const dataColumns = categories.flatMap((c, i) => (c.hasData ? [i] : []));
  const keyboard = useChartKeyboard({
    rows: palette.visible.length,
    columns: dataColumns.length,
  });
  const [tip, setTip] = useState<TipState | null>(null);
  useChartFrameWarning('BarChart', series.length);

  const marks = geometry.rects.flatMap((rect): BarMark<K>[] => {
    const s = palette.visible[rect.row];
    const category = categories[rect.column];
    if (!s || !category) return [];
    return [{ ...rect, series: s, category, dataColumn: dataColumns.indexOf(rect.column) }];
  });

  const open = (mark: BarMark<K>) => {
    const vertical = orientation === 'vertical';
    setTip({
      column: mark.dataColumn,
      x: vertical ? mark.x + mark.width / 2 : mark.x + mark.width,
      y: vertical ? mark.y : mark.y + mark.height / 2,
    });
  };
  const close = () => {
    setTip(null);
  };

  const tipColumn = tip === null ? undefined : dataColumns[tip.column];
  const tipCategory = tipColumn === undefined ? undefined : categories[tipColumn];
  const tipItems: ChartTooltipItem[] =
    tipColumn === undefined
      ? []
      : palette.visible.flatMap((s, r) => {
          const cell = matrix[r]?.[tipColumn];
          if (cell === null || cell === undefined) return [];
          return [{ key: s.key, name: s.name, color: s.color, value: format(cell) }];
        });

  const vertical = orientation === 'vertical';
  const plotWidth = width - CHART_MARGIN.left - CHART_MARGIN.right;
  const plotHeight = CHART_HEIGHT - CHART_MARGIN.top - CHART_MARGIN.bottom;
  const axes = {
    bottom: shift(vertical ? geometry.categoryTicks : geometry.valueTicks, CHART_MARGIN.left),
    left: shift(vertical ? geometry.valueTicks : geometry.categoryTicks, CHART_MARGIN.top),
    plotWidth,
    plotHeight,
  };

  return {
    widthRef,
    width,
    marks,
    axes,
    keyboard,
    format,
    tip,
    tipTitle: tipCategory?.label ?? '',
    tipItems,
    open,
    close,
  };
}
