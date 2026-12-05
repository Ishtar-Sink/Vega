import { bucketStart, formatBucket, timeBuckets } from './time.utils';

const tz = process.env.TZ;
beforeAll(() => {
  process.env.TZ = 'America/Sao_Paulo';
});
afterAll(() => {
  process.env.TZ = tz;
});

describe('time buckets', () => {
  it('keeps a regular hourly grid when an hour is missing', () => {
    const dates = [
      new Date(2026, 11, 5, 8, 15),
      new Date(2026, 11, 5, 10, 40),
      new Date(2026, 11, 5, 8, 50),
    ];
    expect(timeBuckets(dates, 'hour').map((d) => formatBucket(d, 'hour'))).toEqual([
      '08:00',
      '09:00',
      '10:00',
    ]);
  });

  it('walks days across the year', () => {
    const dates = [new Date(2026, 11, 30, 14), new Date(2027, 0, 2, 3)];
    expect(timeBuckets(dates, 'day').map((d) => formatBucket(d, 'day'))).toEqual([
      '30/12',
      '31/12',
      '01/01',
      '02/01',
    ]);
  });

  it('returns no bucket without dates', () => {
    expect(timeBuckets([], 'hour')).toEqual([]);
  });

  it('starts buckets at the local hour', () => {
    expect(bucketStart(new Date('2026-12-05T11:47:00Z'), 'hour')).toBe(
      Date.parse('2026-12-05T11:00:00Z'),
    );
  });

  it('buckets by local day, not UTC', () => {
    expect(bucketStart(new Date('2026-12-05T02:30:00Z'), 'day')).toBe(
      Date.parse('2026-12-04T03:00:00Z'),
    );
  });

  it('formats with the locale', () => {
    expect(formatBucket(new Date(2026, 11, 5, 8), 'day', 'en-US')).toBe('12/05');
  });
});
