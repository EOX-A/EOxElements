import { cancelAnimation, getCenterFromProperty } from "../../helpers";

/**
 * Normalizes a JS-style object literal string (unquoted keys, single-quoted
 * strings, trailing commas) into valid JSON without using `eval` or `Function`.
 *
 * @param {string} input
 * @returns {string}
 */
const normalizeObjectLiteralToJson = (input) => {
  let result = "";
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    if (ch === '"' || ch === "'") {
      const quote = ch;
      let str = '"';
      i++;
      while (i < input.length) {
        const c = input[i];
        if (c === "\\") {
          const next = input[i + 1];
          if (next !== undefined) {
            if (quote === "'" && next === "'") {
              str += "'";
            } else if (quote === "'" && next === '"') {
              str += '\\"';
            } else {
              str += c + next;
            }
            i += 2;
            continue;
          }
        }
        if (c === quote) {
          i++;
          break;
        }
        if (quote === "'" && c === '"') {
          str += '\\"';
        } else {
          str += c;
        }
        i++;
      }
      str += '"';
      result += str;
    } else {
      let segmentStart = i;
      while (i < input.length && input[i] !== '"' && input[i] !== "'") {
        i++;
      }
      let segment = input.slice(segmentStart, i);
      // Remove trailing commas before closing braces/brackets
      segment = segment.replace(/,\s*([}\]])/g, "$1");
      // Quote unquoted object keys after '{' or ','
      segment = segment.replace(
        /([{,]\s*)([a-zA-Z_$][\w$-]*)(\s*:)/g,
        '$1"$2"$3',
      );
      result += segment;
    }
  }

  // Handle trailing commas that spanned across a string literal before '}' or ']'
  result = result.replace(/,\s*([}\]])/g, "$1");

  return result;
};

const parseNestedString = (input) => {
  if (typeof input !== "string") {
    return null;
  }
  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }

  try {
    return JSON.parse(trimmed);
  } catch {
    try {
      return JSON.parse(normalizeObjectLiteralToJson(trimmed));
    } catch (error) {
      console.error("Invalid object syntax string provided", error);
      return null;
    }
  }
};

/**
 * Animates the map view to a specified state using the provided animation options.
 *
 * @param {import("../../main").EOxMap} EOxMap - The map object containing the current map view, center, zoom, and animation options.
 */
export default function animateToStateMethod(EOxMap) {
  let options;
  if (typeof EOxMap.animationOptions === "string") {
    options = parseNestedString(EOxMap.animationOptions);
  } else {
    options = EOxMap.animationOptions;
  }
  // Copy the animation options from the map object
  const animateToOptions = Object.assign({}, options);
  const view = EOxMap.map.getView();

  // Cancel any ongoing animations on the view
  cancelAnimation(view);

  if (EOxMap.globeEnabled) {
    window.eoxMapGlobe?.flyToState(EOxMap, animateToOptions);
  }

  // If no animation options are provided, reset the view to the default center and zoom
  if (!animateToOptions || !Object.keys(animateToOptions).length) {
    view.setCenter(EOxMap.center);
    view.setZoom(EOxMap.zoom);
    return;
  }

  // Set the animation options for the center and zoom of the map
  animateToOptions.center = getCenterFromProperty(EOxMap.center);
  animateToOptions.zoom = EOxMap.zoom;

  // Animate the map view using the specified options
  view.animate(animateToOptions);
}
