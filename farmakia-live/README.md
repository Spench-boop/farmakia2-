# Farmakia Live

Community-reported medicine stock levels across Cyprus pharmacies, so you can check who actually has what before driving around. Built with plain HTML, CSS, and JavaScript — no build step.

## What it does

- Search for a medicine by name and see which pharmacies have reported it in stock, low, or out
- Filter by city and by "on duty" (εφημερεύον) status
- Anyone can submit a stock report through a modal form
- Reports are saved in the browser's `localStorage`, so they persist across reloads on the same device

## Running it locally

```bash
cd farmakia-live
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Putting it on GitHub

```bash
cd farmakia-live
git init
git add .
git commit -m "Initial commit: Farmakia Live"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/farmakia-live.git
git push -u origin main
```

## Hosting it for free with GitHub Pages

1. Push the repo (steps above)
2. On GitHub, go to **Settings → Pages**
3. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`
4. Your site goes live at `https://YOUR-USERNAME.github.io/farmakia-live/`

## Important: read this before treating it as a real product

This app deals with health-adjacent data, which means a few things matter more here than in a typical student project:

- **This is a logistics tool, not medical advice.** It only ever shows whether a medicine is reported in stock somewhere — it must never show dosage, usage instructions, or suggest treatment. The current version doesn't, and any future feature should be checked against this rule.
- **Data accuracy matters more here.** A stale "in stock" report could send someone on a wasted, possibly urgent trip. If you take this further, add a way to flag or expire old reports (e.g. auto-mark anything over 24h old as "unconfirmed").
- **Verification is the real hard problem.** Right now anyone can report anything for any pharmacy, with no proof. A real version needs some way to verify a report is coming from the pharmacy itself (or at least rate-limit and flag suspicious patterns), or it becomes unreliable — arguably worse than nothing.
- **GDPR / health-data rules apply once this handles anything more than anonymous stock counts.** If you ever let users save "my medicines" or their own health info, that's special-category personal data under EU law and needs proper legal review, not just a checkbox in a form. This version deliberately avoids that by only tracking anonymous, medicine-level stock — not anything tied to a person's health.

## Current limitations

- Data is stored only in each visitor's own browser — no shared database yet, so reports don't sync between devices. The real version needs a backend (Supabase or Firebase are reasonable free starting points).
- No verification that a report actually came from the named pharmacy.
- No expiry on old reports.

## Suggested next steps

1. Move storage to a shared backend so reports are visible to everyone, not just the reporter's browser
2. Add a "last confirmed" expiry so old reports are visually flagged as stale
3. Reach out to a handful of real pharmacies to ask if they'd report stock themselves — that solves the trust problem better than open community reporting
4. Only after the above: consider partnering with an actual pharmacist or pharmacy association before treating this as more than a prototype
