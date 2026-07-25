# Shift Earnings Explorer

> _One-line description — fill in once it's built._

A debounced search-and-summary tool over a list of shift/tip records. Type a place or note to filter the shifts; the app recomputes a live summary — total tips, hourly rates, and a breakdown by hours worked — once you stop typing.

Built with vanilla JavaScript, no libraries. The `debounce` and the result cache are hand-written.

## Run it

Open `index.html` in a browser. No build step, no dependencies.

## What it does

- **Debounced search** — filter shifts by place or note; the recompute waits until you pause typing.
- **Live summary** — totals and averages recomputed from the currently visible shifts.
- **Grouping** — visible shifts grouped by hours worked.

## Concepts demonstrated

_This section is the point of the repo — write each in your own words._

### Closures
- Where in the code: `debounce` (protects the timer id) and `makeResultCache` (private `Map`).
- Explanation: …

### The event loop
- Where: why the filter runs only after you stop typing.
- Explanation (microtask vs macrotask, `setTimeout`): …
- Understanding check (`A / B / C / D` — the order and why): …

### map / filter / reduce
- **filter** — …
- **map** — …
- **reduce** (used twice — a sum and a group-by): …

## What I learned

- …
