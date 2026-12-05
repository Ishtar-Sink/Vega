import type { KeyboardEvent } from 'react';

/** Posição de cor da paleta categórica, de 1 a 8. */
export type ColorSlot = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** Série de um gráfico. */
export interface ChartSeries<K extends string = string> {
  /** Identifica a série nos dados. */
  key: K;
  /** Nome que aparece na legenda, na dica e na tabela. */
  name: string;
  /** Fixa a posição de cor, de 1 a 8; sem ela, vale a posição da série na lista. */
  colorSlot?: ColorSlot;
}

/** Textos dos gráficos, para traduzir ou trocar. */
export interface ChartLabels {
  /** Botão que troca o gráfico pela tabela. */
  showTable: string;
  /** Botão que volta da tabela para o gráfico. */
  showChart: string;
  /** Nome da série que junta as excedentes, da 9ª em diante. */
  others: string;
  /** Mensagem sem dados. */
  empty: string;
  /** Nome acessível da legenda. */
  legend: string;
  /** Variação para cima. */
  increase: string;
  /** Variação para baixo. */
  decrease: string;
  /** Sem variação. */
  noChange: string;
}

/** Chave da série "Outros". */
export type OthersKey = '__others__';

/** Série com a cor resolvida. */
export interface ResolvedSeries<K extends string = string> {
  /** Chave da série, ou a de "Outros". */
  key: K | OthersKey;
  /** Nome exibido. */
  name: string;
  /** Cor como variável CSS, ex.: `var(--chart-3)`. */
  color: string;
  /** Posição de cor; `null` em "Outros". */
  slot: ColorSlot | null;
  /** Chaves que a série representa: `[key]` ou, em "Outros", todas as excedentes. */
  keys: readonly K[];
}

/** Resultado da resolução das cores das séries. */
export interface ResolvedPalette<K extends string = string> {
  /** Todas as séries, com "Outros" no fim quando houver excedentes. */
  all: readonly ResolvedSeries<K>[];
  /** As séries que não estão escondidas. */
  visible: readonly ResolvedSeries<K>[];
  /** Chaves das séries agrupadas em "Outros". */
  overflow: readonly K[];
}

/** Intervalo do eixo de tempo. */
export type TimeBucket = 'hour' | 'day';

export interface ChartPoint {
  x: number;
  y: number;
}

export interface LinearScale {
  map: (value: number) => number;
  ticks: (count?: number) => number[];
}

export interface BandScale {
  map: (key: string) => number;
  bandwidth: number;
}

export interface ChartPosition {
  row: number;
  column: number;
}

export interface ChartKeyboardOptions {
  rows: number;
  columns: number;
}

export interface ChartKeyboard {
  active: ChartPosition;
  setActive: (position: ChartPosition) => void;
  onKeyDown: (event: KeyboardEvent) => void;
  tabIndexOf: (row: number, column: number) => 0 | -1;
  isActive: (row: number, column: number) => boolean;
}

export interface ChartTick {
  value: string;
  position: number;
}

export interface ChartAxisProps {
  orientation: 'bottom' | 'left';
  ticks: readonly ChartTick[];
  length: number;
}

export interface ChartFrameContextValue {
  inFrame: true;
}
