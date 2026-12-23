// What is liquid glass here: the header and its search results, the sidebar,
// the dialog and the toasts. The calculators and cards are plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [
    { select: ".header", under: true }, // the search results hang inside it
    ".search-dropdown",
    ".sidebar",
    ".modal",
    ".toast",
  ],
});
