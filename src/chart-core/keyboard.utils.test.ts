import { clampPosition, nextPosition } from './keyboard.utils';

const move = (row: number, column: number, key: string) => nextPosition({ row, column }, key, 3, 4);

describe('keyboard positions', () => {
  it('moves across columns and rows', () => {
    expect(move(0, 0, 'ArrowRight')).toEqual({ row: 0, column: 1 });
    expect(move(0, 0, 'ArrowDown')).toEqual({ row: 1, column: 0 });
    expect(move(1, 1, 'ArrowLeft')).toEqual({ row: 1, column: 0 });
    expect(move(1, 1, 'ArrowUp')).toEqual({ row: 0, column: 1 });
  });

  it('jumps to the first and last column', () => {
    expect(move(2, 1, 'End')).toEqual({ row: 2, column: 3 });
    expect(move(2, 1, 'Home')).toEqual({ row: 2, column: 0 });
  });

  it('stops at the edges without wrapping', () => {
    expect(move(0, 0, 'ArrowLeft')).toEqual({ row: 0, column: 0 });
    expect(move(0, 0, 'ArrowUp')).toEqual({ row: 0, column: 0 });
    expect(move(2, 3, 'ArrowRight')).toEqual({ row: 2, column: 3 });
    expect(move(2, 3, 'ArrowDown')).toEqual({ row: 2, column: 3 });
  });

  it('ignores other keys', () => {
    expect(move(0, 0, 'Enter')).toBeNull();
    expect(move(0, 0, 'a')).toBeNull();
    expect(move(0, 0, 'Tab')).toBeNull();
  });

  it('clamps a position to a smaller grid', () => {
    expect(clampPosition({ row: 2, column: 3 }, 2, 2)).toEqual({ row: 1, column: 1 });
    expect(clampPosition({ row: 1, column: 1 }, 0, 0)).toEqual({ row: 0, column: 0 });
  });
});
