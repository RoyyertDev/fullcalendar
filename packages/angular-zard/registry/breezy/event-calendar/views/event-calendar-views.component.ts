import { ChangeDetectionStrategy, Component, computed, input, ViewEncapsulation } from '@angular/core';

import { type CalendarOptions, FullCalendarModule } from '@fullcalendar/angular';
import { NgIcon, provideIcons } from '@ng-icons/core';

import { dayHeaderTextPartClass, eventCalendarViewsClasses, withViewClasses } from './event-calendar-views.classes';
import { eventCalendarCloseIconVariants, eventCalendarIcons } from '../event-calendar.icons';

@Component({
  selector: 'z-event-calendar-views',
  imports: [FullCalendarModule, NgIcon],
  template: `
    <full-calendar [options]="options()">
      <ng-template #dayHeaderContent let-info>
        @if (!info.dayNumberText && !info.inPopover) {
          {{ info.text }}
        } @else {
          @for (textPart of info.textParts; track $index) {
            <span [class]="dayHeaderTextPartClass(info, textPart)">{{ textPart.value }}</span>
          }
        }
      </ng-template>

      <ng-template #popoverCloseContent>
        <ng-icon name="lucideX" [class]="closeIconClasses" />
      </ng-template>
    </full-calendar>
  `,
  providers: [provideIcons(eventCalendarIcons)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class ZardEventCalendarViewsComponent {
  readonly zOptions = input<CalendarOptions>({});

  protected readonly options = computed<CalendarOptions>(() => ({
    ...eventCalendarViewsClasses,
    ...this.zOptions(),
    views: withViewClasses(this.zOptions().views),
  }));

  protected readonly dayHeaderTextPartClass = dayHeaderTextPartClass;
  protected readonly closeIconClasses = eventCalendarCloseIconVariants();
}
