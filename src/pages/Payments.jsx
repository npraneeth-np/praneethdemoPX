import { useState } from "react";
import { useBank } from "../context/BankContext.jsx";
import { payees } from "../data.js";
import Notice from "../components/Notice.jsx";
import { money } from "../components/Money.jsx";
import { trackEvent } from "../utils/px.js";

export default function Payments() {
  const { accounts, payBill } = useBank();
  const [payee, setPayee] = useState(payees[0]);
  const [from, setFrom] = useState(accounts[0].id);
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const value = Number(amount);
    const source = accounts.find((a) => a.id === from);
    if (!value || value <= 0) return setMsg({ kind: "error", text: "Enter an amount greater than $0." });
    if (value > source.balance) return setMsg({ kind: "error", text: `${source.name} has only ${money(source.balance)} available.` });
    payBill(from, payee, value);
    trackEvent("bill_paid", { payee, amount: value });
    setMsg({ kind: "success", text: `Paid ${money(value)} to ${payee}.` });
    setAmount("");
  };

  return (
    <>
      <h1>Pay bills</h1>
      <p className="muted">Pay one of your saved payees from any account.</p>
      <form className="card form" onSubmit={submit} noValidate>
        <Notice kind={msg?.kind}>{msg?.text}</Notice>
        <label htmlFor="payee">Payee</label>
        <select id="payee" value={payee} onChange={(e) => setPayee(e.target.value)}>
          {payees.map((p) => <option key={p}>{p}</option>)}
        </select>
        <label htmlFor="pay-from">Pay from</label>
        <select id="pay-from" value={from} onChange={(e) => setFrom(e.target.value)}>
          {accounts.map((a) => <option key={a.id} value={a.id}>{a.name} ({money(a.balance)})</option>)}
        </select>
        <label htmlFor="pay-amount">Amount</label>
        <input id="pay-amount" type="number" step="0.01" min="0" placeholder="0.00"
          value={amount} onChange={(e) => setAmount(e.target.value)} />
        <button id="btn-pay-submit" className="btn primary" type="submit">Pay bill</button>
      </form>
    </>
  );
}
