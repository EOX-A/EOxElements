import { LitElement, html, nothing } from "lit";
import { MessageProcessor } from "@a2ui/web_core/v0_9";
import { combinedCatalog } from "./eox-catalog-helper.js";
// Import A2uiSurface to ensure the custom element is registered
import { A2uiSurface, Context } from "@a2ui/lit/v0_9";
import { ContextProvider } from "@lit/context";
import { renderMarkdown } from "@a2ui/markdown-it";

/**
 * A wrapper custom element that accepts a2ui stream/messages data and renders the elements inside.
 *
 * @element eox-a2ui-wrapper
 * @fires {CustomEvent} a2ui-action - Fired when an action is triggered by any component inside the rendered surface.
 */
export class EOxA2uiWrapper extends LitElement {
  static get properties() {
    return {
      stream: { type: Array },
      messages: { type: Array },
      catalog: { type: Object },
    };
  }

  constructor() {
    super();
    this.catalog = combinedCatalog;
    this._stream = [];
    this._messages = [];

    // Provide the markdown renderer context to child components like Text
    new ContextProvider(this, {
      context: Context.markdown,
      initialValue: renderMarkdown,
    });
  }

  createRenderRoot() {
    return this;
  }

  get stream() {
    return this._stream;
  }

  set stream(val) {
    const oldVal = this._stream;
    let parsed = val;
    if (typeof val === "string") {
      try {
        parsed = JSON.parse(val);
      } catch (e) {
        console.error("Failed to parse stream string as JSON:", e);
      }
    }
    this._stream = parsed;
    this.requestUpdate("stream", oldVal);
    this._processNewMessages(parsed);
  }

  get messages() {
    return this._messages;
  }

  set messages(val) {
    const oldVal = this._messages;
    let parsed = val;
    if (typeof val === "string") {
      try {
        parsed = JSON.parse(val);
      } catch (e) {
        console.error("Failed to parse messages string as JSON:", e);
      }
    }
    this._messages = parsed;
    this.requestUpdate("messages", oldVal);
    this._processNewMessages(parsed);
  }

  willUpdate(changedProperties) {
    if (changedProperties.has("catalog")) {
      this._initMessageProcessor();
    }
  }

  _initMessageProcessorOnly() {
    if (this._surfaceCreatedSub) {
      this._surfaceCreatedSub.unsubscribe();
    }
    if (this._surfaceDeletedSub) {
      this._surfaceDeletedSub.unsubscribe();
    }
    if (this._actionSub) {
      this._actionSub.unsubscribe();
    }

    this.messageProcessor = new MessageProcessor([this.catalog]);

    this._surfaceCreatedSub = this.messageProcessor.onSurfaceCreated(() =>
      this.requestUpdate(),
    );
    this._surfaceDeletedSub = this.messageProcessor.onSurfaceDeleted(() =>
      this.requestUpdate(),
    );
    this._actionSub = this.messageProcessor.model.onAction.subscribe(
      (action) => {
        /**
         * Fired when an A2UI action is triggered (e.g. button click).
         */
        this.dispatchEvent(
          new CustomEvent("a2ui-action", {
            detail: action,
            bubbles: true,
            composed: true,
          }),
        );
      },
    );

    this._processedMessages = [];
  }

  _initMessageProcessor() {
    this._initMessageProcessorOnly();

    // Re-process any existing messages
    if (this._stream && this._stream.length > 0) {
      this._processNewMessages(this._stream);
    } else if (this._messages && this._messages.length > 0) {
      this._processNewMessages(this._messages);
    }
  }

  _processNewMessages(msgs) {
    if (!this.messageProcessor || !msgs) return;
    try {
      const processedCount = this._processedMessages?.length || 0;
      let newMsgs = msgs;

      const isAppend =
        processedCount > 0 &&
        processedCount < msgs.length &&
        this._processedMessages.every(
          (msg, idx) => JSON.stringify(msg) === JSON.stringify(msgs[idx]),
        );

      if (isAppend) {
        newMsgs = msgs.slice(processedCount);
      } else {
        this._initMessageProcessorOnly();
      }

      this.messageProcessor.processMessages(newMsgs);
      this._processedMessages = [...msgs];
    } catch (e) {
      console.error("Error processing messages:", e);
    }
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this.messageProcessor) {
      this._initMessageProcessor();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._surfaceCreatedSub) {
      this._surfaceCreatedSub.unsubscribe();
    }
    if (this._surfaceDeletedSub) {
      this._surfaceDeletedSub.unsubscribe();
    }
    if (this._actionSub) {
      this._actionSub.unsubscribe();
    }
  }

  updated(changedProperties) {
    super.updated(changedProperties);

    const styleId = "custom-a2ui-style";
    const css = `
      :host(a2ui-surface), a2ui-surface {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        color: var(--on-surface, #0f172a) !important;
        --a2ui-text-color-text: var(--on-surface, #0f172a) !important;
        --a2ui-color-on-background: var(--on-surface, #0f172a) !important;
        --a2ui-color-on-surface: var(--on-surface, #0f172a) !important;
        --_a2ui-text-color: var(--on-surface, #0f172a) !important;
        --a2ui-text-caption-color: var(--on-surface-variant, #475569) !important;
      }
      a2ui-basic-column {
        position: relative !important;
        z-index: 1 !important;
        pointer-events: auto !important;
      }
      a2ui-card, a2ui-basic-card {
        pointer-events: auto !important;
        height: auto !important;
        margin: 0 !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
        overflow-wrap: break-word !important;
        word-break: break-word !important;
        background: var(--surface, #ffffffee) !important;
        color: var(--on-surface, #0f172a) !important;
      }
      eox-a2ui-element:has(eox-map-workspace), eox-map-workspace {
        width: 100% !important;
        height: 100% !important;
        flex: 1 1 100% !important;
        display: block !important;
      }
      eox-a2ui-element, eox-map {
        pointer-events: auto !important;
      }
    `;

    const visited = new Set();
    const stack = [this];

    while (stack.length > 0) {
      const root = stack.pop();
      if (!root || visited.has(root)) {
        continue;
      }
      visited.add(root);

      if (root.shadowRoot && !visited.has(root.shadowRoot)) {
        if (!root.shadowRoot.querySelector("#" + styleId)) {
          const style = document.createElement("style");
          style.id = styleId;
          style.textContent = css;
          root.shadowRoot.appendChild(style);
        }
        stack.push(root.shadowRoot);
      }

      const children = root.children;
      if (children) {
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          if (!visited.has(child)) {
            stack.push(child);
          }
        }
      }
    }
  }

  render() {
    if (!this.messageProcessor) return nothing;
    const surfaces = Array.from(
      this.messageProcessor.model.surfacesMap.values(),
    );
    return html`
      ${surfaces.map(
        (surface) => html` <a2ui-surface .surface=${surface}></a2ui-surface> `,
      )}
    `;
  }
}

customElements.define("eox-a2ui-wrapper", EOxA2uiWrapper);
