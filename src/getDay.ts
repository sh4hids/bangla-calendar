import { DayOptions } from './types';
import {
  errorMessage,
  formatDay,
  getBdDateParts,
  isLeapYear,
  isValidDate,
  rejectLegacyIndianMethod,
} from './utils';

function getDayBD(day: number, month: number, year: number): number {
  let banglaDay: number;
  switch (month) {
    case 0:
      banglaDay = day < 15 ? day + 16 : day - 14;
      break;
    case 1:
      banglaDay = day < 14 ? day + 17 : day - 13;
      break;
    case 2:
      if (isLeapYear(year)) {
        banglaDay = day < 15 ? day + 16 : day - 14;
      } else {
        banglaDay = day < 15 ? day + 15 : day - 14;
      }
      break;
    case 3:
      banglaDay = day < 14 ? day + 17 : day - 13;
      break;
    case 4:
      banglaDay = day < 15 ? day + 17 : day - 14;
      break;
    case 5:
      banglaDay = day < 15 ? day + 17 : day - 14;
      break;
    case 6:
      banglaDay = day < 16 ? day + 16 : day - 15;
      break;
    case 7:
      banglaDay = day < 16 ? day + 16 : day - 15;
      break;
    case 8:
      banglaDay = day < 16 ? day + 16 : day - 15;
      break;
    case 9:
      banglaDay = day < 17 ? day + 15 : day - 16;
      break;
    case 10:
      banglaDay = day < 16 ? day + 15 : day - 15;
      break;
    default:
      banglaDay = day < 16 ? day + 15 : day - 15;
      break;
  }
  return banglaDay;
}

export function getDay(
  date: Date = new Date(),
  options: DayOptions = {}
): string {
  rejectLegacyIndianMethod(options);
  if (!isValidDate(date)) {
    throw new Error(errorMessage);
  }

  const { day, month, year } = getBdDateParts(date);
  return formatDay(getDayBD(day, month, year), options.format);
}
