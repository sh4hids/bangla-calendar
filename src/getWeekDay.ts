import { WeekDayOptions } from './types';
import {
  errorMessage,
  formatWeekDay,
  getBdDateParts,
  isValidDate,
} from './utils';

export function getWeekDay(
  date: Date = new Date(),
  options: WeekDayOptions = { format: 'eeee' }
): string {
  if (!isValidDate(date)) return errorMessage;

  const { format, calculationMethod = 'BD' } = options;
  const weekday =
    calculationMethod === 'BD' ? getBdDateParts(date).weekday : date.getDay();
  return formatWeekDay(weekday, format);
}
