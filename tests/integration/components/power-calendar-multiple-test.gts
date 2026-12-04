import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, type TestContext } from '@ember/test-helpers';
import { isSame, formatDate } from '#src/test-support/helpers.ts';
import PowerCalendarMultiple from '#src/components/power-calendar-multiple.gts';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';
import type PowerCalendarService from '#src/services/power-calendar.ts';
import type { TPowerCalendarMultipleOnSelect } from '#src/components/power-calendar-multiple.gts';
import type { PowerCalendarDay } from '#src/utils.ts';
import HostWrapper from '../../../demo-app/components/host-wrapper.gts';
import { getRootNode } from '../../helpers';

interface Context extends TestContext {
  element: HTMLElement;
  disabledDates: Date[];
  datesToSelect: PowerCalendarDay[];
  selected: Date[] | undefined;
  onSelect?: TPowerCalendarMultipleOnSelect | undefined;
}

module('Integration | Component | <PowerCalendarMultiple>', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function () {
    const calendarService = this.owner.lookup(
      'service:power-calendar',
    ) as PowerCalendarService;
    calendarService.date = new Date(2013, 9, 18);
  });

  test<Context>('When a multiple calendar receives an array of dates, those dates are marked as selected', async function (assert) {
    const self = this;

    assert.expect(5);
    this.selected = [
      new Date(2016, 1, 5),
      new Date(2016, 1, 9),
      new Date(2016, 1, 15),
    ];

    await render<Context>(
      <template>
        <HostWrapper>
          <PowerCalendarMultiple @selected={{self.selected}} as |calendar|>
            <calendar.Nav />
            <calendar.Days />
          </PowerCalendarMultiple>
        </HostWrapper>
      </template>,
    );
    assert
      .dom('.ember-power-calendar-nav', getRootNode(this.element))
      .containsText(
        'February 2016',
        'The calendar is centered in the month of the first selected date',
      );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2016-02-05"]',
        getRootNode(this.element),
      )
      .hasClass(
        'ember-power-calendar-day--selected',
        'The first selected day is selected',
      );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2016-02-09"]',
        getRootNode(this.element),
      )
      .hasClass(
        'ember-power-calendar-day--selected',
        'The second selected day is selected',
      );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2016-02-15"]',
        getRootNode(this.element),
      )
      .hasClass(
        'ember-power-calendar-day--selected',
        'The third selected day is selected',
      );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2016-02-08"]',
        getRootNode(this.element),
      )
      .hasNoClass(
        'ember-power-calendar-day--selected',
        "The days in between those aren't day is selected",
      );
  });

  test<Context>('When days are clicked in a multiple calendar, the `onSelect` action is called with the acumulated list of days, in the order they were clicked', async function (assert) {
    const self = this;

    let callsCount = 0;
    this.onSelect = (days, calendar, e) => {
      callsCount++;
      if (callsCount === 1) {
        assert.strictEqual(days.date.length, 1);
        assert.ok(isSame(days.date[0]!, new Date(2013, 9, 5), 'day'));
      } else if (callsCount === 2) {
        assert.strictEqual(days.date.length, 2);
        assert.ok(isSame(days.date[0]!, new Date(2013, 9, 5), 'day'));
        assert.ok(isSame(days.date[1]!, new Date(2013, 9, 15), 'day'));
      } else if (callsCount === 3) {
        assert.strictEqual(days.date.length, 3);
        assert.ok(isSame(days.date[0]!, new Date(2013, 9, 5), 'day'));
        assert.ok(isSame(days.date[1]!, new Date(2013, 9, 15), 'day'));
        assert.ok(isSame(days.date[2]!, new Date(2013, 9, 9), 'day'));
      } else {
        assert.strictEqual(days.date.length, 2);
        assert.ok(isSame(days.date[0]!, new Date(2013, 9, 5), 'day'));
        assert.ok(isSame(days.date[1]!, new Date(2013, 9, 9), 'day'));
      }
      // @ts-expect-error Unsafe call of a(n) `error` type typed value.

      assert.isCalendar(
        calendar,
        "The second argument is the calendar's public API",
      );
      assert.ok(e instanceof Event, 'The third argument is an event');
      this.set('selected', days.date);
    };

    await render<Context>(
      <template>
        <HostWrapper>
          <PowerCalendarMultiple
            @selected={{self.selected}}
            @onSelect={{self.onSelect}}
            as |calendar|
          >
            <calendar.Nav />
            <calendar.Days />
          </PowerCalendarMultiple>
        </HostWrapper>
      </template>,
    );

    assert
      .dom('.ember-power-calendar-day--selected', getRootNode(this.element))
      .doesNotExist('No days are selected');

    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
      ) as HTMLElement,
    );

    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');

    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-15"]',
      ) as HTMLElement,
    );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-15"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');

    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-09"]',
      ) as HTMLElement,
    );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-15"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-09"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');

    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-15"]',
      ) as HTMLElement,
    );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-15"]',
        getRootNode(this.element),
      )
      .hasNoClass('ember-power-calendar-day--selected');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-09"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');
  });

  test<Context>('When an array of day objects are passed to the select action they are processed one at a time and added to the selected list passed to the user', async function (assert) {
    const self = this;

    this.datesToSelect = [
      new Date(2013, 9, 5),
      new Date(2013, 9, 15),
      new Date(2013, 9, 9),
      new Date(2013, 9, 15),
    ].map((date) => ({
      id: `test-${Math.random()}`,
      number: 1,
      date,
      isFocused: false,
      isCurrentMonth: true,
      isToday: false,
      isDisabled: false,
      isSelected: false,
    }));

    this.onSelect = (days) => {
      assert.strictEqual(days.date.length, 2);
      assert.ok(isSame(days.date[0]!, new Date(2013, 9, 5), 'day'));
      assert.ok(isSame(days.date[1]!, new Date(2013, 9, 9), 'day'));
    };

    await render<Context>(
      <template>
        <HostWrapper>
          <PowerCalendarMultiple
            @selected={{self.selected}}
            @onSelect={{self.onSelect}}
            as |calendar|
          >
            {{#if calendar.actions.select}}
              <button
                type="button"
                {{on
                  "click"
                  (fn calendar.actions.select self.datesToSelect calendar)
                }}
                id="test_button"
              ></button>
            {{/if}}
          </PowerCalendarMultiple>
        </HostWrapper>
      </template>,
    );

    await click(
      getRootNode(this.element).querySelector('#test_button') as HTMLElement,
    );
  });

  test<Context>('Clicking on a day selects it, and clicking again on it unselects it', async function (assert) {
    const self = this;

    assert.expect(13);
    this.onSelect = (selected) => {
      this.set('selected', selected.date);
    };
    await render<Context>(
      <template>
        <HostWrapper>
          <PowerCalendarMultiple
            @selected={{self.selected}}
            @onSelect={{self.onSelect}}
            as |calendar|
          >
            <calendar.Nav />
            <calendar.Days />
          </PowerCalendarMultiple>
        </HostWrapper>
      </template>,
    );
    assert
      .dom('.ember-power-calendar-day--selected', getRootNode(this.element))
      .doesNotExist('No days are selected');

    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
      ) as HTMLElement,
    );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');

    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-10"]',
      ) as HTMLElement,
    );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-10"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');

    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-12"]',
      ) as HTMLElement,
    );
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-10"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-12"]',
        getRootNode(this.element),
      )
      .hasClass('ember-power-calendar-day--selected');
    assert.strictEqual(
      formatDate(this.selected![0]!, 'YYYY-MM-DD'),
      '2013-10-05',
    );
    assert.strictEqual(
      formatDate(this.selected![1]!, 'YYYY-MM-DD'),
      '2013-10-10',
    );
    assert.strictEqual(
      formatDate(this.selected![2]!, 'YYYY-MM-DD'),
      '2013-10-12',
    );

    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-10"]',
      ) as HTMLElement,
    );
    assert.strictEqual(
      formatDate(this.selected![0]!, 'YYYY-MM-DD'),
      '2013-10-05',
    );
    assert.strictEqual(
      formatDate(this.selected![1]!, 'YYYY-MM-DD'),
      '2013-10-12',
    );

    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-12"]',
      ) as HTMLElement,
    );
    await click(
      getRootNode(this.element).querySelector(
        '.ember-power-calendar-day[data-date="2013-10-05"]',
      ) as HTMLElement,
    );
    assert
      .dom('.ember-power-calendar-day--selected', getRootNode(this.element))
      .doesNotExist('No days are selected');
  });

  test<Context>('If the user passes `@disabledDates=someDate` to multiple calendars, days on those days are disabled', async function (assert) {
    const self = this;

    assert.expect(13);
    this.disabledDates = [
      new Date(2013, 9, 15),
      new Date(2013, 9, 17),
      new Date(2013, 9, 21),
      new Date(2013, 9, 23),
    ];
    this.onSelect = (selected) => {
      this.set('selected', selected.date);
    };
    await render<Context>(
      <template>
        <HostWrapper>
          <PowerCalendarMultiple
            @selected={{self.selected}}
            @onSelect={{self.onSelect}}
            as |calendar|
          >
            <calendar.Nav />
            <calendar.Days @disabledDates={{self.disabledDates}} />
          </PowerCalendarMultiple>
        </HostWrapper>
      </template>,
    );

    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-14"]',
        getRootNode(this.element),
      )
      .isNotDisabled('The 14th is enabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-15"]',
        getRootNode(this.element),
      )
      .isDisabled('The 15th is disabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-14"]',
        getRootNode(this.element),
      )
      .isNotDisabled('The 16th is enabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-17"]',
        getRootNode(this.element),
      )
      .isDisabled('The 17th is disabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-21"]',
        getRootNode(this.element),
      )
      .isDisabled('The 21st is disabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-23"]',
        getRootNode(this.element),
      )
      .isDisabled('The 23rd is disabled');

    this.set('disabledDates', [new Date(2013, 9, 22)]);

    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-14"]',
        getRootNode(this.element),
      )
      .isNotDisabled('The 14th is enabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-15"]',
        getRootNode(this.element),
      )
      .isNotDisabled('The 15th is enabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-14"]',
        getRootNode(this.element),
      )
      .isNotDisabled('The 16th is enabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-17"]',
        getRootNode(this.element),
      )
      .isNotDisabled('The 17th is enabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-21"]',
        getRootNode(this.element),
      )
      .isNotDisabled('The 21st is enabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-23"]',
        getRootNode(this.element),
      )
      .isNotDisabled('The 23rd is enabled');
    assert
      .dom(
        '.ember-power-calendar-day[data-date="2013-10-23"]',
        getRootNode(this.element),
      )
      .isNotDisabled('The 22nd is disabled');
  });
  test<Context>('Without any focused day, exactly one day of a multiple calendar is reachable with the keyboard', async function (assert) {
    const self = this;

    this.onSelect = () => {};
    await render<Context>(
      <template>
        <HostWrapper>
          <PowerCalendarMultiple @onSelect={{self.onSelect}} as |calendar|>
            <calendar.Nav />
            <calendar.Days />
          </PowerCalendarMultiple>
        </HostWrapper>
      </template>,
    );

    const root = getRootNode(this.element);
    assert
      .dom('.ember-power-calendar-day[tabindex="0"]', root)
      .exists({ count: 1 }, 'exactly one day is a tab stop');
    assert
      .dom('.ember-power-calendar-day[data-date="2013-10-18"]', root)
      .hasAttribute('tabindex', '0', 'today is the tab stop');
  });
});
