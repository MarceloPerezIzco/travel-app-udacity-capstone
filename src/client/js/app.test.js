import { getCountdownText } from "./app.js";

describe("getCountdownText", () => {
  test("returns a future-trip message when daysUntilTrip is positive", () => {
    expect(getCountdownText(5)).toBe("Your trip is in 5 days.");
  });

  test("returns a singular future-trip message when daysUntilTrip is 1", () => {
    expect(getCountdownText(1)).toBe("Your trip is in 1 day.");
  });

  test("returns a today message when daysUntilTrip is 0", () => {
    expect(getCountdownText(0)).toBe("Your trip is today!");
  });

  test("returns a past-trip message when daysUntilTrip is negative", () => {
    expect(getCountdownText(-3)).toBe("This trip date was 3 days ago.");
  });

  test("returns unavailable message when input is not a number", () => {
    expect(getCountdownText(null)).toBe("Trip date not available");
  });
});