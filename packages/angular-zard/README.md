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

Copy the files of the flavor you chose into your components alias:

```
src/app/shared/components/event-calendar/
├── event-calendar.component.ts          <z-event-calendar>: toolbar + views
├── event-calendar-toolbar.component.ts  title, prev/next/today and the view switcher (z-button, z-tabs)
├── event-calendar-views.component.ts    <full-calendar> with the flavor's class hooks
├── event-calendar-icons.ts              lucide icons through @ng-icons
└── index.ts
```

### 4. Use it

```ts
import { ZardEventCalendarComponent } from '@/shared/components/event-calendar';

@Component({
  imports: [ZardEventCalendarComponent],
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

- `zOptions` takes any FullCalendar option except `headerToolbar` and `footerToolbar`, which the Zard toolbar replaces.
- `zAvailableViews` sets the tabs of the view switcher.
- `zAddText` and `(zAdd)` show an add button in the toolbar.

## Zard CLI

The Zard CLI reads a single `registryUrl` today, so it cannot install from a second registry next to the Zard one. Until it supports namespaced registries like shadcn does, install the components manually as described above.

## Status

Work in progress. The `breezy` flavor comes first; the other flavors follow the same files with their own class hooks.
