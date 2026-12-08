import { describe, it, expect } from "vitest";
import { calculateEmi, validate } from "./emi.js";

describe("calculateEmi", () => {
  it("matches a known value", () => {
    const { emi, totalInterest } = calculateEmi(1000000, 8.5, 240);
    expect(emi).toBeCloseTo(8678.23, 1);
    expect(totalInterest).toBeCloseTo(emi * 240 - 1000000, 5);
  });
  it("handles 0% interest", () => {
    const r = calculateEmi(120000, 0, 12);
    expect(r.emi).toBe(10000);
    expect(r.totalInterest).toBe(0);
  });
});

describe("validate", () => {
  it("rejects empty, out of range, fractional tenure", () => {
    expect(validate("amount", "")).toBeTruthy();
    expect(validate("amount", "10")).toBeTruthy();
    expect(validate("rate", "-1")).toBeTruthy();
    expect(validate("tenure", "12.5")).toBeTruthy();
  });
  it("accepts valid input", () => {
    expect(validate("amount", "500000")).toBe("");
    expect(validate("rate", "0")).toBe("");
    expect(validate("tenure", "60")).toBe("");
  });
});
