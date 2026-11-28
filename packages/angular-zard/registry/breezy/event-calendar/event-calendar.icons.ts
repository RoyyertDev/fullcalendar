import { lucideChevronDown, lucideChevronLeft, lucideChevronRight, lucideX } from '@ng-icons/lucide';

import { cva } from 'class-variance-authority';

export const eventCalendarIcons = { lucideChevronDown, lucideChevronLeft, lucideChevronRight, lucideX };

export const eventCalendarNavIconVariants = cva('rtl:rotate-180');

const hoverIconClasses = 'text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground';

export const eventCalendarCloseIconVariants = cva(['size-5', hoverIconClasses]);

export const eventCalendarExpanderIconVariants = cva(['size-4 m-px', hoverIconClasses], {
  variants: {
    zExpanded: {
      true: '',
      false: '-rotate-90 rtl:rotate-90',
    },
  },
  defaultVariants: {
    zExpanded: false,
  },
});
