import { getDay } from './getDay';
import { getMonth } from './getMonth';
import { getWeekDay } from './getWeekDay';
import { getYear } from './getYear';
import { DateOptions } from './types';
import { errorMessage, isValidDate, rejectLegacyIndianMethod } from './utils';

export function getDate(date: Date = new Date(), options: DateOptions = {}) {
  rejectLegacyIndianMethod(options);
  if (!isValidDate(date)) {
    throw new Error(errorMessage);
  }

  const { format = 'eeee, D MMMM, YYYY' } = options;
  return format
    .replace(/eeee|eee/gi, (fmt) =>
      getWeekDay(date, { format: fmt === 'eee' ? fmt : 'eeee' })
    )
    .replace(/DD|D/gi, (fmt) =>
      getDay(date, { format: fmt === 'DD' ? fmt : 'D' })
    )
    .replace(/MMMM|MM|M/gi, (fmt) =>
      getMonth(date, { format: fmt === 'M' || fmt === 'MM' ? fmt : 'MMMM' })
    )
    .replace(/YYYYb|YYYY|YY/gi, (fmt) =>
      getYear(date, { format: fmt === 'YY' || fmt === 'YYYYb' ? fmt : 'YYYY' })
    );
}
