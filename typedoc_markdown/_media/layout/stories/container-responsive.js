import { html } from "lit";
import { STORIES_LAYOUT_STYLE, STORIES_LAYOUT_ITEM_STYLE } from "../src/enums";

/**
 * Demonstrates container-aware breakpoints (`@container`) and custom
 * `--eox-layout-columns` / `h="auto"` track sizing for clamped sidebars.
 * Resize the wrapper container to see breakpoints adapt independently of window width.
 */
export const ContainerResponsive = {
  args: {
    gap: "12",
    style: `${STORIES_LAYOUT_STYLE}; --eox-layout-columns: minmax(260px, 320px) repeat(10, minmax(0, 1fr)) minmax(260px, 320px);`,
  },
  render: (args) => html`
    <div
      style="width: 720px; max-width: 100%; border: 1px dashed #888; padding: 8px;"
    >
      <eox-layout gap=${args.gap} style=${args.style}>
        <eox-layout-item x="0" y="0" w="1" h="auto">
          Left toolbar (h="auto")
        </eox-layout-item>
        <eox-layout-item x="0" y="1" w="1" h="11">
          Left sidebar (clamped)
        </eox-layout-item>
        <eox-layout-item x="11" y="0" w="1" h="12">
          Right sidebar (clamped)
        </eox-layout-item>
      </eox-layout>
    </div>
    <style>
      eox-layout-item {
        ${STORIES_LAYOUT_ITEM_STYLE}
      }
    </style>
  `,
};

export default ContainerResponsive;
