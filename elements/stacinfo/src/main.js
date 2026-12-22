import { LitElement, html, nothing } from "lit";
import { when } from "lit/directives/when.js";
import {
  fetchSTAC,
  handleLinkClick,
  loadSTAC,
  parseEntries,
  updateProperties,
} from "./helpers/index.js";
import { styleEOX } from "./style.eox.js";
import parseBody from "./components/body";
import parseHeader from "./components/header.js";
import parseTags from "./components/tags.js";
import parseFeatured from "./components/featured.js";
import parseFooter from "./components/footer.js";
import "./components/shadow";
/**
 * @typedef {object} Filter
 * @property {string} key
 * @property {(value: any)=>boolean} filter
 */

/**
 * ### Introduction
 * Working with STAC catalogs, collections and items often times requires
 * to fetch a JSON file, parse its contents and display some of its fields
 * in some formatted way. To make these steps reusable, the `eox-stacinfo`
 * element offers a set of functionalities:
 * - **automatically fetch a STAC file** as soon as the element loads
 * - offer a **property whitelist** functionality to choose which properties to display
 * - display the properties in **configurable sections** (header, body, featured, footer)
 * - allow to **override** any property display for application-specific custom needs
 *
 * The use case for this element is alongside a map which displays STAC files
 * or in a catalog browsing scenario where a quick look at the most important properties
 * is needed.
 *
 * #### Technology
 * Under the hood, this element uses [stac-fields](https://github.com/stac-utils/stac-fields) for parsing and pre-formatting properties.
 *
 * #### Usage
 * Place `<eox-stacinfo></eox-stacinfo>` in your application and set the `for` property to a valid STAC resource URL, or pass an already-fetched STAC JSON record directly via the `data` property (or as an object to `for`) to avoid client-side `fetch()`. The element will parse the STAC resource and display its properties in configurable sections.
 *
 * Each section (`header`, `tags`, `body`, `featured`, `footer`) accepts an array of strings (property keys) or `Filter` objects. These can be passed as properties or stringified JSON attributes.
 *
 * A `Filter` object has the following structure:
 * ```javascript
 * {
 *   key: "links",
 *   filter: (link) => {
 *     // Return true/false to include/exclude items from a list (e.g. assets, links)
 *     return link.rel === "example";
 *   }
 * }
 * ```
 *
 * Sections:
 * - `header`: Array of property keys or Filters to display at the top
 * - `tags`: Array of property keys or Filters to display as tags
 * - `body`: Array of property keys or Filters for the main content
 * - `featured`: Array of property keys or Filters for prominent display
 * - `footer`: Array of property keys or Filters for the bottom section
 *
 * #### Customization
 * - **Slots**: You can override the default rendering of any property by providing a slot with the property name. This enables advanced customization and integration with application-specific UI.
 * - **Unstyled mode**: By setting the `unstyled` property, only minimal styles are applied, allowing for full custom styling and integration into different design systems.
 *
 * @element eox-stacinfo
 * @fires {CustomEvent} loaded - Fired when the STAC data has been loaded
 * @fires {CustomEvent<{ href: string, text: string, section?: string }>} click:link - Fired when an anchor tag is clicked within the STAC info
 * @fires {CustomEvent<import("@eox/elements-utils").EOxActivityDetail>} eox:activity - Fires on genuine user interactions, wrapping the original event for analytics tracking.
 */
export class EOxStacInfo extends LitElement {
  static get properties() {
    return {
      allowHtml: { attribute: "allow-html", type: Boolean },
      unstyled: { attribute: "unstyled", type: Boolean },
      for: { attribute: "for", type: String },
      data: { attribute: false, type: Object },
      header: { type: Array },
      tags: { type: Array },
      body: { type: Array },
      featured: { type: Array },
      footer: { type: Array },
      stacInfo: { attribute: false, state: true, type: Array },
      stacProperties: { attribute: false, state: true, type: Array },
    };
  }

