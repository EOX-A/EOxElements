import testItems from "../../testItems.json";

/**
 * Tests the card display without `aggregateResults` to ensure every result
 * is rendered as a direct child `eox-layout-item` of `eox-layout`.
 * Items must not nest inside each other, otherwise the grid lays out
 * only the first item and the others get no height.
 */
const cardDisplayLayoutTest = () => {
  cy.get("eox-itemfilter").then(($el) => {
    $el[0].aggregateResults = undefined;
    $el[0].resultType = "cards";
    $el[0].requestUpdate();
  });

  cy.get("eox-itemfilter")
    .shadow()
    .find("eox-itemfilter-results eox-layout > eox-layout-item")
    .should(($items) => {
      expect($items.length, "direct eox-layout-item children").to.equal(
        testItems.length,
      );
    });
};

export default cardDisplayLayoutTest;
