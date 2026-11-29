import { ChangeDetectionStrategy, Component, computed, input, ViewEncapsulation } from '@angular/core';

import { tabButtonVariants, tabNavVariants } from '../../tabs/tabs.variants';
import { type ZardEventCalendarController } from '../event-calendar.controller';

/**
 * The tab list of the views, driven by the calendar.
 *
 * Built on the Zard tab styles instead of `z-tab-group` because the active view has to follow the
 * calendar (a nav link can switch to the day view), and `z-tab-group` only changes on its own clicks.
 */
@Component({
  selector: 'z-event-calendar-view-switcher',
  template: `
    <nav role="tablist" [class]="navClasses" data-variant="default">
      @for (view of zAvailableViews(); track view) {
        <button
          type="button"
          role="tab"
          [class]="buttonClasses"
          [attr.aria-selected]="activeView() === view"
          [attr.data-active]="activeView() === view ? '' : null"
          [attr.aria-label]="zController().buttons()[view]?.hint"
          (click)="zController().changeView(view)"
        >
          {{ zController().buttons()[view]?.text }}
        </button>
      }
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'group/tabs',
    'data-orientation': 'horizontal',
  },
})
export class ZardEventCalendarViewSwitcherComponent {
  readonly zController = input.required<ZardEventCalendarController>();
  readonly zAvailableViews = input.required<string[]>();

  protected readonly activeView = computed(() => this.zController().viewType() ?? this.zAvailableViews()[0]);
  protected readonly navClasses = tabNavVariants({ zVariant: 'default' });
  protected readonly buttonClasses = tabButtonVariants();
}
