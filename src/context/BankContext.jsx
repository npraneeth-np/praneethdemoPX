import { createContext, useContext, useState } from "react";
import { seedAccounts, seedTransactions, seedCards } from "../data.js";

const BankContext = createContext(null);
const today = () => new Date().toISOString().slice(0, 10);

export function BankProvider({ children }) {
  const [accounts, setAccounts] = useState(seedAccounts);
  const [transactions, setTransactions] = useState(seedTransactions);
  const [cards, setCards] = useState(seedCards);

  const transfer = (fromId, toId, amount) => {
    const from = accounts.find((a) => a.id === fromId);
    const to = accounts.find((a) => a.id === toId);
    setAccounts((list) =>
      list.map((a) =>
        a.id === fromId ? { ...a, balance: a.balance - amount }
        : a.id === toId ? { ...a, balance: a.balance + amount }
        : a
      )
    );
    setTransactions((t) => [
      { id: crypto.randomUUID(), accountId: fromId, date: today(), desc: `Transfer to ${to.name}`, category: "Transfer", amount: -amount },
      { id: crypto.randomUUID(), accountId: toId, date: today(), desc: `Transfer from ${from.name}`, category: "Transfer", amount },
      ...t,
    ]);
  };

  const payBill = (fromId, payee, amount) => {
    setAccounts((list) => list.map((a) => (a.id === fromId ? { ...a, balance: a.balance - amount } : a)));
    setTransactions((t) => [
      { id: crypto.randomUUID(), accountId: fromId, date: today(), desc: payee, category: "Bill pay", amount: -amount },
      ...t,
    ]);
  };

  const toggleCardLock = (id) =>
    setCards((list) => list.map((c) => (c.id === id ? { ...c, locked: !c.locked } : c)));

  return (
    <BankContext.Provider value={{ accounts, transactions, cards, transfer, payBill, toggleCardLock }}>
      {children}
    </BankContext.Provider>
  );
}

export const useBank = () => useContext(BankContext);
