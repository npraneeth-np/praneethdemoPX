import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Notice from "../components/Notice.jsx";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = (e) => {
    e.preventDefault();
    const err = login(email, password);
    if (err) setError(err);
    else navigate(location.state?.from || "/dashboard", { replace: true });
  };

  return (
    <div className="login">
      <section className="login-side">
        <div className="brand big">
          <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="#58B7D0" />
            <path d="M5 20c4-5 7 5 11 0s7 5 11 0" stroke="#10263B" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
          Tidewater
        </div>
        <h1>Money that keeps its own pace.</h1>
        <p>Check balances, move money, pay bills and manage your cards in one place.</p>
      </section>
      <section className="login-form">
        <form onSubmit={submit} noValidate>
          <h2>Sign in</h2>
          <p className="muted">Use any email and a password of 4+ characters. This is a demo.</p>
          <Notice kind="error">{error}</Notice>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <button id="btn-login-submit" className="btn primary block" type="submit">Sign in</button>
        </form>
      </section>
    </div>
  );
}
