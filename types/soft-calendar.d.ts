// Types for src/calendar.js (the Soft Calendar library).

/** One event: [time "HH:MM" or "--:--", title, place]. */
export type EventItem = [time: string, title: string, place: string];

/** Events keyed by "year-month-day", month 0 to 11 (for example "2026-11-28"). */
export type EventsByDay = Record<string, EventItem[]>;

/** A day: year, month (0 to 11) and day of month. */
export interface Day {
  y: number;
  mo: number;
  d: number;
}

/** Colours; any missing key keeps the Soft Calendar default. */
export interface Theme {
  surface?: string;
  ink?: string;
  muted?: string;
  faint?: string;
  accent?: string;
}

export interface CalendarOptions {
  /** Render mode: no listeners, no loop. */
  rec?: boolean;
  /** Events to show at start. */
  events?: EventsByDay;
  /** Called after an event is added, with all events. */
  onEventsChange?: (events: EventsByDay) => void;
  /** Called when the + button is pressed; open your own form and call addEvent. */
  onAddRequest?: (day: Day) => void;
  theme?: Theme;
}

export interface Calendar {
  /** Draw the frame at ms milliseconds on the calendar clock. */
  frame(ms: number): void;
  /** Resolves when the fonts are loaded; draws the first frame. */
  ready(): Promise<boolean>;
  /** Start the self-playing loop (not in render mode). */
  start(): void;
  /** Add an event to a day. */
  addEvent(y: number, mo: number, d: number, event: EventItem): void;
  /** The day the user has selected. */
  selected(): Day;
  /** Remove listeners and stop the loop. */
  destroy(): void;
}

export function createCalendar(canvas: HTMLCanvasElement, options?: CalendarOptions): Calendar;
