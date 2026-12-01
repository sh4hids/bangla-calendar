import { getYear } from '../getYear';

describe('getYear', () => {
  it.each([
    ['2021-04-14', '১৪২৮'],
    ['2022-04-14', '১৪২৯'],
    ['2022-04-15', '১৪২৯'],
    ['2024-04-14', '১৪৩১'],
  ])('converts %s to %s', (date, expected) => {
    expect(getYear(new Date(`${date}T00:00:00+06:00`))).toBe(expected);
  });

  it('rejects invalid dates', () => {
    expect(() => getYear(new Date(NaN))).toThrow('Invalid Date');
  });

  it('rejects dates before the first Bangla year', () => {
    expect(() => getYear(new Date('0593-04-13T00:00:00Z'))).toThrow(
      'Invalid Date'
    );
  });
});
