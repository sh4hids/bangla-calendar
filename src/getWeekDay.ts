import { WeekDayOptions } from './types';
import {
  errorMessage,
  formatWeekDay,
  getBdDateParts,
  isValidDate,
  rejectLegacyIndianMethod,
} from './utils';

export function getWeekDay(
  date: Date = new Date(),
  options: WeekDayOptions = {}
): string {
  rejectLegacyIndianMethod(options);
  if (!isValidDate(date)) return errorMessage;

  return formatWeekDay(getBdDateParts(date).weekday, options.format);
}
