import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import Notice from "../components/Notice.jsx";
import { trackEvent } from "../utils/px.js";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ firstName: user.firstName, lastName: user.lastName, phone: user.phone });
  const [prefs, setPrefs] = useState(user.notifications);
  const [saved, setSaved] = useState(false);

  const save = (e) => {
    e.preventDefault();
    updateProfile({ ...form, notifications: prefs });
    trackEvent("profile_updated", { ...prefs });
    setSaved(true);
  };

  return (
    <>
      <h1>Profile</h1>
      <p className="muted">Signed in as {user.email}</p>
      <form className="card form" onSubmit={save}>
        <Notice kind="success">{saved ? "Profile saved." : ""}</Notice>
        <label htmlFor="firstName">First name</label>
        <input id="firstName" value={form.firstName} onChange={(e) => { setSaved(false); setForm({ ...form, firstName: e.target.value }); }} />
        <label htmlFor="lastName">Last name</label>
        <input id="lastName" value={form.lastName} onChange={(e) => { setSaved(false); setForm({ ...form, lastName: e.target.value }); }} />
        <label htmlFor="phone">Mobile number</label>
        <input id="phone" type="tel" value={form.phone} onChange={(e) => { setSaved(false); setForm({ ...form, phone: e.target.value }); }} />
        <fieldset>
          <legend>Notifications</legend>
          {[["alerts", "Account alerts"], ["statements", "Monthly statements"], ["offers", "Offers and tips"]].map(([k, label]) => (
            <label key={k} className="check">
              <input type="checkbox" id={`pref-${k}`} checked={prefs[k]} onChange={(e) => { setSaved(false); setPrefs({ ...prefs, [k]: e.target.checked }); }} />
              {label}
            </label>
          ))}
        </fieldset>
        <button id="btn-profile-save" className="btn primary" type="submit">Save changes</button>
      </form>
    </>
  );
}
