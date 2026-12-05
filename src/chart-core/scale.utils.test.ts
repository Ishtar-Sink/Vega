import { bandScale, linearScale, niceDomain, stackValues } from './scale.utils';

describe('scales', () => {
  it('rounds the domain to nice numbers and includes zero', () => {
    expect(niceDomain(0, 87)).toEqual([0, 100]);
    expect(niceDomain(3, 7)).toEqual([0, 8]);
    expect(niceDomain(0, 12)).toEqual([0, 12.5]);
    expect(niceDomain(0, 0.9)).toEqual([0, 1]);
  });

  it('extends the domain below zero for negative values', () => {
    expect(niceDomain(-12, 30)).toEqual([-20, 30]);
    expect(niceDomain(-5, -1)).toEqual([-5, 0]);
  });

  it('falls back to zero to one without data', () => {
    expect(niceDomain(0, 0)).toEqual([0, 1]);
    expect(niceDomain(Infinity, -Infinity)).toEqual([0, 1]);
  });

  it('maps values linearly', () => {
    const scale = linearScale([0, 100], [200, 0]);
    expect(scale.map(25)).toBe(150);
    expect(scale.map(0)).toBe(200);
    expect(scale.map(100)).toBe(0);
    expect(linearScale([-20, 30], [0, 100]).map(0)).toBe(40);
    expect(linearScale([5, 5], [0, 100]).map(5)).toBe(0);
  });

  it('makes nice ticks', () => {
    expect(linearScale([0, 100], [200, 0]).ticks()).toEqual([0, 20, 40, 60, 80, 100]);
    expect(linearScale([0, 100], [200, 0]).ticks(2)).toEqual([0, 50, 100]);
    expect(linearScale([-20, 30], [0, 100]).ticks()).toEqual([-20, -10, 0, 10, 20, 30]);
    expect(linearScale([0, 1], [0, 1]).ticks()).toEqual([0, 0.2, 0.4, 0.6, 0.8, 1]);
    expect(linearScale([0, 12.5], [0, 1]).ticks()).toEqual([0, 2.5, 5, 7.5, 10, 12.5]);
  });

  it('splits a range into bands', () => {
    const bands = bandScale(['a', 'b', 'c', 'd'], [0, 400]);
    expect(bands.bandwidth).toBe(80);
    expect(bands.map('a')).toBe(10);
    expect(bands.map('b')).toBe(110);
    expect(bands.map('d')).toBe(310);
    const tight = bandScale(['a', 'b', 'c', 'd'], [0, 400], 0);
    expect(tight.bandwidth).toBe(100);
    expect(tight.map('b')).toBe(100);
    expect(bands.map('x')).toBeNaN();
    expect(bandScale([], [0, 400]).bandwidth).toBe(0);
  });

  it('stacks positives up and negatives down', () => {
    expect(
      stackValues([
        [3, -2, 4],
        [-1, -1, 2],
      ]),
    ).toEqual([
      [
        [0, 3],
        [0, -2],
        [3, 7],
      ],
      [
        [0, -1],
        [-1, -2],
        [0, 2],
      ],
    ]);
    expect(stackValues([[0, 5]])).toEqual([
      [
        [0, 0],
        [0, 5],
      ],
    ]);
  });
});
