import { MonthOptions } from './types';
import {
  errorMessage,
  formatMonth,
  getBdDateParts,
  isValidDate,
  rejectLegacyIndianMethod,
} from './utils';

function getMonthBD(day: number, month: number): number {
  let result: number;

  switch (true) {
    case (month === 4 && day > 14) || (month === 5 && day < 15):
      result = 1;
      break;
    case (month === 5 && day > 14) || (month === 6 && day < 16):
      result = 2;
      break;
    case (month === 6 && day > 15) || (month === 7 && day < 16):
      result = 3;
      break;
    case (month === 7 && day > 15) || (month === 8 && day < 16):
      result = 4;
      break;
    case (month === 8 && day > 15) || (month === 9 && day < 17):
      result = 5;
      break;
    case (month === 9 && day > 16) || (month === 10 && day < 16):
      result = 6;
      break;
    case (month === 10 && day > 15) || (month === 11 && day < 16):
      result = 7;
      break;
    case (month === 11 && day > 15) || (month === 0 && day < 15):
      result = 8;
      break;
    case (month === 0 && day > 14) || (month === 1 && day < 14):
      result = 9;
      break;
    case (month === 1 && day > 13) || (month === 2 && day < 15):
      result = 10;
      break;
    case (month === 2 && day > 14) || (month === 3 && day < 14):
      result = 11;
      break;
    default:
      result = 0;
      break;
  }

  return result;
}

export function getMonth(
  date: Date = new Date(),
  options: MonthOptions = {}
): string {
  rejectLegacyIndianMethod(options);
  if (!isValidDate(date)) {
    throw new Error(errorMessage);
  }

  const { day, month } = getBdDateParts(date);
  return formatMonth(getMonthBD(day, month), options.format);
}
