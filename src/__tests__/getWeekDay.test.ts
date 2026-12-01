import { getWeekDay } from '../getWeekDay';

describe('getWeekDay', () => {
  it('converts August 16, 2022 to মঙ্গলবার', () => {
    expect(getWeekDay(new Date('2022-08-16T00:00:00+06:00'))).toBe('মঙ্গলবার');
  });

  it('returns Invalid Date for invalid dates', () => {
    expect(getWeekDay(new Date(NaN))).toBe('Invalid Date');
  });
});
