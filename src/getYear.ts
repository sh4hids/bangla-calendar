import { YearOptions } from './types';
import {
  errorMessage,
  formatYear,
  getBdDateParts,
  isValidDate,
  rejectLegacyIndianMethod,
} from './utils';

export function getYear(
  date: Date = new Date(),
  options: YearOptions = {}
): string {
  rejectLegacyIndianMethod(options);
  if (!isValidDate(date)) {
    throw new Error(errorMessage);
  }

  const { day, month, year } = getBdDateParts(date);
  let banglaYear = year - 593;

  if (month < 3 || (month === 3 && day < 14)) {
    banglaYear = year - 594;
  }

  if (banglaYear < 1) {
    throw new Error(errorMessage);
  }

  return formatYear(banglaYear, options.format);
}
