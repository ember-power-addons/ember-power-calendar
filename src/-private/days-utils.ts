import { assert } from '@ember/debug';
import {
  endOf,
  endOfWeek,
  formatDate,
  isAfter,
  isBefore,
  isSame,
  localeStartOfWeek,
  normalizeCalendarDay,
  startOf,
  startOfWeek,
  type BaseCalendarAPI,
  type PowerCalendarDay,
  type TWeekdayFormat,
} from '../utils.ts';

export const DAY_IN_MS = 86400000;
export const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export interface Week {
  id: string;
  days: PowerCalendarDay[];
  missingDays: number;
}

export function localeStartOfWeekOrFallback(
  startOfWeek: string | undefined,
  locale: string,
): number {
  if (startOfWeek) {
    return parseInt(startOfWeek, 10);
  }
  return localeStartOfWeek(locale);
}

export function weekdaysNames(
  localeStartOfWeek: number,
  weekdayFormat: TWeekdayFormat,
  weekdays: string[],
  weekdaysMin: string[],
  weekdaysShort: string[],
): string[] {
  let weekdaysNames;
  if (weekdayFormat === 'long') {
    weekdaysNames = weekdays;
  } else if (weekdayFormat === 'min') {
    weekdaysNames = weekdaysMin;
  } else {
    weekdaysNames = weekdaysShort;
  }
  return weekdaysNames
    .slice(localeStartOfWeek)
    .concat(weekdaysNames.slice(0, localeStartOfWeek));
}

export function firstDay(currentCenter: Date, localeStartOfWeek: number): Date {
  const firstDay = startOf(currentCenter, 'month');
  return startOfWeek(firstDay, localeStartOfWeek);
}

export function weeks(
  days: PowerCalendarDay[],
  showDaysAround: boolean,
): Week[] {
  const weeks: Week[] = [];
  let i = 0;
  while (days[i]) {
    let daysOfWeek = days.slice(i, i + 7);
    if (!showDaysAround) {
      daysOfWeek = daysOfWeek.filter((d) => d.isCurrentMonth);
    }
    weeks.push({
      id: `week-of-${daysOfWeek[0]?.id}`,
      days: daysOfWeek,
      missingDays: 7 - daysOfWeek.length,
    });
    i += 7;
  }
  return weeks;
}

