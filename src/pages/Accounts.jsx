import { Link } from "react-router-dom";
import { useBank } from "../context/BankContext.jsx";
import Money from "../components/Money.jsx";

export default function Accounts() {
  const { accounts } = useBank();
  return (
    <>
      <h1>Accounts</h1>
      <p className="muted">Select an account to see its transactions.</p>
      <div className="grid">
        {accounts.map((a) => (
          <Link key={a.id} to={`/accounts/${a.id}`} className="tile" id={`account-${a.id}`}>
            <span className="tag">{a.type}</span>
            <h2>{a.name}</h2>
            <p className="muted">Ending {a.last4} &middot; {a.note}</p>
            <p className="big"><Money value={a.balance} /></p>
          </Link>
        ))}
      </div>
    </>
  );
}
