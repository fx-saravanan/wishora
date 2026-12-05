import { describe, it, expect } from "vitest";
import { validateWish, validateReport } from "./validation";

const baseWish = {
  sender: "Alex",
  receiver: "Sam",
  relationship: "Friend",
  occasion: "new-year",
  message: "Happy New Year, may your year be full of starlight!",
  template: "midnight-gala",
  musicEnabled: false,
  musicMode: null,
  musicTrackId: null,
  published: true,
};

describe("Wishoraa validateWish", () => {
  it("accepts a valid wish", () => {
    const r = validateWish(baseWish);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.occasion).toBe("new-year");
  });

  it("rejects an unknown celebration", () => {
    const r = validateWish({ ...baseWish, occasion: "party" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.occasion).toBeDefined();
  });

  it("rejects a wish without a message", () => {
    const r = validateWish({ ...baseWish, message: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.message).toBeDefined();
  });
});

describe("Wishoraa validateReport", () => {
  it("accepts a report for a valid slug", () => {
    const r = validateReport({ slug: "AbCdEf1234", reason: "Spam or scam", details: "not nice" });
    expect(r.ok).toBe(true);
  });

  it("rejects a report with an invalid slug", () => {
    const r = validateReport({ slug: "nope", reason: "Spam or scam", details: "" });
    expect(r.ok).toBe(false);
  });
});
