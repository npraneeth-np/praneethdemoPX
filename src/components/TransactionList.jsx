import Money from "./Money.jsx";

export default function TransactionList({ items, empty = "No transactions yet." }) {
  if (!items.length) return <p className="muted">{empty}</p>;
  return (
    <ul className="txns">
      {items.map((t) => (
        <li key={t.id}>
          <div>
            <strong>{t.desc}</strong>
            <span className="muted">{t.category} &middot; {t.date}</span>
          </div>
          <Money value={t.amount} signed />
        </li>
      ))}
    </ul>
  );
}
