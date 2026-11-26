import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useBank } from "../context/BankContext.jsx";
import Money from "../components/Money.jsx";
import TransactionList from "../components/TransactionList.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const { accounts, transactions } = useBank();
  const total = accounts.reduce((s, a) => s + a.balance, 0);

  return (
    <>
      <section className="summary">
        <p className="muted">Good to see you, {user.firstName}. Across all accounts you have</p>
        <h1 className="total"><Money value={total} /></h1>
        <div className="actions">
          <Link id="qa-transfer" className="btn primary" to="/transfer">Move money</Link>
          <Link id="qa-pay" className="btn" to="/payments">Pay a bill</Link>
          <Link id="qa-cards" className="btn" to="/cards">Manage cards</Link>
        </div>
      </section>

      <div className="two-col">
        <section>
          <h2>Your accounts</h2>
          <ul className="rows">
            {accounts.map((a) => (
              <li key={a.id}>
                <Link to={`/accounts/${a.id}`} id={`dash-account-${a.id}`}>
                  <div>
                    <strong>{a.name}</strong>
                    <span className="muted">{a.type} ending {a.last4}</span>
                  </div>
                  <Money value={a.balance} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Recent activity</h2>
          <TransactionList items={transactions.slice(0, 6)} />
          <Link to="/accounts" className="textlink" id="dash-view-all">See all accounts</Link>
        </section>
      </div>

      <section className="promo">
        <div>
          <h2>Renovation planned for next year?</h2>
          <p>See what a home improvement loan would cost per month before you apply.</p>
        </div>
        <Link id="promo-loans" className="btn primary" to="/loans">Estimate a loan</Link>
      </section>
    </>
  );
}
