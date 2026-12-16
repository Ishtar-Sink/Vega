import { describe, expect, it } from 'vitest';
import { formatSize } from './attachment-list.utils';

describe('formatSize', () => {
  it.each([
    [0, '0 B'],
    [1023, '1.023 B'],
    [1024, '1 KB'],
    [1536, '1,5 KB'],
    [1048576, '1 MB'],
    [1073741824, '1 GB'],
    [2199023255552, '2.048 GB'],
  ])('%i bytes viram %s', (bytes, text) => {
    expect(formatSize(bytes, 'pt-BR')).toBe(text);
  });
});
