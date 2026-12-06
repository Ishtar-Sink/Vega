import type { BarChartProps } from './bar-chart.types';

type Orientation = NonNullable<BarChartProps<unknown, string>['orientation']>;
type Layout = NonNullable<BarChartProps<unknown, string>['layout']>;

/** Folga entre as faixas das categorias, como fração da faixa. */
export const BAR_BAND_PADDING = 0.2;
/** Folga entre as barras de um grupo, como fração da sub-faixa. */
export const BAR_GROUP_PADDING = 0.1;
export const DEFAULT_BAR_ORIENTATION: Orientation = 'vertical';
export const DEFAULT_BAR_LAYOUT: Layout = 'single';