export function handleDayKeyDown(
  e: KeyboardEvent,
  focusedId: string | null,
  days: PowerCalendarDay[],
): PowerCalendarDay | undefined {
  if (!focusedId) {
    return;
  }
  let day, index: number | undefined;
  for (let i = 0; i < days.length; i++) {
    if (days[i]?.id === focusedId) {
      index = i;
      break;
    }
  }

  if (index === undefined) {
    return;
  }

  if (e.key === 'ArrowUp') {
    e.preventDefault();
    const newIndex = index - 7;
    day = days[newIndex];
    if (day?.isDisabled) {
      for (let i = newIndex + 1; i <= index; i++) {
        day = days[i];
        if (!day?.isDisabled) {
          break;
        }
      }
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    const newIndex = index + 7;
    day = days[newIndex];
    if (day?.isDisabled) {
      for (let i = newIndex - 1; i >= index; i--) {
        day = days[i];
        if (!day?.isDisabled) {
          break;
        }
      }
    }
  } else if (e.key === 'ArrowLeft') {
    day = days[index - 1];
    if (day?.isDisabled) {
      return;
    }
  } else if (e.key === 'ArrowRight') {
    day = days[index + 1];
    if (day?.isDisabled) {
      return;
    }
  } else {
    return;
  }

  return day;
}

export function focusDate(
  uniqueId: string,
  id: string,
  element?: HTMLElement,
): void {
  let rootElement: Document | HTMLElement = document;
  if (element) {
    rootElement = element.getRootNode() as HTMLElement;
  }
  const dayElement: HTMLElement | null = rootElement.querySelector(
    `[data-power-calendar-id="${uniqueId}"] [data-date="${id}"]`,
  );
  if (dayElement) {
    dayElement.focus();
  }
}

/**
 * Returns the id of the day that acts as the grid's single tab stop
 * (roving tabindex, see WAI-ARIA grid pattern), so the grid stays reachable
 * by keyboard even when no day currently has focus.
 *
 * Priority: focused day > last focused day > selected day > today >
 * first selectable day of the current month.
 */
export function tabbableDayId(
  weeks: Week[],
  focusedId: string | null,
  lastFocusedId: string | null,
): string | null {
  const days = weeks.flatMap((w) => w.days).filter((d) => !d.isDisabled);
  const findById = (id: string | null) =>
    id ? days.find((d) => d.id === id) : undefined;
  const currentMonthDays = days.filter((d) => d.isCurrentMonth);

  const day =
    findById(focusedId) ??
    findById(lastFocusedId) ??
    currentMonthDays.find((d) => d.isSelected) ??
    currentMonthDays.find((d) => d.isToday) ??
    currentMonthDays[0];

  return day?.id ?? null;
}

export function buildDay<T extends BaseCalendarAPI<T>>(
  date: Date,
  today: Date,
  calendar: T,
  focusedId: string | null,
  currentCenter: Date,
  dayIsSelected: (date: Date, calendar: T) => boolean,
  minDate?: Date,
  maxDate?: Date,
  disabledDates?: Array<Date | string>,
  dayIsDisabledExtended?: (
    date: Date,
    calendar: T,
    minDate?: Date,
    maxDate?: Date,
    disabledDates?: Array<Date | string>,
  ) => boolean,
): PowerCalendarDay {
  const id = formatDate(date, 'YYYY-MM-DD');

  let isDisabled = false;
  if (typeof dayIsDisabledExtended === 'function') {
    isDisabled = dayIsDisabledExtended(
      date,
      calendar,
      minDate,
      maxDate,
      disabledDates,
    );
  } else {
    isDisabled = dayIsDisabled(date, calendar, minDate, maxDate, disabledDates);
  }

  return normalizeCalendarDay({
    id,
    number: date.getDate(),
    date: new Date(date),
    isDisabled: isDisabled,
    isFocused: focusedId === id,
    isCurrentMonth: isSame(date, currentCenter, 'month'),
    isToday: isSame(date, today, 'day'),
    isSelected: dayIsSelected(date, calendar),
  });
}

export function dayIsDisabled<T extends BaseCalendarAPI<T>>(
  date: Date,
  calendar: T,
  minDate?: Date,
  maxDate?: Date,
  disabledDates?: Array<Date | string>,
): boolean {
  const isDisabled = !calendar.actions.select;
  if (isDisabled) {
    return true;
  }

  if (minDate && isBefore(date, startOf(minDate, 'day'))) {
    return true;
  }

  if (maxDate && isAfter(date, endOf(maxDate, 'day'))) {
    return true;
  }

  if (disabledDates) {
    const disabledInRange = disabledDates.some((d) => {
      const isSameDay = isSame(date, d as Date, 'day');
      const isWeekDayIncludes =
        WEEK_DAYS.indexOf(d as string) !== -1 && formatDate(date, 'ddd') === d;
      return isSameDay || isWeekDayIncludes;
    });

    if (disabledInRange) {
      return true;
    }
  }

  return false;
}

export function lastDay(localeStartOfWeek: number, currentCenter: Date): Date {
  assert(
    'The center of the calendar is an invalid date.',
    !isNaN(currentCenter.getTime()),
  );
  const lastDay = endOf(currentCenter, 'month');
  return endOfWeek(lastDay, localeStartOfWeek);
}

export function handleClick<T extends BaseCalendarAPI<T>>(
  e: MouseEvent,
  days: PowerCalendarDay[],
  calendar: T,
): PowerCalendarDay | undefined {
  const dayEl: HTMLElement | null | undefined = (
    e.target as HTMLElement | null
  )?.closest('[data-date]');
  if (dayEl) {
    const dateStr = dayEl.dataset['date'];
    const day = days.find((d) => d.id === dateStr);
    if (day) {
      if (calendar.actions.select) {
        calendar.actions.select(day, calendar, e);
      }

      return day;
    }
  }
}
