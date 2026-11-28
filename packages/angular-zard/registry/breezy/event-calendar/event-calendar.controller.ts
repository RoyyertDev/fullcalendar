import { computed, signal } from '@angular/core';

import { CalendarController } from '@fullcalendar/angular';

export type ZardEventCalendarButtons = ReturnType<CalendarController['getButtonState']>;

/**
 * Bridges FullCalendar's `CalendarController` to Angular signals.
 *
 * The calendar notifies every date or view change; each one bumps a revision that the
 * computed signals read, so the toolbar re-renders without knowing about FullCalendar events.
 */
export class ZardEventCalendarController {
  private readonly revision = signal(0);

  readonly calendar = new CalendarController(() => this.revision.update(value => value + 1));

  readonly title = computed(() => this.track(() => this.calendar.view?.title ?? ''));
  readonly viewType = computed(() => this.track(() => this.calendar.view?.type));
  readonly buttons = computed(() => this.track(() => this.calendar.getButtonState()));

  today(): void {
    this.calendar.today();
  }

  prev(): void {
    this.calendar.prev();
  }

  next(): void {
    this.calendar.next();
  }

  changeView(viewType: string): void {
    this.calendar.changeView(viewType);
  }

  private track<T>(read: () => T): T {
    this.revision();

    return read();
  }
}
