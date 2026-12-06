import { describe, expect, it } from 'vitest';
import { gridMax, heatmapGrid, intensity, labelStep } from './heatmap.utils';

describe('heatmap utils', () => {
  it('builds the grid in row and column order', () => {
    const data = [
      { r: 'b', c: 'y', v: 3 },
      { r: 'a', c: 'x', v: 1 },
      { r: 'a', c: 'x', v: 2 },
      { r: 'z', c: 'x', v: 9 },
    ];
    const grid = heatmapGrid(
      data,
      ['a', 'b'],
      ['x', 'y'],
      (d) => d.r,
      (d) => d.c,
      (d) => d.v,
    );
    expect(grid).toEqual([
      [3, 0],
      [0, 3],
    ]);
  });

  it('scales the intensity from 0 to 100', () => {
    expect(intensity(0, 50)).toBe(0);
    expect(intensity(25, 50)).toBe(50);
    expect(intensity(50, 50)).toBe(100);
    expect(intensity(1, 3)).toBe(33);
  });

  it('gives zero intensity when everything is zero', () => {
    expect(
      gridMax([
        [0, 0],
        [0, 0],
      ]),
    ).toBe(0);
    expect(intensity(0, 0)).toBe(0);
  });

  it('treats negative values as zero intensity', () => {
    expect(intensity(-5, 10)).toBe(0);
  });

  it('spaces the column labels to fit', () => {
    expect(labelStep(24, 432, 28)).toBe(2);
    expect(labelStep(24, 276, 28)).toBe(3);
    expect(labelStep(7, 432, 28)).toBe(1);
  });
});
