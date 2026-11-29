import { ChangeDetectionStrategy, Component, computed, input, output, ViewEncapsulation } from '@angular/core';

import type { CalendarOptions } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/angular/daygrid';
import interactionPlugin from '@fullcalendar/angular/interaction';
import listPlugin from '@fullcalendar/angular/list';
import multiMonthPlugin from '@fullcalendar/angular/multimonth';
import timeGridPlugin from '@fullcalendar/angular/timegrid';
import type { ClassValue } from 'clsx';

import { mergeClasses } from '@/shared/utils/merge-classes';

import { ZardEventCalendarController } from './event-calendar.controller';
import {
  eventCalendarBodyVariants,
  eventCalendarToolbarSlotVariants,
  eventCalendarVariants,
} from './event-calendar.variants';
import { ZardEventCalendarToolbarComponent } from './toolbar/event-calendar-toolbar.component';
import { ZardEventCalendarViewsComponent } from './views/event-calendar-views.component';

export type ZardEventCalendarOptions = Omit<CalendarOptions, 'headerToolbar' | 'footerToolbar'>;

const plugins = [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin, multiMonthPlugin];
const defaultAvailableViews = ['dayGridMonth', 'timeGridWeek', 'timeGridDay', 'listWeek', 'multiMonthYear'];

@Component({
  selector: 'z-event-calendar',
  imports: [ZardEventCalendarToolbarComponent, ZardEventCalendarViewsComponent],
  template: `
    <z-event-calendar-toolbar
      [class]="toolbarClasses"
      [zController]="controller"
      [zAvailableViews]="zAvailableViews()"
      [zAddText]="zAddText()"
      [zAddHint]="zAddHint()"
      (zAdd)="zAdd.emit($event)"
    />

    <div [class]="bodyClasses">
      <z-event-calendar-views [zOptions]="viewOptions()" />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'classes()',
    '[style.height]': 'height()',
    '[attr.dir]': "zOptions().direction === 'rtl' ? 'rtl' : null",
  },
})
export class ZardEventCalendarComponent {
  readonly zOptions = input<ZardEventCalendarOptions>({});
  readonly zAvailableViews = input<string[]>(defaultAvailableViews);
  readonly zAddText = input<string>();
  readonly zAddHint = input<string>();
  readonly class = input<ClassValue>('');

  readonly zAdd = output<MouseEvent>();

  protected readonly controller = new ZardEventCalendarController();
  protected readonly toolbarClasses = eventCalendarToolbarSlotVariants();
  protected readonly bodyClasses = eventCalendarBodyVariants();

  private readonly isHeightAuto = computed(
    () => this.zOptions().height === 'auto' || this.zOptions().contentHeight === 'auto',
  );

  protected readonly classes = computed(() => {
    const options = this.zOptions();
    const borderX = !(options.borderlessX ?? options.borderless);
    const borderTop = !(options.borderlessTop ?? options.borderless);
    const borderBottom = !(options.borderlessBottom ?? options.borderless);

    return mergeClasses(
      eventCalendarVariants({
        zBorderX: borderX,
        zBorderTop: borderTop,
        zBorderBottom: borderBottom,
        zRoundedTop: borderTop && borderX && !this.isHeightAuto(),
        zRoundedBottom: borderBottom && borderX && !this.isHeightAuto(),
        zClipped: !this.isHeightAuto(),
      }),
      this.class(),
    );
  });

  protected readonly height = computed(() => {
    const { height } = this.zOptions();

    return typeof height === 'number' ? `${height}px` : height;
  });

  protected readonly viewOptions = computed<CalendarOptions>(() => {
    const { height, contentHeight, plugins: userPlugins = [], ...options } = this.zOptions();

    return {
      initialView: this.zAvailableViews()[0],
      navLinkDayClick: 'timeGridDay',
      navLinkWeekClick: 'timeGridWeek',
      ...options,
      plugins: [...plugins, ...userPlugins],
      controller: this.controller.calendar,
      height: this.isHeightAuto() ? 'auto' : height !== undefined ? '100%' : contentHeight,
    };
  });
}
