import { ChangeDetectionStrategy, Component, computed, input, output, ViewEncapsulation } from '@angular/core';

import type { ClassValue } from 'clsx';

import { mergeClasses } from '@/shared/utils/merge-classes';

import { ZardEventCalendarNavigationComponent } from './event-calendar-navigation.component';
import {
  eventCalendarToolbarStartVariants,
  eventCalendarToolbarTitleVariants,
  eventCalendarToolbarVariants,
} from './event-calendar-toolbar.variants';
import { ZardEventCalendarViewSwitcherComponent } from './event-calendar-view-switcher.component';
import { ZardButtonComponent } from '../../button/button.component';
import { type ZardEventCalendarController } from '../event-calendar.controller';

@Component({
  selector: 'z-event-calendar-toolbar',
  imports: [ZardButtonComponent, ZardEventCalendarNavigationComponent, ZardEventCalendarViewSwitcherComponent],
  template: `
    <div [class]="startClasses">
      @if (zAddText()) {
        <button type="button" z-button [attr.aria-label]="zAddHint()" (click)="zAdd.emit($event)">
          {{ zAddText() }}
        </button>
      }

      <z-event-calendar-navigation [zController]="zController()" />

      <div [class]="titleClasses">{{ zController().title() }}</div>
    </div>

    <z-event-calendar-view-switcher [zController]="zController()" [zAvailableViews]="zAvailableViews()" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'classes()',
  },
})
export class ZardEventCalendarToolbarComponent {
  readonly zController = input.required<ZardEventCalendarController>();
  readonly zAvailableViews = input.required<string[]>();
  readonly zAddText = input<string>();
  readonly zAddHint = input<string>();
  readonly class = input<ClassValue>('');

  readonly zAdd = output<MouseEvent>();

  protected readonly classes = computed(() => mergeClasses(eventCalendarToolbarVariants(), this.class()));
  protected readonly startClasses = eventCalendarToolbarStartVariants();
  protected readonly titleClasses = eventCalendarToolbarTitleVariants();
}
