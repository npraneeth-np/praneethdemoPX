# Tidewater Bank: Gainsight PX demo site

A fictional banking site (React + Vite + React Router) for testing Gainsight PX analytics: user identify, page views, feature clicks, engagements and custom events.

## Run locally
```bash
cp .env.example .env     # put your PX product API key in VITE_PX_API_KEY
npm install
npm run dev
```

## Pages
| Route | Purpose | Key element IDs |
|---|---|---|
| `/login` | Email sign-in; calls PX `identify` | `#email`, `#btn-login-submit` |
| `/dashboard` | Balance overview, quick actions | `#qa-transfer`, `#qa-pay`, `#promo-loans` |
| `/accounts`, `/accounts/:id` | Account list and transactions | `#account-<id>`, `#filter-in`, `#btn-download-statement` |
| `/transfer` | Move money between accounts | `#btn-transfer-submit` |
| `/payments` | Pay a saved payee | `#btn-pay-submit` |
| `/cards` | Lock or unlock cards | `#btn-lock-<id>` |
| `/loans` | Loan calculator and application | `#loan-amount`, `#btn-loan-apply` |
| `/support` | FAQ and message form | `#faq-1`, `#btn-support-submit` |
| `/profile` | Name, phone, notification prefs | `#btn-profile-save` |

## PX custom events
`login_success`, `logout`, `transfer_completed`, `bill_paid`, `card_locked`, `card_unlocked`, `loan_calculator_used`, `loan_application_started`, `statement_downloaded`, `transactions_filtered`, `faq_opened`, `support_request_sent`, `profile_updated`.

## Host on GitHub Pages
1. Push this repo to GitHub (default branch `main`).
2. **Settings > Pages > Source: GitHub Actions**.
3. **Settings > Secrets and variables > Actions > Variables**: add `VITE_PX_API_KEY` = your PX key (e.g. `AP-XXXXXXXXXX-2`).
4. Push to `main` (or run the workflow manually). The site goes live at `https://<user>.github.io/<repo>/`.
5. In PX, **Administration > Products > your product > Allowed domains**: add `<user>.github.io`.

Notes: `dist/404.html` is generated so deep links work on Pages. Auth is a demo: any valid email plus a 4+ character password signs in.
