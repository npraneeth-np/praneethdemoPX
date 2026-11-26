import { useState } from "react";
import { useBank } from "../context/BankContext.jsx";
import Notice from "../components/Notice.jsx";
import { money } from "../components/Money.jsx";
import { trackEvent } from "../utils/px.js";

export default function Transfer() {
  const { accounts, transfer } = useBank();
  const [from, setFrom] = useState(accounts[0].id);
  const [to, setTo] = useState(accounts[1].id);
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const value = Number(amount);
    const source = accounts.find((a) => a.id === from);
    if (from === to) return setMsg({ kind: "error", text: "Choose two different accounts." });
    if (!value || value <= 0) return setMsg({ kind: "error", text: "Enter an amount greater than $0." });
    if (value > source.balance) return setMsg({ kind: "error", text: `${source.name} has only ${money(source.balance)} available.` });
    transfer(from, to, value);
    trackEvent("transfer_completed", { amount: value, from, to });
    setMsg({ kind: "success", text: `Transferred ${money(value)}. Both balances are updated.` });
    setAmount("");
  };

  return (
    <>
      <h1>Move money</h1>
      <p className="muted">Transfers between your accounts post immediately.</p>
      <form className="card form" onSubmit={submit} noValidate>
        <Notice kind={msg?.kind}>{msg?.text}</Notice>
        <label htmlFor="from">From</label>
        <select id="from" value={from} onChange={(e) => setFrom(e.target.value)}>
          {accounts.map((a) => <option key={a.id} value={a.id}>{a.name} ({money(a.balance)})</option>)}
        </select>
        <label htmlFor="to">To</label>
        <select id="to" value={to} onChange={(e) => setTo(e.target.value)}>
          {accounts.map((a) => <option key={a.id} value={a.id}>{a.name} ({money(a.balance)})</option>)}
        </select>
        <label htmlFor="amount">Amount</label>
        <input id="amount" type="number" step="0.01" min="0" placeholder="0.00"
          value={amount} onChange={(e) => setAmount(e.target.value)} />
        <button id="btn-transfer-submit" className="btn primary" type="submit">Transfer money</button>
      </form>
    </>
  );
}
