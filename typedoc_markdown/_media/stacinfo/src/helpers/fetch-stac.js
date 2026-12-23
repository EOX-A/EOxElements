import { loadSTAC } from "./index.js";

/**
 * Fetches a STAC file, parses its contents, and updates the component's state.
 *
 * @async
 * @param {import("../main.js").EOxStacInfo} that - The component instance.
 * @returns {Promise<void>} A promise that resolves when the STAC data is fetched and processed.
 */
async function fetchSTAC(that) {
  if (typeof that.for !== "string" || !that.for) {
    return;
  }

  /** @type {Response} */
  let response;

  if (that.for.startsWith("http")) {
    // Fetch the STAC file, appending a timestamp to the URL to prevent caching.
    response = await fetch(`${that.for}?ts=${Date.now()}`);
  } else {
    // Removed the cache buster to prevent breaking blob and data urls
    response = await fetch(that.for);
  }
  // Parse the fetched JSON response.
  const stac = await response.json();
  loadSTAC(that, stac);
}

export default fetchSTAC;
