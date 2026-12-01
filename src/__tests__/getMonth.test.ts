import { getMonth } from '../getMonth';

describe('getMonth', () => {
  it.each([
    ['2021-04-13', 'চৈত্র'],
    ['2021-04-14', 'বৈশাখ'],
    ['2021-04-15', 'বৈশাখ'],
  ])('converts %s to %s', (date, expected) => {
    expect(getMonth(new Date(`${date}T00:00:00+06:00`))).toBe(expected);
  });

  it('rejects invalid dates', () => {
    expect(() => getMonth(new Date(NaN))).toThrow('Invalid Date');
  });
});
