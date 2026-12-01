export const startsWithoutStorage = () => {
  cy.mount(`
    <div id="storage-target">Target</div>
    <eox-tour id="storage-tour" prevent-auto-start></eox-tour>
  `);
  cy.window().then((win) => {
    const getItem = cy
      .stub(win.Storage.prototype, "getItem")
      .callThrough()
      .as("getTourStorage");
    getItem
      .withArgs("eox-tour-shown")
      .throws(new DOMException("Storage access denied", "SecurityError"));
  });
  cy.get("eox-tour").then(async ([tour]) => {
    tour.preventAutoStart = false;
    tour.config = {
      animate: false,
      steps: [
        {
          element: "#storage-target",
          popover: { title: "Tour without storage" },
        },
      ],
    };
    await tour.updateComplete;
  });
  cy.get("@getTourStorage").should("have.been.calledWith", "eox-tour-shown");
  cy.document()
    .find(".driver-popover h6")
    .should("have.text", "Tour without storage");
};
