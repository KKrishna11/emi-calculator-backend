# Loan EMI Calculator

React (Vite) component that computes monthly EMI and total interest from loan amount, annual interest rate and tenure in months.

## Run
```
npm install
npm run dev     # local app
npm test        # unit tests for the maths and validation
```

## Structure
- `src/emi.js` – pure functions: `calculateEmi` (reducing-balance formula `P·r·(1+r)^n / ((1+r)^n − 1)`, r = rate/12/100, with a 0% case) and `validate`.
- `src/EmiCalculator.jsx` – the component; results update live, only when all inputs are valid.
- `src/emi.test.js` – tests.

## Validation
Amount ₹1,000–₹10 crore, rate 0–50%, tenure 1–480 whole months. Empty or non-numeric input shows an inline error and hides results.

## Decisions
Logic is separate from UI so it's testable; no extra libraries; accessible labels, `aria-invalid` and live-region output.
