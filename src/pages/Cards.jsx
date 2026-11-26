import { useBank } from "../context/BankContext.jsx";
import { trackEvent } from "../utils/px.js";

export default function Cards() {
  const { cards, toggleCardLock } = useBank();
  return (
    <>
      <h1>Cards</h1>
      <p className="muted">Lock a card instantly if it's lost. Unlock it whenever you're ready.</p>
      <div className="grid">
        {cards.map((c) => (
          <article key={c.id} className={`plastic ${c.locked ? "locked" : ""}`}>
            <div>
              <span className="tag light">{c.type}</span>
              <h2>{c.name}</h2>
              <p className="digits">&bull;&bull;&bull;&bull; {c.last4}</p>
              <p>{c.locked ? "Locked. Purchases are declined." : c.detail}</p>
            </div>
            <button id={`btn-lock-${c.id}`} className="btn light"
              onClick={() => { toggleCardLock(c.id); trackEvent(c.locked ? "card_unlocked" : "card_locked", { card: c.id }); }}>
              {c.locked ? "Unlock card" : "Lock card"}
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
