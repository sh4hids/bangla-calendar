import { getDate } from '..';

// Month starts and lengths follow the revised Bangladesh calendar (2019–present):
// https://en.wikipedia.org/wiki/Bangladeshi_national_calendar
const rollovers = [
  ['2025-04-14', 'রবিবার, ৩০ চৈত্র, ১৪৩১', 'সোমবার, ১ বৈশাখ, ১৪৩২'],
  ['2025-05-15', 'বুধবার, ৩১ বৈশাখ, ১৪৩২', 'বৃহস্পতিবার, ১ জ্যৈষ্ঠ, ১৪৩২'],
  ['2025-06-15', 'শনিবার, ৩১ জ্যৈষ্ঠ, ১৪৩২', 'রবিবার, ১ আষাঢ়, ১৪৩২'],
  ['2025-07-16', 'মঙ্গলবার, ৩১ আষাঢ়, ১৪৩২', 'বুধবার, ১ শ্রাবণ, ১৪৩২'],
  ['2025-08-16', 'শুক্রবার, ৩১ শ্রাবণ, ১৪৩২', 'শনিবার, ১ ভাদ্র, ১৪৩২'],
  ['2025-09-16', 'সোমবার, ৩১ ভাদ্র, ১৪৩২', 'মঙ্গলবার, ১ আশ্বিন, ১৪৩২'],
  ['2025-10-17', 'বৃহস্পতিবার, ৩১ আশ্বিন, ১৪৩২', 'শুক্রবার, ১ কার্তিক, ১৪৩২'],
  ['2025-11-16', 'শনিবার, ৩০ কার্তিক, ১৪৩২', 'রবিবার, ১ অগ্রহায়ণ, ১৪৩২'],
  ['2025-12-16', 'সোমবার, ৩০ অগ্রহায়ণ, ১৪৩২', 'মঙ্গলবার, ১ পৌষ, ১৪৩২'],
  ['2026-01-15', 'বুধবার, ৩০ পৌষ, ১৪৩২', 'বৃহস্পতিবার, ১ মাঘ, ১৪৩২'],
  ['2026-02-14', 'শুক্রবার, ৩০ মাঘ, ১৪৩২', 'শনিবার, ১ ফাল্গুন, ১৪৩২'],
  ['2026-03-15', 'শনিবার, ২৯ ফাল্গুন, ১৪৩২', 'রবিবার, ১ চৈত্র, ১৪৩২'],
];

function expectRollover(date: string, previous: string, next: string) {
  const midnight = new Date(`${date}T00:00:00+06:00`);

  expect(getDate(new Date(midnight.getTime() - 1))).toBe(previous);
  expect(getDate(midnight)).toBe(next);
}

describe('Bangladesh calendar boundaries', () => {
  it.each(rollovers)('rolls over at Dhaka midnight on %s', expectRollover);

  it('ends Falgun on day 30 in a Gregorian leap year', () => {
    expectRollover(
      '2024-03-15',
      'বৃহস্পতিবার, ৩০ ফাল্গুন, ১৪৩০',
      'শুক্রবার, ১ চৈত্র, ১৪৩০'
    );
  });

  it('ends Falgun on day 29 in a Gregorian non-leap century year', () => {
    expectRollover(
      '2100-03-15',
      'রবিবার, ২৯ ফাল্গুন, ১৫০৬',
      'সোমবার, ১ চৈত্র, ১৫০৬'
    );
  });
});
