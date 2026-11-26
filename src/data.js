export const seedAccounts = [
  { id: "chk-4821", name: "Everyday Checking", type: "Checking", last4: "4821", balance: 12480.55, note: "No monthly fee" },
  { id: "sav-9034", name: "Rainy Day Savings", type: "Savings", last4: "9034", balance: 28900.0, note: "4.10% APY" },
  { id: "inv-1177", name: "Goal Builder", type: "Savings", last4: "1177", balance: 6215.2, note: "Saving for: Kitchen remodel" },
];

export const seedTransactions = [
  { id: "t1", accountId: "chk-4821", date: "2026-11-24", desc: "Harbor Grocery", category: "Groceries", amount: -86.32 },
  { id: "t2", accountId: "chk-4821", date: "2026-11-23", desc: "Payroll deposit", category: "Income", amount: 3250.0 },
  { id: "t3", accountId: "chk-4821", date: "2026-11-21", desc: "Skyline Internet", category: "Utilities", amount: -64.99 },
  { id: "t4", accountId: "chk-4821", date: "2026-11-19", desc: "Coffee Dock", category: "Dining", amount: -7.4 },
  { id: "t5", accountId: "sav-9034", date: "2026-11-15", desc: "Interest paid", category: "Interest", amount: 98.75 },
  { id: "t6", accountId: "sav-9034", date: "2026-11-01", desc: "Transfer from Everyday Checking", category: "Transfer", amount: 500.0 },
  { id: "t7", accountId: "inv-1177", date: "2026-11-10", desc: "Round-up savings", category: "Transfer", amount: 42.18 },
  { id: "t8", accountId: "chk-4821", date: "2026-11-08", desc: "Metro Insurance", category: "Insurance", amount: -138.0 },
];

export const seedCards = [
  { id: "card-1", name: "Tidewater Debit", type: "Debit", last4: "4821", locked: false, detail: "Linked to Everyday Checking" },
  { id: "card-2", name: "Tidewater Rewards Visa", type: "Credit", last4: "7702", locked: false, detail: "$1,243.10 balance of $8,000 limit" },
];

export const payees = ["City Power & Light", "Harbor Water", "Skyline Internet", "Metro Insurance"];

export const faqs = [
  { q: "How long does a transfer between my accounts take?", a: "Transfers between your Tidewater accounts post immediately." },
  { q: "How do I lock a lost card?", a: "Open Cards, choose the card, and select Lock card. You can unlock it at any time." },
  { q: "Can I change the email I sign in with?", a: "Yes. Open Profile, update your email, and save. You'll use the new address next time you sign in." },
];
