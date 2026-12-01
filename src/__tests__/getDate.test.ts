import { getDate, getDay, getMonth, getWeekDay, getYear } from '..';

describe('getDate', () => {
  const march28 = new Date('March 28 2022 06:22:03 GMT+0600');
  describe(`Date: ${march28}`, () => {
    it(`(BD) should return 'সোমবার, ১৪ চৈত্র, ১৪২৮'`, () => {
      expect(getDate(march28)).toEqual('সোমবার, ১৪ চৈত্র, ১৪২৮');
    });
    it(`(IN) should return 'সোমবার, ১৩ চৈত্র, ১৪২৮'`, () => {
      expect(getDate(march28, { calculationMethod: 'IN' })).toEqual(
        'সোমবার, ১৩ চৈত্র, ১৪২৮'
      );
    });
  });

  const march162023 = new Date('March 16 2023 06:22:03 GMT+0600');
  describe(`Date: ${march162023}`, () => {
    it(`(BD) should return 'বৃহস্পতিবার, ২ চৈত্র, ১৪২৯'`, () => {
      expect(getDate(march162023)).toEqual('বৃহস্পতিবার, ২ চৈত্র, ১৪২৯');
    });
    it(`(IN) should return 'বৃহস্পতিবার, ১ চৈত্র, ১৪২৯'`, () => {
      expect(getDate(march162023, { calculationMethod: 'IN' })).toEqual(
        'বৃহস্পতিবার, ১ চৈত্র, ১৪২৯'
      );
    });
  });

  const april142022 = new Date('April 14 2022 06:22:03 GMT+0600');
  describe(`Date: ${april142022}`, () => {
    it(`(BD) should return 'বৃহস্পতিবার, ১ বৈশাখ, ১৪২৯'`, () => {
      expect(getDate(april142022)).toEqual('বৃহস্পতিবার, ১ বৈশাখ, ১৪২৯');
    });
    it(`(IN) should return 'বৃহস্পতিবার, ৩০ চৈত্র, ১৪২৮'`, () => {
      expect(getDate(april142022, { calculationMethod: 'IN' })).toEqual(
        'বৃহস্পতিবার, ৩০ চৈত্র, ১৪২৮'
      );
    });
  });

  const december162022 = new Date('2023-12-16');
  describe(`Date: ${december162022}`, () => {
    it(`(BD) should return 'শনিবার, ১ পৌষ, ১৪৩০'`, () => {
      expect(getDate(december162022)).toEqual('শনিবার, ১ পৌষ, ১৪৩০');
    });
    it(`(IN) should return 'শনিবার, ২৯ অগ্রহায়ণ, ১৪৩০'`, () => {
      expect(getDate(december162022, { calculationMethod: 'IN' })).toEqual(
        'শনিবার, ২৯ অগ্রহায়ণ, ১৪৩০'
      );
    });
  });
  const june192023 = new Date('2023-06-19');
  describe(`Date: ${june192023}`, () => {
    it(`(BD) should return 'সোমবার, ৫ আষাঢ়, ১৪৩০'`, () => {
      expect(getDate(june192023)).toEqual('সোমবার, ৫ আষাঢ়, ১৪৩০');
    });
    it(`(IN) should return 'সোমবার, ৩ আষাঢ়, ১৪৩০'`, () => {
      expect(getDate(june192023, { calculationMethod: 'IN' })).toEqual(
        'সোমবার, ৩ আষাঢ়, ১৪৩০'
      );
    });
  });
  const april142026 = new Date('2026-04-14T00:00:00+06:00');
  describe(`Date: ${april142026}`, () => {
    it(`(BD) should return 'মঙ্গলবার, ১ বৈশাখ, ১৪৩৩'`, () => {
      expect(getDate(april142026)).toEqual('মঙ্গলবার, ১ বৈশাখ, ১৪৩৩');
    });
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

  const march12026 = new Date('2026-03-01T00:00:00+06:00');
  describe(`Date: ${march12026}`, () => {
    it(`(BD) should return 'রবিবার, ১৬ ফাল্গুন, ১৪৩২'`, () => {
      expect(getDate(march12026)).toEqual('রবিবার, ১৬ ফাল্গুন, ১৪৩২');
    });
  });
});
