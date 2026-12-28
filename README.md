# Soft Calendar — neumorphic calendar with a sliding day puck

A soft neumorphic calendar card on a pale blue-grey page. Everything is pressed out of one surface: a pressed-in Week | Month switch with a raised thumb, a week track where a raised puck slides from day to day, tiny event lights under the dates, an inset event preview and a raised + button with an orange plus. Picking a day changes the big day number, the weekday and the preview (Christmas dinner, Flight to Tbilisi); Month deepens the track into the whole month and Week folds it back. Good for calendar, planner and booking apps.

## Run

```
npm install
npm run dev      # open the printed local address
npm run build    # production build in dist/
```

## How it works

A self-playing 10-second loop drawn on one 2D canvas (1080 × 1350). The raised and pressed shapes are soft double shadows (light top left, dark bottom right) on one pale colour; the loop plays by itself until you touch it. Click or drag across the days to move the puck, click Week | Month to fold or deepen the track, click the ‹ › arrows (or press ← →) to change month, and press Space to return to the self-playing loop. `?rec` stops the clock and `window.__render(t)` draws second `t`, the same `t` always giving the same frame.

## Make it yours

`BGC` is the surface colour; the events per day, the weekday names and the timeline moments (`T_…`) are at the top of `src/main.js`.

## Screens

The 1080 × 1350 canvas is scaled to fit the window and centred.

## Files

- `index.html`: the page.
- `src/main.js`: helpers, the soft shapes, the calendar, the timeline and the loop.
- `src/style.css`: page and fonts.
- `public/assets/`: the fonts and their licence.

## Events

Events added with the + button are saved in the browser's localStorage (key `soft-calendar-events`), so they stay on that browser and device. There is no backend; editing or deleting events is not built yet.

## Licence

The code is MIT (see `LICENSE`). The Geist fonts in `public/assets/` are under the SIL Open Font License 1.1 (see `public/assets/OFL-Geist.txt`).

## Contributing

Ideas welcome. Keep the look: one pale surface, soft double shadows, and every state driven by time or by the user's input.
