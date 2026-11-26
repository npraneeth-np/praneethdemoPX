const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const money = (n) => fmt.format(n);

export default function Money({ value, signed = false }) {
  const cls = signed ? (value < 0 ? "neg" : "pos") : "";
  return <span className={`money ${cls}`}>{money(value)}</span>;
}
