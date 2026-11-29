import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';

import { NgIcon, provideIcons } from '@ng-icons/core';

import { eventCalendarNavigationVariants } from './event-calendar-toolbar.variants';
import { ZardButtonComponent } from '../../button/button.component';
import { type ZardEventCalendarController } from '../event-calendar.controller';
import { eventCalendarIcons, eventCalendarNavIconVariants } from '../event-calendar.icons';

@Component({
  selector: 'z-event-calendar-navigation',
  imports: [NgIcon, ZardButtonComponent],
  template: `
    <button
      type="button"
      z-button
      zType="outline"
      [attr.aria-label]="zController().buttons().today.hint"
      (click)="zController().today()"
    >
      {{ zController().buttons().today.text }}
    </button>

    <div [class]="navigationClasses">
      <button
        type="button"
        z-button
        zType="ghost"
        zSize="icon"
        [zDisabled]="zController().buttons().prev.isDisabled"
        [attr.aria-label]="zController().buttons().prev.hint"
        (click)="zController().prev()"
      >
        <ng-icon name="lucideChevronLeft" [class]="navIconClasses" />
      </button>

      <button
        type="button"
        z-button
        zType="ghost"
        zSize="icon"
        [zDisabled]="zController().buttons().next.isDisabled"
        [attr.aria-label]="zController().buttons().next.hint"
        (click)="zController().next()"
      >
        <ng-icon name="lucideChevronRight" [class]="navIconClasses" />
      </button>
    </div>
  `,
  providers: [provideIcons(eventCalendarIcons)],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'contents',
  },
})
export class ZardEventCalendarNavigationComponent {
  readonly zController = input.required<ZardEventCalendarController>();

  protected readonly navigationClasses = eventCalendarNavigationVariants();
  protected readonly navIconClasses = eventCalendarNavIconVariants();
}
