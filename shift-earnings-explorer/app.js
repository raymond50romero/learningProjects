// Shift Earnings Explorer — you build this file.
//
// Everything below is a checklist, not starter code. Write each piece yourself;
// the point is to be able to explain every line cold. `SHIFTS` comes from data.js.
//
// The DOM you have to work with (see index.html):
//   #search   — the text input
//   #summary  — a <div> for the summary line
//   #results  — a <ul> for one <li> per matching shift
//
// ── What to build ────────────────────────────────────────────────────────────
//
// 1. debounce(fn, ms)            ← closure + event loop
//    Hand-write it. Wire #search through it so the list only recomputes ~300ms
//    after the last keystroke, not on every key.
import SHIFTS from "./data.js";
function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

function fetchResults(query) {}

const userInput = document.getElementById("search");
const debounced = debounce(fetchResults, 300);
userInput.addEventListener("input", (e) => {
  debounced(e.target.value);
});

//
// 2. filter                      ← keep matching shifts
//    Query matches place OR note (case-insensitive), AND drop shifts under
//    $12/hr. Empty query = show all (still respecting the $12/hr rule, or not —
//    your call, just document which).
//
// 3. map                         ← shape each shift for display
//    Turn each surviving shift into what a row needs, including hourly rate
//    (tips / hours).
//
// 4. reduce ×2                   ← two accumulator types
//    a) total tips across the visible shifts   (number accumulator)
//    b) group visible shifts by `hours` → { 5: [...], 4: [...] }  (object accumulator)
//       Remember the {} seed and guard the bucket before pushing.
//
// 5. makeResultCache()           ← a closure that is NOT debounce
//    Returns { get(query), set(query, results) } backed by a private Map, so
//    re-typing a previous query returns instantly without re-filtering.
//
// 6. render(shifts, summary)     ← paint #results and #summary from the data above
//
// ── Understanding check (put the answer in the README) ───────────────────────
//    console.log("A");
//    setTimeout(() => console.log("B"), 0);
//    Promise.resolve().then(() => console.log("C"));
//    console.log("D");
//    Predict the order, run it, and explain WHY in terms of micro/macrotasks.
//    This is the same idea that makes your debounce defer — say so in the writeup.
