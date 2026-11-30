import { TEST_SELECTORS } from "../../src/enums";

const { layoutElement } = TEST_SELECTORS;

/**
 * Verifies container-query breakpoints, custom --eox-layout-columns, and h="auto".
 */
const containerResponsiveTest = () => {
  cy.mount(
    `
    <div style="width: 500px; height: 400px;">
      <eox-layout
        gap="8"
        style="--eox-layout-columns: minmax(120px, 180px) repeat(10, minmax(0, 1fr)) minmax(120px, 180px);"
      >
        <eox-layout-item id="auto-item" x="0" y="0" w="12/1/1" h="auto">
          Toolbar
        </eox-layout-item>
        <eox-layout-item id="side-item" x="0" y="1" w="12/1/1" h="11">
          Sidebar
        </eox-layout-item>
      </eox-layout>
    </div>
  `,
  ).as(layoutElement);

  // At 500px container width (< 600px breakpoint), w="12/1/1" resolves to span 12
  cy.get("#side-item").should(($el) => {
    expect(getComputedStyle($el[0]).gridColumn).to.include("/ span 12");
  });

  cy.get("#auto-item").should(($el) => {
    expect(getComputedStyle($el[0]).alignSelf).to.eq("start");
  });
};

export default containerResponsiveTest;
