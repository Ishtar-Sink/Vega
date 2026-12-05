import type { BandScale, LinearScale } from './chart-core.types';

// Tira o erro de ponto flutuante de contas como 0,1 × 3.
function round12(n: number): number {
  return Number(n.toPrecision(12));
}

const NICE_FACTORS = [1, 2, 2.5, 5, 10];

function niceStep(raw: number): number {
  const exp = Math.floor(Math.log10(raw));
  const f = round12(raw / 10 ** exp);
  let factor = 10;
  for (const candidate of NICE_FACTORS) {
    if (candidate >= f) {
      factor = candidate;
      break;
    }
  }
  return round12(factor * 10 ** exp);
}

/** Domínio arredondado para números redondos, sempre com o zero. */
export function niceDomain(min: number, max: number, count = 5): [number, number] {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [0, 1];
  // Incluir o zero mantém um só eixo com a base no zero (RN-05).
  const lo = Math.min(0, min);
  const hi = Math.max(0, max);
  if (lo === hi) return [0, 1];
  const step = niceStep((hi - lo) / count);
  return [round12(Math.floor(lo / step) * step), round12(Math.ceil(hi / step) * step)];
}

/** Escala linear do domínio para o intervalo, com marcas redondas. */
export function linearScale(
  domain: readonly [number, number],
  range: readonly [number, number],
): LinearScale {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  return {
    map: (value) => (d0 === d1 ? r0 : r0 + ((value - d0) / (d1 - d0)) * (r1 - r0)),
    ticks: (count = 5) => {
      if (d0 === d1) return [d0];
      const step = niceStep((d1 - d0) / count);
      const ticks: number[] = [];
      for (let i = Math.ceil(round12(d0 / step)); round12(i * step) <= d1; i += 1) {
        ticks.push(round12(i * step));
      }
      return ticks;
    },
  };
}

/** Divide o intervalo em faixas iguais, uma por chave. */
export function bandScale(
  keys: readonly string[],
  range: readonly [number, number],
  padding = 0.2,
): BandScale {
  const [r0, r1] = range;
  const step = keys.length === 0 ? 0 : (r1 - r0) / keys.length;
  return {
    bandwidth: step * (1 - padding),
    map: (key) => {
      const i = keys.indexOf(key);
      return i < 0 ? NaN : r0 + i * step + (step * padding) / 2;
    },
  };
}

/** Empilha cada linha: positivos para cima do zero e negativos para baixo, separados (CB-02). */
export function stackValues(rows: readonly (readonly number[])[]): [number, number][][] {
  return rows.map((row) => {
    let pos = 0;
    let neg = 0;
    return row.map((v): [number, number] => {
      if (v >= 0) {
        const segment: [number, number] = [pos, pos + v];
        pos += v;
        return segment;
      }
      const segment: [number, number] = [neg, neg + v];
      neg += v;
      return segment;
    });
  });
}
