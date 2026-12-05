import { arcPath, areaPath, linePath } from './path.utils';

describe('paths', () => {
  it('draws a line through the points', () => {
    expect(
      linePath([
        { x: 0, y: 10 },
        { x: 10, y: 20 },
      ]),
    ).toBe('M0,10L10,20');
    expect(linePath([])).toBe('');
  });

  it('breaks the line at a missing point', () => {
    expect(
      linePath([{ x: 0, y: 10 }, { x: 10, y: 20 }, null, { x: 30, y: 5 }, { x: 40, y: 15 }]),
    ).toBe('M0,10L10,20M30,5L40,15');
  });

  it('rounds coordinates to two decimals', () => {
    expect(linePath([null, { x: 1.234, y: 5.678 }])).toBe('M1.23,5.68');
  });

  it('closes the area down to its base', () => {
    expect(
      areaPath(
        [
          { x: 0, y: 10 },
          { x: 10, y: 20 },
        ],
        [
          { x: 0, y: 50 },
          { x: 10, y: 50 },
        ],
      ),
    ).toBe('M0,10L10,20L10,50L0,50Z');
  });

  it('splits the area at a missing point', () => {
    const top = [{ x: 0, y: 10 }, { x: 10, y: 20 }, null, { x: 30, y: 5 }, { x: 40, y: 15 }];
    const base = [{ x: 0, y: 50 }, { x: 10, y: 50 }, null, { x: 30, y: 50 }, { x: 40, y: 50 }];
    expect(areaPath(top, base)).toBe('M0,10L10,20L10,50L0,50ZM30,5L40,15L40,50L30,50Z');
  });

  it('draws a donut slice clockwise from the top', () => {
    expect(arcPath(50, 50, 30, 40, 0, Math.PI / 2)).toBe(
      'M50,10A40,40,0,0,1,90,50L80,50A30,30,0,0,0,50,20Z',
    );
    expect(arcPath(50, 50, 30, 40, 0, 1.5 * Math.PI)).toBe(
      'M50,10A40,40,0,1,1,10,50L20,50A30,30,0,1,0,50,20Z',
    );
  });

  it('draws a full ring in two halves', () => {
    const path = arcPath(50, 50, 30, 40, 0, 2 * Math.PI);
    expect(path.match(/A40,40/g)).toHaveLength(2);
    expect(path.match(/A30,30/g)).toHaveLength(2);
    expect(path).not.toContain('NaN');
  });
});
