import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useBank } from "../context/BankContext.jsx";
import Money from "../components/Money.jsx";
import TransactionList from "../components/TransactionList.jsx";
import { trackEvent } from "../utils/px.js";

export default function AccountDetail() {
  const { id } = useParams();
  const { accounts, transactions } = useBank();
  const [filter, setFilter] = useState("all");
  const account = accounts.find((a) => a.id === id);

  if (!account) {
    return (
      <>
        <h1>Account not found</h1>
        <p className="muted">That account isn't linked to your profile.</p>
        <Link className="btn" to="/accounts">Back to accounts</Link>
      </>
    );
  }

  const all = transactions.filter((t) => t.accountId === id);
  const items = all.filter((t) => filter === "all" || (filter === "in" ? t.amount > 0 : t.amount < 0));

  return (
    <>
      <Link to="/accounts" className="textlink" id="back-accounts">All accounts</Link>
      <h1>{account.name}</h1>
      <p className="muted">{account.type} ending {account.last4}</p>
      <p className="big"><Money value={account.balance} /></p>
      <div className="actions">
        <Link id="acct-transfer" className="btn primary" to="/transfer">Transfer from this account</Link>
        <button id="btn-download-statement" className="btn"
          onClick={() => trackEvent("statement_downloaded", { accountId: id })}>
          Download statement
        </button>
      </div>

      <div className="filters" role="group" aria-label="Filter transactions">
        {[["all", "All"], ["in", "Money in"], ["out", "Money out"]].map(([v, label]) => (
          <button key={v} id={`filter-${v}`} className={`chip ${filter === v ? "on" : ""}`}
            onClick={() => { setFilter(v); trackEvent("transactions_filtered", { filter: v }); }}>
            {label}
          </button>
        ))}
      </div>
      <TransactionList items={items} empty="No transactions match this filter." />
    </>
  );
}
