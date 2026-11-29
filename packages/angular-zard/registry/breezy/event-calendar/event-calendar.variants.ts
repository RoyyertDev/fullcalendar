import { cva, type VariantProps } from 'class-variance-authority';

export const eventCalendarVariants = cva('flex flex-col bg-background', {
  variants: {
    zBorderX: { true: 'border-x', false: '' },
    zBorderTop: { true: 'border-t', false: '' },
    zBorderBottom: { true: 'border-b', false: '' },
    zRoundedTop: { true: 'rounded-t-md', false: '' },
    zRoundedBottom: { true: 'rounded-b-md', false: '' },
    zClipped: { true: 'overflow-hidden', false: '' },
  },
  defaultVariants: {
    zBorderX: true,
    zBorderTop: true,
    zBorderBottom: true,
    zRoundedTop: true,
    zRoundedBottom: true,
    zClipped: true,
  },
});

export const eventCalendarToolbarSlotVariants = cva('border-b p-4 bg-sidebar text-sidebar-foreground');

export const eventCalendarBodyVariants = cva('grow min-h-0');

export type ZardEventCalendarVariants = VariantProps<typeof eventCalendarVariants>;
