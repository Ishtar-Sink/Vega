import { defaultFormatValue, markLabel } from './format.utils';

describe('format', () => {
  it('formats numbers in pt-BR by default', () => {
    expect(defaultFormatValue()(1234.5)).toBe('1.234,5');
    expect(defaultFormatValue('en-US')(1234.5)).toBe('1,234.5');
  });

  it('names a mark with series, category and value', () => {
    expect(markLabel('Retrabalho', '08:00', '12')).toBe('Retrabalho, 08:00: 12');
  });
});