  constructor() {
    super();

    /**
     * Whether to allow HTML in the property display
     * @type {boolean}
     */
    this.allowHtml = false;

    /**
     * Whether to use unstyled mode
     * @type {boolean}
     */
    this.unstyled = false;

    /**
     * The identifier (URL) for the STAC resource to fetch, or a STAC record object directly
     * @type {string | Record<string, any>}
     */
    this.for = "";

    /**
     * An already-fetched STAC JSON object/record to parse and display directly without fetching
     * @type {Record<string, any> | null}
     */
    this.data = null;

    /**
     * The raw STAC object currently loaded, used to re-parse if `allowHtml` changes
     * @type {Record<string, any> | null}
     * @internal
     */
    this._rawStac = null;

    /**
     * Keys of properties to display in the header
     * @type {Array<string | Filter>}
     */
    this.header = [];

    /**
     * Keys of properties to display to display as tags
     * @type {Array<string | Filter>}
     */
    this.tags = [];

    /**
     * Keys of properties to display to display in the main body
     * @type {Array<string | Filter>}
     */
    this.body = [];

    /**
     * Keys of properties to display in the featured section
     * @type {Array<string | Filter>}
     */
    this.featured = [];

    /**
     * Keys of properties to display in the footer
     * @type {Array<string | Filter>}
     */
    this.footer = [];

    /**
     * The state object containing the fetched STAC information
     * @type {Array<any>}
     */
    this.stacInfo = [];

    /**
     * The state object containing the parsed STAC properties
     * @type {Array<any>}
     */
    this.stacProperties = [];
  }

  /**
   * @param {import("lit").PropertyValues} _changedProperties
   */
  firstUpdated(_changedProperties) {
    super.firstUpdated(_changedProperties);
    this.renderRoot.addEventListener("click", (e) =>
      handleLinkClick(/** @type {MouseEvent} */ (e), this),
    );
  }

  /**
   * Lifecycle method called when the element's properties change.
   * Fetches STAC data and updates properties accordingly.
   * @param {Map} _changedProperties
   */
  updated(_changedProperties) {
    if (
      _changedProperties.has("data") &&
      this.data &&
      typeof this.data === "object"
    ) {
      loadSTAC(
        this,
        /** @type {Record<string, any> & {type: string}} */ (this.data),
      );
    } else if (_changedProperties.has("for") && this.for) {
      if (typeof this.for === "object") {
        loadSTAC(
          this,
          /** @type {Record<string, any> & {type: string}} */ (this.for),
        );
      } else {
        fetchSTAC(this);
      }
    } else if (_changedProperties.has("allowHtml") && this._rawStac) {
      loadSTAC(
        this,
        /** @type {Record<string, any> & {type: string}} */ (this._rawStac),
        { dispatchLoaded: false },
      );
    }

    if (_changedProperties.has("stacInfo")) {
      updateProperties(this);
    }
  }

  /**
   * Renders the HTML template for the component.
   */
  render() {
    return html`
      <style>
        :host {
          display: block;
        }
        ${!this.unstyled && styleEOX}
      </style>
      <slot></slot>
      ${when(
        this.stacInfo.length,
        () => html`
          <!-- Header Component-->
          ${parseHeader(parseEntries(this.header, this))}
          <main>
            ${parseEntries(this.tags, this).length +
              parseEntries(this.body, this).length >
            0
              ? html`
                  <!-- Tags Component-->
                  ${parseTags(parseEntries(this.tags, this))}

                  <!-- Body Component-->
                  ${parseBody(parseEntries(this.body, this))}
                `
              : nothing}

            <!-- Featured Component-->
            ${parseFeatured(parseEntries(this.featured, this, "featured"))}
          </main>

          <!-- Footer Component-->
          ${parseFooter(parseEntries(this.footer, this))}
        `,
        () => html`${nothing}`,
      )}
    `;
  }
}

customElements.define("eox-stacinfo", EOxStacInfo);
