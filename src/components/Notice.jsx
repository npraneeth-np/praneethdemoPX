export default function Notice({ kind = "info", children }) {
  if (!children) return null;
  return <div role={kind === "error" ? "alert" : "status"} className={`notice ${kind}`}>{children}</div>;
}
