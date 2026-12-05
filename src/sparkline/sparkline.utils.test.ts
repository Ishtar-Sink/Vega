import { directionOf, sparkPoints } from './sparkline.utils';

describe('sparkPoints', () => {
  it('spreads the points across the width', () => {
    expect(sparkPoints([0, 10])).toEqual([
      { x: 0, y: 22 },
      { x: 100, y: 2 },
    ]);
    expect(sparkPoints([0, 5, 10])[1]).toEqual({ x: 50, y: 12 });
  });

  it('draws a flat line for equal values', () => {
    expect(sparkPoints([4, 4, 4]).map((point) => point.y)).toEqual([12, 12, 12]);
  });

  it('centers a single point', () => {
    expect(sparkPoints([7])).toEqual([{ x: 50, y: 12 }]);
  });

  it('returns no points without data', () => {
    expect(sparkPoints([])).toEqual([]);
  });
});

describe('directionOf', () => {
  it('gives the direction of a change', () => {
    expect(directionOf(2)).toBe('increase');
    expect(directionOf(-0.5)).toBe('decrease');
    expect(directionOf(0)).toBe('noChange');
  });
});
