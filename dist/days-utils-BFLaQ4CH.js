import { assert } from '@ember/debug';
import { localeStartOfWeek, endOf, endOfWeek, startOf, startOfWeek, formatDate, normalizeCalendarDay, isSame, isBefore, isAfter } from './utils.js';

const DAY_IN_MS = 86400000;
const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
function localeStartOfWeekOrFallback(startOfWeek, locale) {
  if (startOfWeek) {
    return parseInt(startOfWeek, 10);
  }
  return localeStartOfWeek(locale);
}
function weekdaysNames(localeStartOfWeek, weekdayFormat, weekdays, weekdaysMin, weekdaysShort) {
  let weekdaysNames;
  if (weekdayFormat === 'long') {
    weekdaysNames = weekdays;
  } else if (weekdayFormat === 'min') {
    weekdaysNames = weekdaysMin;
  } else {
    weekdaysNames = weekdaysShort;
  }
  return weekdaysNames.slice(localeStartOfWeek).concat(weekdaysNames.slice(0, localeStartOfWeek));
}
function firstDay(currentCenter, localeStartOfWeek) {
  const firstDay = startOf(currentCenter, 'month');
  return startOfWeek(firstDay, localeStartOfWeek);
}
function weeks(days, showDaysAround) {
  const weeks = [];
  let i = 0;
  while (days[i]) {
    let daysOfWeek = days.slice(i, i + 7);
    if (!showDaysAround) {
      daysOfWeek = daysOfWeek.filter(d => d.isCurrentMonth);
    }
    weeks.push({
      id: `week-of-${daysOfWeek[0]?.id}`,
      days: daysOfWeek,
      missingDays: 7 - daysOfWeek.length
    });
    i += 7;
  }
  return weeks;
}
function handleDayKeyDown(e, focusedId, days) {
  if (!focusedId) {
    return;
  }
  let day, index;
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
function focusDate(uniqueId, id, element) {
  let rootElement = document;
  if (element) {
    rootElement = element.getRootNode();
  }
  const dayElement = rootElement.querySelector(`[data-power-calendar-id="${uniqueId}"] [data-date="${id}"]`);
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
function tabbableDayId(weeks, focusedId, lastFocusedId) {
  const days = weeks.flatMap(w => w.days).filter(d => !d.isDisabled);
  const findById = id => id ? days.find(d => d.id === id) : undefined;
  const currentMonthDays = days.filter(d => d.isCurrentMonth);
  const day = findById(focusedId) ?? findById(lastFocusedId) ?? currentMonthDays.find(d => d.isSelected) ?? currentMonthDays.find(d => d.isToday) ?? currentMonthDays[0];
  return day?.id ?? null;
}
function buildDay(date, today, calendar, focusedId, currentCenter, dayIsSelected, minDate, maxDate, disabledDates, dayIsDisabledExtended) {
  const id = formatDate(date, 'YYYY-MM-DD');
  const isDisabled = typeof dayIsDisabledExtended === 'function' ? dayIsDisabledExtended(date, calendar, minDate, maxDate, disabledDates) : dayIsDisabled(date, calendar, minDate, maxDate, disabledDates);
  return normalizeCalendarDay({
    id,
    number: date.getDate(),
    date: new Date(date),
    isDisabled: isDisabled,
    isFocused: focusedId === id,
    isCurrentMonth: isSame(date, currentCenter, 'month'),
    isToday: isSame(date, today, 'day'),
    isSelected: dayIsSelected(date, calendar)
  });
}
function dayIsDisabled(date, calendar, minDate, maxDate, disabledDates) {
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
    const disabledInRange = disabledDates.some(d => {
      const isSameDay = isSame(date, d, 'day');
      const isWeekDayIncludes = WEEK_DAYS.indexOf(d) !== -1 && formatDate(date, 'ddd') === d;
      return isSameDay || isWeekDayIncludes;
    });
    if (disabledInRange) {
      return true;
    }
  }
  return false;
}
function lastDay(localeStartOfWeek, currentCenter) {
  assert('The center of the calendar is an invalid date.', !isNaN(currentCenter.getTime()));
  const lastDay = endOf(currentCenter, 'month');
  return endOfWeek(lastDay, localeStartOfWeek);
}
function handleClick(e, days, calendar) {
  const dayEl = e.target?.closest('[data-date]');
  if (dayEl) {
    const dateStr = dayEl.dataset['date'];
    const day = days.find(d => d.id === dateStr);
    if (day) {
      if (calendar.actions.select) {
        calendar.actions.select(day, calendar, e);
      }
      return day;
    }
  }
}

export { DAY_IN_MS as D, lastDay as a, buildDay as b, weeks as c, focusDate as d, handleClick as e, firstDay as f, dayIsDisabled as g, handleDayKeyDown as h, localeStartOfWeekOrFallback as l, tabbableDayId as t, weekdaysNames as w };
//# sourceMappingURL=days-utils-BFLaQ4CH.js.map
