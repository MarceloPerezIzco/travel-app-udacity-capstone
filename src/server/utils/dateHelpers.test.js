// src/server/utils/dateHelpers.test.js
import { calculateDaysUntilTrip } from "./dateHelpers.js";

function toISODateString(date) {
  // "2026-02-21T12:34:56.000Z" → "2026-02-21"
  return date.toISOString().split("T")[0];
}

describe("calculateDaysUntilTrip", () => {
  test("returns 0 when departure date is today", () => {
    const today = new Date();
    const dateStr = toISODateString(today);

    const result = calculateDaysUntilTrip(dateStr);

    expect(typeof result).toBe("number");
    expect(result).toBe(0);
  });

  test("returns a positive number when the date is in the future", () => {
    const today = new Date();
    const future = new Date(today);
    future.setDate(today.getDate() + 5);

    const futureStr = toISODateString(future);
    const result = calculateDaysUntilTrip(futureStr);

    expect(result).toBe(5);
  });

  test("returns a negative number when the date is in the past", () => {
    const today = new Date();
    const past = new Date(today);
    past.setDate(today.getDate() - 3);

    const pastStr = toISODateString(past);
    const result = calculateDaysUntilTrip(pastStr);

    expect(result).toBe(-3);
  });
});
