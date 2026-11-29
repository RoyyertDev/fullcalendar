# FullCalendar for Zard UI (Angular)

[Zard UI](https://zardui.com) is a port of shadcn/ui for Angular. This package provides ready-made FullCalendar components built with Zard and the Angular connector (`@fullcalendar/angular`), the Angular counterpart of the [Shadcn integration](https://fullcalendar.io/docs/shadcn).

Like shadcn, the components are **copied into your project**, where you can edit them. They inherit the style variables of your Zard theme (`--primary`, `--background`, `--border`, `--radius`…) while letting you choose a theme flavor.

Flavors: `monarch` · `forma` · `breezy` · `pulse` · `classic`

## Standard Plugins

### 1. Install the dependencies

```bash
npm install --save @fullcalendar/angular fullcalendar temporal-polyfill
npx zard-cli@latest add button tabs
```

### 2. Add the stylesheet

In `angular.json`, under `build.options.styles`:

```json
"styles": [
  "@fullcalendar/angular/skeleton.css",
  "src/styles.css"
]
```

### 3. Copy the files of your flavor

Copy `registry/<flavor>/event-calendar/` into your components alias, next to `button` and `tabs`:

```
src/app/shared/components/event-calendar/
├── event-calendar.component.ts           <z-event-calendar>: toolbar + views
├── event-calendar.variants.ts            container classes (borders, rounding, height)
├── event-calendar.controller.ts          CalendarController → Angular signals
├── event-calendar.icons.ts               lucide icons and their classes
├── event-calendar.imports.ts
├── index.ts
├── toolbar/
│   ├── event-calendar-toolbar.component.ts        layout of the toolbar
│   ├── event-calendar-navigation.component.ts     today, prev and next
│   ├── event-calendar-view-switcher.component.ts  tabs of the views
│   └── event-calendar-toolbar.variants.ts
└── views/
    ├── event-calendar-views.component.ts  <full-calendar> with the flavor's classes
    └── event-calendar-views.classes.ts    the flavor: classes per theme hook
```

The flavors share every file except the classes: switching flavor means replacing `event-calendar-views.classes.ts` and the variants.

### 4. Use it

```ts
import { ZardEventCalendarImports } from '@/shared/components/event-calendar';

@Component({
  imports: [ZardEventCalendarImports],
  template: `
    <z-event-calendar
      [zAvailableViews]="['dayGridMonth', 'timeGridWeek', 'timeGridDay', 'listWeek']"
      zAddText="Add event"
      (zAdd)="openForm()"
      [zOptions]="{ editable: true, selectable: true, nowIndicator: true, events: '/api/events' }"
    />
  `,
})
export class AgendaPage {}
```

| Input / output | Description |
| --- | --- |
| `zOptions` | Any FullCalendar option except `headerToolbar` and `footerToolbar`, which the Zard toolbar replaces. |
| `zAvailableViews` | The tabs of the view switcher. The first one is the initial view. |
| `zAddText`, `zAddHint` | Show an add button in the toolbar, with its accessible label. |
| `(zAdd)` | Emits when the add button is clicked. |
| `class` | Extra classes for the container. |

## Zard CLI

The Zard CLI reads a single `registryUrl` today, so it cannot install from a second registry next to the Zard one. Until it supports namespaced registries like shadcn does, install the components manually as described above.

## Status

Work in progress. The `breezy` flavor comes first; the other flavors follow the same files with their own classes.
