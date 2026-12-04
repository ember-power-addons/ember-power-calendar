# Changelog

## Release (2026-12-04)

* ember-power-calendar 2.0.3 (patch)

#### :bug: Bug Fix
* `ember-power-calendar`
  * [#697](https://github.com/ember-power-addons/ember-power-calendar/pull/697) Fix days grid not reachable by keyboard when no day is focused ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* `ember-power-calendar`
  * [#698](https://github.com/ember-power-addons/ember-power-calendar/pull/698) Update dependencies ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## Release (2026-11-16)

* ember-power-calendar 2.0.2 (patch)

#### :bug: Bug Fix
* `ember-power-calendar`
  * [#685](https://github.com/ember-power-addons/ember-power-calendar/pull/685) Replace `isArray` from `@ember/array` with native `Array.isArray` ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* `ember-power-calendar`
  * [#686](https://github.com/ember-power-addons/ember-power-calendar/pull/686) Update dependencies ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## Release (2026-10-17)

* ember-power-calendar 2.0.1 (patch)

#### :bug: Bug Fix
* `ember-power-calendar`
  * [#681](https://github.com/ember-power-addons/ember-power-calendar/pull/681) Do not re-export test-support/helpers into the host app tree ([@gbudjeakp](https://github.com/gbudjeakp))

#### Committers: 1
- Xzebaztian ([@gbudjeakp](https://github.com/gbudjeakp))

## Release (2026-07-19)

* ember-power-calendar 2.0.0 (major)

#### :boom: Breaking Change
* `ember-power-calendar`
  * [#630](https://github.com/ember-power-addons/ember-power-calendar/pull/630) Convert to modern scss api, Drop node-scss support ([@mkszepp](https://github.com/mkszepp))
  * [#621](https://github.com/ember-power-addons/ember-power-calendar/pull/621) Convert tests to ts & fix addon typing issues & remove support for `@tag=""` ([@mkszepp](https://github.com/mkszepp))
  * [#620](https://github.com/ember-power-addons/ember-power-calendar/pull/620) Move helpers to function based helpers (remove @ember/component usages) ([@mkszepp](https://github.com/mkszepp))
  * [#619](https://github.com/ember-power-addons/ember-power-calendar/pull/619) Drop support for ember < 4.12 ([@mkszepp](https://github.com/mkszepp))
  * [#618](https://github.com/ember-power-addons/ember-power-calendar/pull/618) Convert addon to gts, drop passing components as string & remove `@embroider/util` ([@mkszepp](https://github.com/mkszepp))

#### :rocket: Enhancement
* `ember-power-calendar`
  * [#641](https://github.com/ember-power-addons/ember-power-calendar/pull/641) Add sass/css export into package.json to support scss `pkg:` imports & update dependencies ([@mkszepp](https://github.com/mkszepp))
  * [#631](https://github.com/ember-power-addons/ember-power-calendar/pull/631) Add support for shadow dom ([@mkszepp](https://github.com/mkszepp))

#### :bug: Bug Fix
* `ember-power-calendar`
  * [#646](https://github.com/ember-power-addons/ember-power-calendar/pull/646) Fix unwanted jumping when `autofocus = true` ([@mkszepp](https://github.com/mkszepp))
  * [#641](https://github.com/ember-power-addons/ember-power-calendar/pull/641) Add sass/css export into package.json to support scss `pkg:` imports & update dependencies ([@mkszepp](https://github.com/mkszepp))
  * [#624](https://github.com/ember-power-addons/ember-power-calendar/pull/624) Convert docs to vite and gts & fix some typing issues in addon ([@mkszepp](https://github.com/mkszepp))

#### :memo: Documentation
* `ember-power-calendar`
  * [#647](https://github.com/ember-power-addons/ember-power-calendar/pull/647) Remove v1.x examples in docs ([@mkszepp](https://github.com/mkszepp))
  * [#634](https://github.com/ember-power-addons/ember-power-calendar/pull/634) Improve cookbook examples ([@mkszepp](https://github.com/mkszepp))
  * [#632](https://github.com/ember-power-addons/ember-power-calendar/pull/632) Add docs for migrate from 1.0 to 2.0 ([@mkszepp](https://github.com/mkszepp))
  * [#630](https://github.com/ember-power-addons/ember-power-calendar/pull/630) Convert to modern scss api, Drop node-scss support ([@mkszepp](https://github.com/mkszepp))
  * [#624](https://github.com/ember-power-addons/ember-power-calendar/pull/624) Convert docs to vite and gts & fix some typing issues in addon ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* `ember-power-calendar`
  * [#663](https://github.com/ember-power-addons/ember-power-calendar/pull/663) Update packages ([@mkszepp](https://github.com/mkszepp))
  * [#645](https://github.com/ember-power-addons/ember-power-calendar/pull/645) Add changelog from v1.8.1 ([@mkszepp](https://github.com/mkszepp))
  * [#639](https://github.com/ember-power-addons/ember-power-calendar/pull/639) Migrate from release-it to release-plan ([@mkszepp](https://github.com/mkszepp))
  * [#637](https://github.com/ember-power-addons/ember-power-calendar/pull/637) Update repo link ([@mkszepp](https://github.com/mkszepp))
  * [#636](https://github.com/ember-power-addons/ember-power-calendar/pull/636) Update dependencies ([@mkszepp](https://github.com/mkszepp))
  * [#635](https://github.com/ember-power-addons/ember-power-calendar/pull/635) Update ember-addon blueprint v0.17.0...v0.17.1 ([@mkszepp](https://github.com/mkszepp))
  * [#633](https://github.com/ember-power-addons/ember-power-calendar/pull/633) Change styleSheet loading for shadow root tests ([@mkszepp](https://github.com/mkszepp))
  * [#629](https://github.com/ember-power-addons/ember-power-calendar/pull/629) Remove vendor folder ([@mkszepp](https://github.com/mkszepp))
  * [#628](https://github.com/ember-power-addons/ember-power-calendar/pull/628) Remove ember/runloop from addon ([@mkszepp](https://github.com/mkszepp))
  * [#627](https://github.com/ember-power-addons/ember-power-calendar/pull/627) Move to new v2 blueprint ([@mkszepp](https://github.com/mkszepp))
  * [#625](https://github.com/ember-power-addons/ember-power-calendar/pull/625) Convert tests to gts ([@mkszepp](https://github.com/mkszepp))
  * [#623](https://github.com/ember-power-addons/ember-power-calendar/pull/623) Remove `Component` from all components ([@mkszepp](https://github.com/mkszepp))
  * [#622](https://github.com/ember-power-addons/ember-power-calendar/pull/622) Remove ownProp in test-app ([@mkszepp](https://github.com/mkszepp))
  * [#621](https://github.com/ember-power-addons/ember-power-calendar/pull/621) Convert tests to ts & fix addon typing issues & remove support for `@tag=""` ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))












## v1.8.1 (2026-05-08)

#### :bug: Bug Fix
* [#1124](https://github.com/ember-power-addons/ember-power-calendar/pull/642) Add sass/css export into package.json ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.8.0 (2025-09-16)

#### :rocket: Enhancement
* [#576](https://github.com/ember-power-addons/ember-power-calendar/pull/576) Allow `ember-truth-helpers` v5 as dependency ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.7.0 (2025-08-18)

#### :rocket: Enhancement
* [#575](https://github.com/ember-power-addons/ember-power-calendar/pull/575) Allow `ember-concurrency` v5 ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.6.0 (2025-08-06)

#### :rocket: Enhancement
* [#553](https://github.com/ember-power-addons/ember-power-calendar/pull/553) Improve accessibility ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.5.4 (2025-05-13)

#### :bug: Bug Fix
* [#550](https://github.com/ember-power-addons/ember-power-calendar/pull/550) Remove ember-source and glimmer tracking as a peer dependency ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.5.3 (2025-03-31)

#### :bug: Bug Fix
* [#549](https://github.com/ember-power-addons/ember-power-calendar/pull/549) Cleanup @ember/service deprecation ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.5.2 (2025-02-22)

#### :bug: Bug Fix
* [#548](https://github.com/ember-power-addons/ember-power-calendar/pull/548) Typing: Remove `calendar` from default blocks (not necessary to pass) ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.5.1 (2025-02-22)

#### :bug: Bug Fix
* [#547](https://github.com/ember-power-addons/ember-power-calendar/pull/547) Typing: Make `format` and `unit` optional in Nav signature ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.5.0 (2025-02-22)

#### :rocket: Enhancement
* [#541](https://github.com/ember-power-addons/ember-power-calendar/pull/541) Improve typescript story ([@mkszepp](https://github.com/mkszepp))

#### :bug: Bug Fix
* [#546](https://github.com/ember-power-addons/ember-power-calendar/pull/546) Typing: Allow `void` for onCenterChange return ([@mkszepp](https://github.com/mkszepp))
* [#545](https://github.com/ember-power-addons/ember-power-calendar/pull/545) Fix `ComponentLike` (glint) ([@mkszepp](https://github.com/mkszepp))
* [#544](https://github.com/ember-power-addons/ember-power-calendar/pull/544) Fix typing for glint ([@mkszepp](https://github.com/mkszepp))
* [#543](https://github.com/ember-power-addons/ember-power-calendar/pull/543) Fix memory leak of `window.__powerCalendars` (remove hash when empty) ([@apellerano-pw](https://github.com/apellerano-pw))
* [#541](https://github.com/ember-power-addons/ember-power-calendar/pull/541) Improve typescript story ([@mkszepp](https://github.com/mkszepp))

#### Committers: 2
- Andrew Pellerano ([@apellerano-pw](https://github.com/apellerano-pw))
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.4.0 (2025-01-27)

#### :rocket: Enhancement
* [#539](https://github.com/ember-power-addons/ember-power-calendar/pull/539) Allow `@ember/test-helpers` v5.x and update ember-cli to 6.1 ([@mkszepp](https://github.com/mkszepp))

#### :bug: Bug Fix
* [#538](https://github.com/ember-power-addons/ember-power-calendar/pull/538) Fix css variable in vendor css ([@mkszepp](https://github.com/mkszepp))

#### :memo: Documentation
* [#537](https://github.com/ember-power-addons/ember-power-calendar/pull/537) Update `date-fns` meta package link ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* [#540](https://github.com/ember-power-addons/ember-power-calendar/pull/540) Update ember-basic-dropdown & ember-power-select ([@mkszepp](https://github.com/mkszepp))
* [#539](https://github.com/ember-power-addons/ember-power-calendar/pull/539) Allow `@ember/test-helpers` v5.x and update ember-cli to 6.1 ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.3.1 (2024-11-19)

#### :bug: Bug Fix
* [#535](https://github.com/ember-power-addons/ember-power-calendar/pull/535) Fix default variable values (css calc isn't working correctly) ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* [#536](https://github.com/ember-power-addons/ember-power-calendar/pull/536) Add fastboot in test-app ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.3.0 (2024-11-12)

#### :rocket: Enhancement
* [#530](https://github.com/ember-power-addons/ember-power-calendar/pull/530) Allow `@glimmer/component` v2 ([@mkszepp](https://github.com/mkszepp))

#### :memo: Documentation
* [#529](https://github.com/ember-power-addons/ember-power-calendar/pull/529) Remove `ember-prism`, use `primsjs` in docs ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* [#528](https://github.com/ember-power-addons/ember-power-calendar/pull/528) Replace scss to css compiler while rollup ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.2.0 (2024-09-09)

#### :rocket: Enhancement
* [#525](https://github.com/ember-power-addons/ember-power-calendar/pull/525) Allow `@ember/test-helpers` v4 as dependency ([@mkszepp](https://github.com/mkszepp))
* [#497](https://github.com/ember-power-addons/ember-power-calendar/pull/497) Add support for css variables to mixin ([@HanneloreVerbraekel](https://github.com/HanneloreVerbraekel))

#### :bug: Bug Fix
* [#520](https://github.com/ember-power-addons/ember-power-calendar/pull/520) Add missing mixin css part in generated css file (vanilla css) ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* [#526](https://github.com/ember-power-addons/ember-power-calendar/pull/526) Update dependencies ([@mkszepp](https://github.com/mkszepp))
* [#489](https://github.com/ember-power-addons/ember-power-calendar/pull/489) Add addon blueprint config & update ([@mkszepp](https://github.com/mkszepp))

#### Committers: 2
- Hannelore Verbraekel ([@HanneloreVerbraekel](https://github.com/HanneloreVerbraekel))
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.1.0 (2024-05-06)

#### :rocket: Enhancement
* [#485](https://github.com/ember-power-addons/ember-power-calendar/pull/485) Remove `@ember/render-modifiers` ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- Markus Sanin ([@mkszepp](https://github.com/mkszepp))

## v1.0.2 (2024-04-08)

#### :bug: Bug Fix
* [#466](https://github.com/ember-power-addons/ember-power-calendar/pull/466) Fix use of dataset API in findCalendarGuid test-helper ([@nickschot](https://github.com/nickschot))

#### Committers: 1
- Nick Schot ([@nickschot](https://github.com/nickschot))

## v1.0.1 (2024-03-15)

#### :bug: Bug Fix
* [#429](https://github.com/ember-power-addons/ember-power-calendar/pull/429) Use datelibrary to compare months ([@eltonvus](https://github.com/eltonvus))

#### :house: Internal
* [#430](https://github.com/ember-power-addons/ember-power-calendar/pull/430) Remove NodeJs info (not necessary for v2 addon) ([@mkszepp](https://github.com/mkszepp))

#### Committers: 2
- Elton ([@eltonvus](https://github.com/eltonvus))
- [@mkszepp](https://github.com/mkszepp)

## v1.0.0 (2024-03-12)

Braking parts:

* Addon is now a V2 addon
* Addon is now written in Typescript
* You need to add `ember-concurrency` (v4) to your dependencies

## v0.22.0-beta.8 (2024-03-05)

#### :bug: Bug Fix
* [#395](https://github.com/ember-power-addons/ember-power-calendar/pull/395) Fix TS block interface ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## v0.22.0-beta.7 (2024-02-13)

#### :bug: Bug Fix
* [#393](https://github.com/ember-power-addons/ember-power-calendar/pull/393) Remove moment & luxon types from interfaces ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## v0.22.0-beta.6 (2024-02-12)

#### :boom: Breaking Change
* [#387](https://github.com/ember-power-addons/ember-power-calendar/pull/387) Update ember-concurrency to v4 and move to peerDependencies ([@mkszepp](https://github.com/mkszepp))
* [#381](https://github.com/ember-power-addons/ember-power-calendar/pull/381) Convert Addon to Typescript & add glint ([@mkszepp](https://github.com/mkszepp))

#### :rocket: Enhancement
* [#386](https://github.com/ember-power-addons/ember-power-calendar/pull/386) Add interface for date library & fix some types ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* [#384](https://github.com/ember-power-addons/ember-power-calendar/pull/384) Add glint in docs ([@mkszepp](https://github.com/mkszepp))
* [#383](https://github.com/ember-power-addons/ember-power-calendar/pull/383) Stricter dep management ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## v0.22.0-beta.5 (2024-01-18)

#### :house: Internal
* [#365](https://github.com/ember-power-addons/ember-power-calendar/pull/365) Update ember-cli to 5.5 ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## v0.22.0-beta.4 (2024-01-09)

#### :rocket: Enhancement
* [#349](https://github.com/ember-power-addons/ember-power-calendar/pull/349) Add option to use `ember-power-calendar.scss` ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## v0.22.0-beta.3 (2024-01-04)

#### :bug: Bug Fix
* [#347](https://github.com/ember-power-addons/ember-power-calendar/pull/347) Fix less export & update ember-power-select / ember-basic-dropdown ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* [#348](https://github.com/ember-power-addons/ember-power-calendar/pull/348) Update power select ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## v0.22.0-beta.2 (2024-01-04)

#### :boom: Breaking Change
* [#345](https://github.com/ember-power-addons/ember-power-calendar/pull/345) Move test import `ember-power-calendar/test-support` to `ember-power-calendar/test-support/helpers` ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## v0.22.0-beta.1 (2024-01-03)

#### :bug: Bug Fix
* [#343](https://github.com/ember-power-addons/ember-power-calendar/pull/343) Fix export for scss/less files ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## v0.22.0-beta.0 (2024-01-03)

#### :boom: Breaking Change
* [#342](https://github.com/ember-power-addons/ember-power-calendar/pull/342) Addon to V2 ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## v0.21.0 (2023-11-15)

#### :boom: Breaking Change
* [#338](https://github.com/ember-power-addons/ember-power-calendar/pull/338) Update `peerDependencies` moment & luxon ([@mkszepp](https://github.com/mkszepp))
* [#335](https://github.com/ember-power-addons/ember-power-calendar/pull/335) Add `registerDateLibrary` to allow register every date library & allow `ember-truth-helpers` v4 ([@mkszepp](https://github.com/mkszepp))

#### :house: Internal
* [#339](https://github.com/ember-power-addons/ember-power-calendar/pull/339) Add release-it ([@mkszepp](https://github.com/mkszepp))

#### Committers: 1
- [@mkszepp](https://github.com/mkszepp)

## 0.20.0
- [BREAKING] Drop support for node < 16 (#328)
- [BREAKING] Drop support for Ember < 3.28 (#328)
- [BREAKING] Update components to glimmer (#328)
- [BREAKING] Update dependencies to latest version (#328)
- [BREAKING] Replace imports from `ember-power-calendar-utils` to `ember-power-calendar/utils` (#329)
- [BUGFIX] Add ember-auto-import as dependency (#328)
- [Internal] Update to ember 4.12 & switch to glimmer components (#328)

## 0.19.0
- Many updates and fixes (see #303)

## 0.18.0
- Replace deprecated usages of `{{#with}}` with `{{#let}}`.

## 0.17.0
- Remove deprecated Ember.assign
- [BUGFIX] Add `currentCenter` as a dependency for the `days` computed property.
- Update dependencies to make it compatible with newer ember versions.

## 0.16.5
- Fix `hasBlock` deprecation. 
- Dependencies updates.

## 0.16.4
- [BUGFIX] Update version of ember-element-helper for better embroider compatibility

## 0.16.2
- [ENHANCEMENT] Relax dependency on ember-truth-helpers.

## 0.16.1
- [ENHANCEMENT] Bump version of `element-closest-polyfill` to 0.0.2

## 0.16.0
- [ENHANCEMENT] Bump version of `ember-assign-helper` to 0.3.0

## 0.14.5
- [BUGFIX] Don't set `center` to undefined in days component. Users may subclass it and define center
  as readonly.

## 0.14.4
- [ENHANCEMENT] Added support for optional `@tag` argument to `<PowerCalendar />`

## 0.14.3
- [BUGFIX] Remove deprecation by adding a setter for the locale to power-calendar service.

## 0.14.2
- [BUGFIX] Both `minDate` and `maxDate` should form part of the range and therefore be selectables.

## 0.14.1
- [ENHANCEMENT] The `<calendar.Nav>` component will display in the `data-power-calendar-id` the value of `calendar.calendarUniqueId`
  if present (it not present, it will display `calendar.uniqueId` as before)

## 0.14.0
- [BREAKING] Update addon to angle-bracket syntax. It requires Ember 3.11 now. The yielded components are
  now capitalized (e.g. `<calendar.Nav>`).

## 0.13.3
- [CHORE] Allow ember-concurrency 1.0

## 0.13.2
- [BUGFIX] Make use of `$nav-button-color--focus`, which before wasn't really being used as intended. This makes it customizable.

## 0.13.1
- [BUGFIX] Fix bug detecting keyword in package.json

## 0.13.0
- [ENHANCEMENT] Detect EPC-adapters (like ember-power-calendar-luxon and ember-power-calendar-moment)
  not using a whitelist, but looking for the keyword `ember-power-calendar-adapter` in their package.json

## 0.12.0
- [ENHANCEMENT] Update ember-concurrency to 0.9 for better octane support

## 0.11.0
Unsure

## 0.10.3
- [ENHANCEMENT] Allow range calendar's `actions.select` to take an range. It used to only
  allow a single day from which it constructed a the range. This hasn't change, but now if it receives
  a range it it will use that range it will use as is.

## 0.10.2
- [ENHANCEMENT] Allow pass a `@unit` and `@format` to the `calendar.Nav` component, which used to be
  hardcoded values (`'month'` and `'MMMM YYYY'` respetively).

## 0.10.1
- [ENHANCEMENT] Allow multiple calendar's `actions.select` to take an array of days. It used to only
  allow a single day from which it constructed a new list. This hasn't change, but now if it receives
  a list it it will use that list as the final set of values.

## 0.10.0
- [CHORE] Minimum version of `ember-power-calendar-luxon` has to be 0.1.5 and of `ember-power-calendar-moment` 0.1.4.
  Some utility functions have been extracted there.

## 0.9.7
- [ENHANCEMENT] `{{#cal.days}}` yields the array of weeks as third argument.

## 0.9.6
- [ENHANCEMENT] Allow `{{cal.days}}` component to receive a `dayClass` property that can be either a string or a function that takes `(day, calendar, weeks)` and returns a string. That string is added as a class to days.

## 0.9.5
- [ENHANCEMENT] Add `type` to public API. Possible values: "single" | "multiple" | "range"
- [DOCS] Document public API object.
- [CHORE] Update dependencies, including babel 7

## 0.9.4
- [BUFIX] Fix 0.9.3 in versions of ember-cli >= 3.5

## 0.9.3
- [BUGFIX] Fix broken dependency check under yarn workspaces.

## 0.9.2
- [BUGFIX] Fix testing of ember-power-calendar from within a whormole to the root of the body.

## 0.9.1
- [BUGFIX] Prevent infinite loop rendering the days component

## 0.9.0
- [BREAKING] Now this addon requires the user to install either `ember-power-calendar-moment` or `ember-power-calendar-luxon`
  to work. However, once installed it should either of those, it should behave the same (obviously you won't ve able to pass
  moment object if you choose the luxon addon)

## 0.8.1
- [BUGFIX] Update minimum version of `ember-power-calendar-moment` to fix some bugs.

## 0.8.0
- [CHORE] 🎉🎉**BIG CHANGE**🎉🎉 Now the utility functions don't live on this addon but on another addon
  named `ember-power-calendar-moment`, that for the time being is a runtime dependency so it shouldn't
  be breaking. In an upcoming version it will be removed from the runtime dependencies so user will have
  to explicitly install that other addon.

## 0.8.0-beta.2
- [BREAKING] Require the new testing API based on `setupTest`/`setupRenderingTest`/`setupApplicationTest` that
  comes with `ember-qunit` 3.2+.

## 0.8.0-beta.1
- [BREAKING] This addon no longer depends on `ember-moment`, only in `ember-cli-moment-shim`, which
  means it no longer attempts to read the locale from the `service:moment`. You can now set the locale
  (if different from the global moment.js locale) in the `service:power-calendar`.

- [HUGE REFACTOR] The addon is pretty decoupled from moment.js, with the plan of allowing using it
  with luxon.js, or other libraries (maybe without any library!) in the next version.
  It should not be a breaking change, but since it was a very big refactor, update it with care.
  Due to this refactor and the drop of ember-moment, the addon is ~28kb (~4.5kb min+gzip) smaller
  than before.

## 0.7.3
- [ENHANCEMENT] Add helpful assertions when a calendar receives an invalid date as center and when the user tries to change the center of a calendar without an `onCenterChange` action.

## 0.7.2
- [FEATURE] Add `proximitySelection` to `power-calendar-range`. When true (default is false) the clicking on the calendar after a range has been selected doesn't start a new range, but moves the closest extreme of the current range, expanding or narrowing it.

## 0.7.1
- [INTERNAL] Update some testing deps

## 0.7.0
- [BREAKING] Require Ember >= 2.10

## 0.6.1
- [BUGFIX] Ensure `addon-test-support/` folder is not blacklisted in NPM

## 0.6.0
- [ENHANCEMENT] Now the `calendarCenter` and `calendarSelect` helpers are importable from `ember-power-calendar/test-support`
  and can be used in both integration and acceptance tests.
- [ENHANCEMENT] When the `moveCenter` action was called with a `null`/`undefined` value it could cause
  problems. Now doing that is perfectly legal and it will center the month in the current date.

## 0.5.0
- [ENHANCEMENT] Allow invocation without block. It renders both nav and days.
- [BUGFIX] Add `type="button"` to buttons in the nav so they are not implicitly considered
  type submit, leading to submitting the enclosing form.
- [INTERNAL] The addon is now jQuery free too.
- [BREAKING] Allow the `ember-power-calendar` SASS/LESS mixin to take a lot more variables
  to customize colors and more. Potentially breaking, but probably not for the big majority.

## 0.4.0
- [INTERNAL] Update to Babel 6

## 0.3.2
- [BUGFIX] Broken safari styles due to unnecesary flex position on days.

## 0.3.1
- [ENHANCEMENT] Added less support.

## 0.3.0
- [BREAKING] `onSelect` and `onCenterAction` now receive the publicAPI of the component
  as second argument and the event as third.

## 0.2.7
- [ENHANCEMENT] `data-ember-power-calendar-id` can be bound from the outside

## 0.2.6
- [ENHANCEMENT] Added an  `onInit` action that can be passed from the outside, and it called with the public API
  once.

## 0.2.5
- [BREAKING] Renamed `service:power-calendar-clock` to just `service:power-calendar`. This service
  wasn't public, so it's unlikely anyone will be affected.
- [ENHANCEMENT] Added `calendar.uniqueId` to the public API. The `{{cal.days}}` use it to display a `data-power-calendar-id`
  attribute that reference the original calendar.
- [ENHANCEMENT] The `calendarCenter` and `calendarSelect` test helpers now also work with tagless calendars,
  thanks to the enhancement above.

## 0.2.4
- [ENHANCEMENT] Add `maxLength` to the `{{cal.days}}` component of multiple selects. It determines the
  max number of day selections the user can make. Once that number is reached no more days can be selected,
  but those selected can be unselected.  Defaults to `Infinity` so there is no limit by default.

## 0.2.3
- [ENHANCEMENT] Allow to disable specific days passing `{{cal.days disabledDates=collection}}`.
  As usual the property can be a collection of Dates or Moments.

## 0.2.2
- [ENHANCEMENT] Improve default styles of calendar days.

## 0.2.1
- [ENHANCEMENT] Make Sass mixin more configurable, by accepting more variables. The basic usage remains
  the same, this is not breaking.
## 0.2.1
- [BREAKING] The component no longer automatically gets a `ember-power-calendar--loading` when
  the `onCenterChange` returns a promise/task. Instead, the publicAPI of the component will have
  the `loading` flag set to true, and you can use that to any purpose. This flag might change
  in future.

## 0.1.8
- [BUGFIX] Fix styles in IE11 - @nwhittaker

## 0.1.7
- [BUGFIX] Fix calculation of days when the `moment` global had a different locale than the `service:moment`.

## 0.1.6
- [BUGFIX] Make `ember-assign-helper` a runtime dependency.

## 0.1.5
- [FEATURE] Add `maxRange` to prevent users from selecting ranges > the given duration.
- [FEATURE] Add `minRange` to prevent users from selecting ranges < the given duration.
- [BUGFIX] If a range has `start` and `end` in the same day, that day has both `*--range-start` and `*--range-end` classes.
- [BREAKING] Rename `calendar.actions.changeCenter` to `calendar.actions.moveCenter`.
- [BUGFIX] Clicking on the last selected day selected it twice instead of removing it.

## 0.1.4
- [FEATURE] Add `weekdayFormat` to customize the format of the weekdays. Values: "short" (default), "long" and "min".

## 0.1.3
- [FEATURE] Add `calendarCenter` and `calendarSelect` test-helpers for acceptnace testing.

## 0.1.2
- [FEATURE] Add `i18n` based in ember-moment.

## 0.1.1
- [FEATURE] Add `minDate` and `maxDate` to default `<calendar.Days/>` component to disabled days before/after
  some specific date.
