import { describe, it, expect } from "vitest";
import { OCCASIONS, DEFAULT_OCCASION, countdownTarget, daysUntil, getOccasion, headingFor } from "./occasions";

describe("Wishoraa occasions", () => {
  it("falls back to the default occasion", () => {
    expect(DEFAULT_OCCASION).toBe("new-year");
    expect(getOccasion("does-not-exist")?.id).toBe("new-year");
  });

  it("renders a heading with the receiver name", () => {
    expect(headingFor("new-year", "Alex")).toBe("Happy New Year, Alex!");
    expect(headingFor("birthday", "Sam")).toBe("Happy Birthday, Sam!");
    expect(headingFor("valentine", "Riley")).toBe("Happy Valentine's Day, Riley!");
  });

  it("counts whole days to the next fixed-date occurrence", () => {
    const newYear = OCCASIONS[0];
    const from = new Date(2026, 0, 1, 12, 0, 0);
    expect(daysUntil(newYear, from)).toBe(365);
    expect(countdownTarget(newYear, from)?.getTime()).toBe(new Date(2027, 0, 1, 12, 0, 0).getTime());
  });

  it("gives day-based celebrations no calendar countdown", () => {
    expect(daysUntil(OCCASIONS[1], new Date(2026, 5, 15))).toBe(0); // birthday
    expect(countdownTarget(OCCASIONS[1], new Date(2026, 5, 15))).toBeNull();
  });
});
