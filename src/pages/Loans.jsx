import { useState } from "react";
import Notice from "../components/Notice.jsx";
import { money } from "../components/Money.jsx";
import { trackEvent } from "../utils/px.js";

export default function Loans() {
  const [amount, setAmount] = useState(15000);
  const [years, setYears] = useState(5);
  const [applied, setApplied] = useState(false);
  const rate = 0.074 / 12;
  const n = years * 12;
  const monthly = (amount * rate) / (1 - Math.pow(1 + rate, -n));

  return (
    <>
      <h1>Home improvement loan</h1>
      <p className="muted">Fixed 7.4% APR. Estimates only; no credit check to explore.</p>
      <div className="two-col">
        <section className="card form">
          <label htmlFor="loan-amount">Loan amount: {money(amount)}</label>
          <input id="loan-amount" type="range" min="2000" max="50000" step="500" value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            onMouseUp={() => trackEvent("loan_calculator_used", { amount, years })} />
          <label htmlFor="loan-years">Term: {years} years</label>
          <input id="loan-years" type="range" min="1" max="10" value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            onMouseUp={() => trackEvent("loan_calculator_used", { amount, years })} />
        </section>
        <section className="card">
          <p className="muted">Estimated monthly payment</p>
          <p className="big">{money(monthly)}</p>
          <p className="muted">Total repaid: {money(monthly * n)}</p>
          <Notice kind="success">{applied ? "Application started. A banker will contact you within one business day." : ""}</Notice>
          <button id="btn-loan-apply" className="btn primary" disabled={applied}
            onClick={() => { setApplied(true); trackEvent("loan_application_started", { amount, years }); }}>
            {applied ? "Application started" : "Start application"}
          </button>
        </section>
      </div>
    </>
  );
}
