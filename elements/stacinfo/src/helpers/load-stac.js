import StacFields from "@radiantearth/stac-fields";
import { dispatchElementEvent } from "@eox/elements-utils";
import { parseSTAC } from "./index.js";

/**
 * Parses a STAC record object, updates the component's state, and optionally
 * dispatches a "loaded" event.
 *
 * @param {import("../main.js").EOxStacInfo} that - The component instance.
 * @param {Record<string, any> & {type: string}} stac - The STAC object to parse.
 * @param {object} [options] - Additional options.
 * @param {boolean} [options.dispatchLoaded=true] - Whether to dispatch the "loaded" event.
 * @returns {void}
 */
function loadSTAC(that, stac, { dispatchLoaded = true } = {}) {
  StacFields.Formatters.allowHtmlInCommonMark = Boolean(that.allowHtml);
  that._rawStac = stac;
  that.stacInfo = parseSTAC(stac) ?? [];

  if (dispatchLoaded) {
    // Dispatch a custom "loaded" event to signal that the STAC data has been loaded.
    dispatchElementEvent(that, "loaded", { activity: false });
  }
}

export default loadSTAC;
