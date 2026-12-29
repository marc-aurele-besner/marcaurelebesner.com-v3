import { scrollProgress } from "./ScrollEffects";

describe("scrollProgress", () => {
  it("runs from the bottom edge until the card is well in view", () => {
    expect(scrollProgress("in", 1000, 1000, 68)).toBe(0);
    expect(scrollProgress("in", 790, 1000, 68)).toBeCloseTo(0.5);
    expect(scrollProgress("in", 100, 1000, 68)).toBe(1);
  });

  it("starts the case-study plate once it reaches the header", () => {
    expect(scrollProgress("pin", 400, 1000, 68)).toBe(0);
    expect(scrollProgress("pin", -132, 1000, 68)).toBeCloseTo(0.5);
    expect(scrollProgress("pin", -900, 1000, 68)).toBe(1);
  });
});
