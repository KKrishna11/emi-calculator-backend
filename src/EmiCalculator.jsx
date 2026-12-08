import { useState } from "react";
import { calculateEmi, validate } from "./emi.js";

const fmt = (n) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

const FIELDS = [
  { key: "amount", label: "Loan amount (₹)", step: 1000 },
  { key: "rate", label: "Interest rate (% per year)", step: 0.1 },
  { key: "tenure", label: "Tenure (months)", step: 1 },
];

export default function EmiCalculator({ initial = { amount: "500000", rate: "10.5", tenure: "60" } }) {
  const [values, setValues] = useState(initial);
  const errors = Object.fromEntries(FIELDS.map((f) => [f.key, validate(f.key, values[f.key])]));
  const valid = FIELDS.every((f) => !errors[f.key]);
  const result = valid
    ? calculateEmi(Number(values.amount), Number(values.rate), Number(values.tenure))
    : null;

  return (
    <form className="card" onSubmit={(e) => e.preventDefault()} aria-label="EMI calculator">
      <h1>Loan EMI Calculator</h1>
      {FIELDS.map(({ key, label, step }) => (
        <div className="field" key={key}>
          <label htmlFor={key}>{label}</label>
          <input
            id={key}
            type="number"
            inputMode="decimal"
            step={step}
            value={values[key]}
            aria-invalid={!!errors[key]}
            aria-describedby={`${key}-err`}
            onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          />
          <span id={`${key}-err`} className="error" role="alert">{errors[key]}</span>
        </div>
      ))}
      <div className="results" aria-live="polite">
        {result ? (
          <>
            <div className="row big"><span>Monthly EMI</span><strong>{fmt(result.emi)}</strong></div>
            <div className="row"><span>Total interest</span><strong>{fmt(result.totalInterest)}</strong></div>
            <div className="row"><span>Total payment</span><strong>{fmt(result.totalPayment)}</strong></div>
          </>
        ) : (
          <p className="hint">Fix the highlighted fields to see your EMI.</p>
        )}
      </div>
    </form>
  );
}
