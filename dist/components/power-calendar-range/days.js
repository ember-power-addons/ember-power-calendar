import { buildTask } from 'ember-concurrency/async-arrow-runtime';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { service } from '@ember/service';
import emberPowerCalendarDayClasses from '../../helpers/ember-power-calendar-day-classes.js';
import { eq, or } from 'ember-truth-helpers';
import { withLocale, getWeekdaysMin, getWeekdaysShort, getWeekdays, isBefore, add, normalizeDate, formatDate, isBetween, isSame, diff } from '../../utils.js';
import { l as localeStartOfWeekOrFallback, w as weekdaysNames, a as lastDay, f as firstDay, t as tabbableDayId, c as weeks, h as handleDayKeyDown, d as focusDate, e as handleClick, D as DAY_IN_MS, g as dayIsDisabled, b as buildDay } from '../../days-utils-BFLaQ4CH.js';
import { modifier } from 'ember-modifier';
import { on } from '@ember/modifier';
import { timeout } from 'ember-concurrency';
import { precompileTemplate } from '@ember/template-compilation';
import { setComponentTemplate } from '@ember/component';
import { g, i, n } from 'decorator-transforms/runtime-esm';

class PowerCalendarRangeDays extends Component {
  static {
    g(this.prototype, "powerCalendar", [service]);
  }
  #powerCalendar = (i(this, "powerCalendar"), void 0);
  static {
    g(this.prototype, "focusedId", [tracked], function () {
      return null;
    });
  }
  #focusedId = (i(this, "focusedId"), void 0);
  static {
    g(this.prototype, "lastFocusedId", [tracked], function () {
      return null;
    });
  }
  #lastFocusedId = (i(this, "lastFocusedId"), void 0);
  didSetup = false;
  element;
  lastKeyDownWasSpace = false;
  get weekdayFormat() {
    return this.args.weekdayFormat || 'short'; // "min" | "short" | "long"
  }
  get showDaysAround() {
    return this.args.showDaysAround !== undefined ? this.args.showDaysAround : true;
  }
  get weekdaysMin() {
    return withLocale(this.args.calendar.locale, getWeekdaysMin);
  }
  get weekdaysShort() {
    return withLocale(this.args.calendar.locale, getWeekdaysShort);
  }
  get weekdays() {
    return withLocale(this.args.calendar.locale, getWeekdays);
  }
  get localeStartOfWeek() {
    return localeStartOfWeekOrFallback(this.args.startOfWeek, this.args.calendar.locale);
  }
  get weekdaysNames() {
    return weekdaysNames(this.localeStartOfWeek, this.weekdayFormat, this.weekdays, this.weekdaysMin, this.weekdaysShort);
  }
  get days() {
    const today = this.powerCalendar.getDate();
    const theLastDay = lastDay(this.localeStartOfWeek, this.currentCenter);
    let day = firstDay(this.currentCenter, this.localeStartOfWeek);
    const days = [];
    while (isBefore(day, theLastDay)) {
      days.push(this.buildDay(day, today, this.args.calendar));
      day = add(day, 1, 'day');
    }
    return days;
  }
  get tabbableDayId() {
    return tabbableDayId(this.weeks, this.focusedId, this.lastFocusedId);
  }
  get weeks() {
    return weeks(this.days, this.showDaysAround);
  }
  get currentCenter() {
    let center = this.args.center;
    if (!center) {
      center = this.args.selected?.start || this.args.calendar.center;
    }
    return normalizeDate(center) || this.args.calendar.center;
  }
  // Actions
  handleDayFocus(e) {
    const element = e.target;
    queueMicrotask(() => {
      if (!element) {
        return;
      }
      this._updateFocused(element.dataset['date']);
    });
  }
  static {
    n(this.prototype, "handleDayFocus", [action]);
  }
  handleDayBlur() {
    queueMicrotask(() => {
      let activeElement = document.activeElement;
      if (this.element?.getRootNode() instanceof ShadowRoot) {
        activeElement = this.element.getRootNode().host.shadowRoot?.activeElement ?? null;
      }
      let rootElement = document;
      if (this.element) {
        rootElement = this.element.getRootNode();
      }
      const dayElement = rootElement.querySelector(`[data-power-calendar-id="${this.args.calendar.uniqueId}"] [data-date="${this.focusedId}"]`);
      if (!activeElement || activeElement !== dayElement) {
        this._updateFocused(null);
      }
    });
  }
  static {
    n(this.prototype, "handleDayBlur", [action]);
  }
  async handleKeyDown(e) {
    this.lastKeyDownWasSpace = e.code === 'Space';
    const day = handleDayKeyDown(e, this.focusedId, this.days);
    if (!day || !day?.isCurrentMonth) {
      if (this.args.calendar.actions.moveCenter) {
        if (e.key === 'ArrowUp' || e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
          const currentDay = this.days.find(x => x.id === this.focusedId)?.date;
          if (currentDay) {
            let date = currentDay;
            let step = 1;
            if (e.key === 'ArrowUp') {
              date = add(currentDay, -7, 'day');
              step = -1;
            } else if (e.key === 'ArrowLeft') {
              date = add(currentDay, -1, 'day');
              step = -1;
            } else if (e.key === 'ArrowRight') {
              date = add(currentDay, 1, 'day');
            } else if (e.key === 'ArrowDown') {
              date = add(currentDay, 7, 'day');
            }
            await this.focusDay(e, date, step);
            return;
          }
        }
      }
    }
    if (!day) {
      return;
    }
    this.focusedId = day.id;
    queueMicrotask(() => {
      focusDate(this.args.calendar.uniqueId, this.focusedId ?? '', this.element);
    });
  }
  static {
    n(this.prototype, "handleKeyDown", [action]);
  }
  async handleClick(e) {
    const selectedDay = handleClick(e, this.days, this.args.calendar);
    if (this.lastKeyDownWasSpace && selectedDay && (this.args.calendar.minRange ?? 0) > 0 && !this.args.calendar.selected?.end) {
      const focusDay = add(selectedDay.date, (this.args.calendar.minRange ?? 0) / DAY_IN_MS, 'day');
      const dayInCurrentCalendar = this.days.some(x => x.id === formatDate(focusDay, 'YYYY-MM-DD') && x.isCurrentMonth);
      await this.focusDay(e, focusDay, dayInCurrentCalendar ? 0 : 1);
    }
    this.lastKeyDownWasSpace = false;
  }
  static {
    n(this.prototype, "handleClick", [action]);
  }
  setup = modifier(element => {
    if (this.didSetup) {
      return;
    }
    this.element = element;
    this.didSetup = true;
    if (this.args.autofocus) {
      if (this.args.autofocus) {
        void this.initialFocus.perform();
      }
    }
  });
  initialFocus = buildTask(() => ({
    context: this,
    generator: function* () {
      yield timeout(50);
      const activeDay = this.days.find(x => x.isSelected && !x.isDisabled);
      if (activeDay) {
        this.focusedId = activeDay.id;
      } else {
        const todayDay = this.days.find(x => x.isToday && !x.isDisabled);
        if (todayDay) {
          this.focusedId = todayDay.id ?? '';
        } else {
          const firstSelectableDay = this.days.find(x => !x.isDisabled);
          if (firstSelectableDay) {
            this.focusedId = firstSelectableDay.id ?? '';
          } else {
            this.focusedId = this.days.find(x => !x.isCurrentMonth)?.id ?? '';
          }
        }
      }
      focusDate(this.args.calendar.uniqueId, this.focusedId ?? '', this.element);
    }
  }), null, "initialFocus", null);
  async focusDay(e, date, step = 0) {
    if (dayIsDisabled(date, this.args.calendar, this.args.minDate, this.args.maxDate, this.args.disabledDates)) {
      return;
    }
    if (this.args.calendar.actions.moveCenter && step !== 0) {
      await this.args.calendar.actions.moveCenter(step, 'month', this.args.calendar, e);
    }
    this.focusedId = formatDate(date, 'YYYY-MM-DD');
    if (step !== 0) {
      queueMicrotask(() => {
        focusDate(this.args.calendar.uniqueId, this.focusedId ?? '', this.element);
      });
    } else {
      focusDate(this.args.calendar.uniqueId, this.focusedId ?? '', this.element);
    }
  }
  // Methods
  buildDay(date, today, calendar) {
    const day = buildDay(date, today, calendar, this.focusedId, this.currentCenter, this.dayIsSelected.bind(this), this.args.minDate, this.args.maxDate, this.args.disabledDates);
    const {
      start,
      end
    } = calendar.selected || {
      start: null,
      end: null
    };
    if (start && end) {
      day.isSelected = isBetween(date, start, end, 'day', '[]');
      day.isRangeStart = day.isSelected && isSame(date, start, 'day');
      day.isRangeEnd = day.isSelected && isSame(date, end, 'day');
    } else {
      day.isRangeEnd = false;
      if (!start) {
        day.isRangeStart = false;
      } else {
        day.isRangeStart = day.isSelected = isSame(date, start, 'day');
        if (!day.isDisabled) {
          const diffInMs = Math.abs(diff(day.date, start));
          const minRange = calendar.minRange;
          const maxRange = calendar.maxRange;
          day.isDisabled = minRange && diffInMs < minRange || maxRange !== null && maxRange !== undefined && diffInMs > maxRange;
        }
      }
    }
    return day;
  }
  dayIsSelected() {
    return false;
  }
  _updateFocused(id) {
    this.focusedId = id ?? null;
    if (id) {
      this.lastFocusedId = id;
    }
  }
  static {
    setComponentTemplate(precompileTemplate("{{!-- eslint-disable ember/template-no-invalid-interactive --}}\n<div class=\"ember-power-calendar-days\" data-power-calendar-id={{or @calendar.calendarUniqueId @calendar.uniqueId}} role=\"grid\" aria-labelledby=\"ember-power-calendar-nav-title-{{@calendar.uniqueId}}\" {{on \"click\" this.handleClick}} {{this.setup}} ...attributes>\n  <div class=\"ember-power-calendar-row ember-power-calendar-weekdays\" role=\"row\">\n    {{#each this.weekdaysNames as |wdn|}}\n      <div class=\"ember-power-calendar-weekday\" role=\"columnheader\">{{wdn}}</div>\n    {{/each}}\n  </div>\n  <div class=\"ember-power-calendar-day-grid\" role=\"rowgroup\" {{on \"keydown\" this.handleKeyDown}}>\n    {{#each this.weeks key=\"id\" as |week|}}\n      <div class=\"ember-power-calendar-row ember-power-calendar-week\" role=\"row\" data-missing-days={{week.missingDays}}>\n        {{#each week.days key=\"id\" as |day|}}\n          <button type=\"button\" role=\"gridcell\" data-date=\"{{day.id}}\" class={{emberPowerCalendarDayClasses day @calendar this.weeks @dayClass}} {{on \"focus\" this.handleDayFocus}} {{on \"blur\" this.handleDayBlur}} disabled={{day.isDisabled}} tabindex={{if (eq day.id this.tabbableDayId) \"0\" \"-1\"}} aria-selected={{if day.isSelected \"true\"}}>\n            {{#if (has-block)}}\n              {{yield day @calendar this.weeks}}\n            {{else}}\n              {{day.number}}\n            {{/if}}\n          </button>\n        {{/each}}\n      </div>\n    {{/each}}\n  </div>\n</div>", {
      strictMode: true,
      scope: () => ({
        or,
        on,
        emberPowerCalendarDayClasses,
        eq
      })
    }), this);
  }
}

export { PowerCalendarRangeDays as default };
//# sourceMappingURL=days.js.map
