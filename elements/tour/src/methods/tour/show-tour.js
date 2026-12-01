/**
 * @param {import("../../main").EOxTour} EOxTour
 */
export function showTourOrNot(EOxTour) {
  if (!EOxTour.config || EOxTour.preventAutoStart) return;

  if (EOxTour.showEveryTime) {
    EOxTour.driver.drive();
    return;
  }

  let stored;
  try {
    stored = localStorage.getItem(EOxTour.TOUR_KEY);
  } catch {
    EOxTour.driver.drive();
    return;
  }

  let parsed = null;
  try {
    parsed = JSON.parse(stored);
  } catch (_e) {
    /* ignore */
  }

  const shouldSkip =
    (parsed === true && !EOxTour.id) ||
    (parsed && typeof parsed === "object" && parsed[EOxTour.id]);

  if (shouldSkip) return;

  EOxTour.driver.drive();
  try {
    if (EOxTour.id) {
      const updated =
        typeof parsed === "object" && parsed !== null ? parsed : {};
      updated[EOxTour.id] = true;
      localStorage.setItem(EOxTour.TOUR_KEY, JSON.stringify(updated));
    } else {
      localStorage.setItem(EOxTour.TOUR_KEY, "true");
    }
  } catch {
    // The tour can still run if its seen state cannot be saved.
  }
}
