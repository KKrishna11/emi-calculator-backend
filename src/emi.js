// Standard reducing-balance EMI: P * r * (1+r)^n / ((1+r)^n - 1), r = annual rate / 12 / 100.
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export const LIMITS = {
  amount: { min: 1000, max: 100000000 },
  rate: { min: 0, max: 50 },
  tenure: { min: 1, max: 480 }, // months
};

// Returns an error message or "" for a raw string value.
export function validate(field, raw) {
  if (raw === "" || raw == null) return "Required";
  const v = Number(raw);
  if (!Number.isFinite(v)) return "Enter a valid number";
  const { min, max } = LIMITS[field];
  if (v < min || v > max) return `Must be between ${min.toLocaleString("en-IN")} and ${max.toLocaleString("en-IN")}`;
  if (field === "tenure" && !Number.isInteger(v)) return "Whole months only";
  return "";
}
