import {
  DEFAULT_CHART_LABELS,
  MAX_COLOR_SLOTS,
  OTHERS_COLOR,
  OTHERS_KEY,
} from './chart-core.constants';
import type { ChartSeries, ColorSlot, ResolvedPalette, ResolvedSeries } from './chart-core.types';

// O aviso fica para o bundler de quem usa: `import.meta.env.DEV` sumiria no build da biblioteca.
export function isDevelopment(): boolean {
  return typeof process === 'undefined' || process.env.NODE_ENV !== 'production';
}

/** Variável CSS da cor de uma posição da paleta. */
export function seriesColor(slot: ColorSlot): string {
  return `var(--chart-${String(slot)})`;
}

const SLOTS: readonly ColorSlot[] = [1, 2, 3, 4, 5, 6, 7, 8];

function assignSlots<K extends string>(series: readonly ChartSeries<K>[]): ColorSlot[] {
  const owners = new Map<ColorSlot, string>();
  const slots: (ColorSlot | undefined)[] = series.map((item) => {
    const slot = item.colorSlot;
    if (slot === undefined) return undefined;
    const owner = owners.get(slot);
    if (owner === undefined) {
      owners.set(slot, item.name);
      return slot;
    }
    if (isDevelopment()) {
      console.warn(
        'ChartSeries: a posição de cor ' +
          String(slot) +
          ' já é da série ' +
          owner +
          '; a série ' +
          item.name +
          ' recebe a próxima livre.',
      );
    }
    return undefined;
  });
  const free = SLOTS.filter((slot) => !owners.has(slot));
  return slots.map((slot) => slot ?? free.shift() ?? MAX_COLOR_SLOTS);
}

/**
 * Resolve a cor de cada série. A cor segue a série, e esconder uma não muda a cor das demais
 * (RN-01); da 9ª em diante, as séries viram uma só, "Outros", na cor da borda (RN-02).
 */
export function resolveSeries<K extends string>(
  series: readonly ChartSeries<K>[],
  hiddenKeys: readonly K[] = [],
  othersName: string = DEFAULT_CHART_LABELS.others,
): ResolvedPalette<K> {
  const colored = series.slice(0, MAX_COLOR_SLOTS);
  const overflow = series.slice(MAX_COLOR_SLOTS).map((s) => s.key);
  const slots = assignSlots(colored);
  const all: ResolvedSeries<K>[] = colored.map((item, index) => {
    const slot = slots[index] ?? MAX_COLOR_SLOTS;
    return { key: item.key, name: item.name, color: seriesColor(slot), slot, keys: [item.key] };
  });
  if (overflow.length > 0) {
    all.push({
      key: OTHERS_KEY,
      name: othersName,
      color: OTHERS_COLOR,
      slot: null,
      keys: overflow,
    });
  }
  const hidden = new Set(hiddenKeys);
  const visible = all.filter((item) => !item.keys.every((key) => hidden.has(key)));
  return { all, visible, overflow };
}

/** Soma, por dado, os valores das séries agrupadas em "Outros". */
export function othersValue<D, K extends string>(
  value: (d: D, key: K) => number,
  overflow: readonly K[],
): (d: D) => number {
  return (d) => overflow.reduce((sum, key) => sum + value(d, key), 0);
}
