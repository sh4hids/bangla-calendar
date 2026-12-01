/* eslint-disable @typescript-eslint/no-explicit-any */
import { DayFormat, MonthFormat, WeekDayFormat, YearFormat } from './types';

export const convertNumbers = (data: any) => {
  const numbers = {
    0: '০',
    1: '১',
    2: '২',
    3: '৩',
    4: '৪',
    5: '৫',
    6: '৬',
    7: '৭',
    8: '৮',
    9: '৯',
    '.': '.',
    '-': '-',
  };
  let result = '';

  if (!data) {
    return '';
  }

  const input = data.toString();
  const { length } = input;

  for (let i = 0; i < length; i++) {
    if (Number.isNaN(parseFloat(input[i])) || Number.isNaN(input[i] - 0)) {
      result += input[i];
    } else {
      result += numbers[input[i] as keyof typeof numbers];
    }
  }
  return result;
};

export const banglaMonths = [
  'বৈশাখ',
  'জ্যৈষ্ঠ',
  'আষাঢ়',
  'শ্রাবণ',
  'ভাদ্র',
  'আশ্বিন',
  'কার্তিক',
  'অগ্রহায়ণ',
  'পৌষ',
  'মাঘ',
  'ফাল্গুন',
  'চৈত্র',
];

export const banglaWeekDays = [
  'রবি',
  'সোম',
  'মঙ্গল',
  'বুধ',
  'বৃহস্পতি',
  'শুক্র',
  'শনি',
];

export const isLeapYear = (year: number = 0): boolean =>
  year % 100 === 0 ? year % 400 === 0 : year % 4 === 0;

export const isValidDate = (date: any): boolean => {
  if (Object.prototype.toString.call(date) === '[object Date]') {
    if (isNaN(date)) {
      return false;
    }
    return true;
  }
  return false;
};

const bdDateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Dhaka',
  calendar: 'gregory',
  numberingSystem: 'latn',
  era: 'short',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  weekday: 'short',
});
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function getBdDateParts(date: Date) {
  const parts = bdDateFormatter.formatToParts(date);
  const getPart = (type: string) =>
    parts.find((part) => part.type === type)?.value;
  const year = Number(getPart('year'));

  return {
    year: getPart('era') === 'BC' ? 1 - year : year,
    month: Number(getPart('month')) - 1,
    day: Number(getPart('day')),
    weekday: weekdays.indexOf(getPart('weekday') ?? ''),
  };
}

export const formatDay = (day: number = 1, format: DayFormat = 'D'): string => {
  let d = day.toString();

  switch (format) {
    case 'DD':
      d = d.length === 1 ? `0${d}` : d;
      return convertNumbers(d);
    default:
      return convertNumbers(day);
  }
};

export const formatWeekDay = (
  day: number = 0,
  format: WeekDayFormat = 'eeee'
): string => {
  switch (format) {
    case 'eee':
      return banglaWeekDays[day];
    default:
      return `${banglaWeekDays[day]}বার`;
  }
};

export const formatMonth = (
  month: number = 0,
  format: MonthFormat = 'MMMM'
): string => {
  let m = (month + 1).toString();
  switch (format) {
    case 'M':
      return convertNumbers(m);
    case 'MM':
      m = m.length === 1 ? `0${m}` : m;
      return convertNumbers(m);
    default:
      return banglaMonths[month];
  }
};

export const formatYear = (
  year: number = 0,
  format: YearFormat = 'YYYY'
): string => {
  const y = year.toString();

  switch (format) {
    case 'YY':
      return convertNumbers(y.substring(y.length - 2));
    case 'YYYYb':
      return `${convertNumbers(y)} (বঙ্গাব্দ)`;
    default:
      return convertNumbers(y);
  }
};

export function rejectLegacyIndianMethod(options: object): void {
  if ('calculationMethod' in options && options.calculationMethod === 'IN') {
    throw new RangeError(
      "calculationMethod: 'IN' is no longer supported. Only the Bangladesh calendar is available."
    );
  }
}

export const errorMessage = 'Invalid Date';
