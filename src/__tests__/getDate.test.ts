import { getDate, getDay, getMonth, getWeekDay, getYear } from '..';

describe('getDate', () => {
  it.each([
    ['2022-03-28T06:22:03+06:00', 'সোমবার, ১৪ চৈত্র, ১৪২৮'],
    ['2023-03-16T06:22:03+06:00', 'বৃহস্পতিবার, ২ চৈত্র, ১৪২৯'],
    ['2022-04-14T06:22:03+06:00', 'বৃহস্পতিবার, ১ বৈশাখ, ১৪২৯'],
    ['2023-12-16', 'শনিবার, ১ পৌষ, ১৪৩০'],
    ['2023-06-19', 'সোমবার, ৫ আষাঢ়, ১৪৩০'],
    ['2026-04-14T00:00:00+06:00', 'মঙ্গলবার, ১ বৈশাখ, ১৪৩৩'],
    ['2026-03-01T00:00:00+06:00', 'রবিবার, ১৬ ফাল্গুন, ১৪৩২'],
  ])('converts %s to %s', (date, expected) => {
    expect(getDate(new Date(date))).toBe(expected);
  });

  it('uses the Dhaka date consistently without mutating the input', () => {
    const date = new Date('2026-04-13T18:00:00Z');
    const timestamp = date.getTime();

    expect(getDate(date)).toBe('মঙ্গলবার, ১ বৈশাখ, ১৪৩৩');
    expect(date.getTime()).toBe(timestamp);
    expect(getWeekDay(date)).toBe('মঙ্গলবার');
    expect(getDay(date)).toBe('১');
    expect(getMonth(date)).toBe('বৈশাখ');
    expect(getYear(date)).toBe('১৪৩৩');
    expect(getDate(new Date(timestamp - 1))).toBe('সোমবার, ৩০ চৈত্র, ১৪৩২');
  });

  it('accepts format options without a calculation method', () => {
    const date = new Date('2026-04-14T00:00:00+06:00');
    expect(getDate(date, { format: 'eee, DD/MM/YY' })).toBe('মঙ্গল, ০১/০১/৩৩');
  });
});

it.each([
  ['getDate', getDate],
  ['getDay', getDay],
  ['getMonth', getMonth],
  ['getWeekDay', getWeekDay],
  ['getYear', getYear],
] as const)(
  '%s rejects the retired Indian calculation method',
  (_, convert) => {
    const date = new Date('2026-04-14T00:00:00+06:00');
    const legacyOptions = { format: undefined, calculationMethod: 'IN' };
    expect(() => convert(date, legacyOptions)).toThrow(
      "calculationMethod: 'IN' is no longer supported"
    );
  }
);
