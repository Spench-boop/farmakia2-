# SwapCy

A student marketplace for Cyprus universities — buy, sell, and offer tutoring, filtered by campus. Built with plain HTML, CSS, and JavaScript, so there's no build step.

## What it does

- Browse listings across four categories: books, dorm gear, transport, tutoring
- Filter by campus (UCY, UCLan, CUT, Frederick) and category, search by keyword, sort by price or recency
- Post a new listing through a modal form
- Listings are saved in the browser's `localStorage`, so they persist across page reloads on the same device

## Running it locally

No installation needed. Just open `index.html` in a browser, or serve the folder:

```bash
cd swapcy
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Putting it on GitHub

```bash
cd swapcy
git init
git add .
git commit -m "Initial commit: SwapCy marketplace"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/swapcy.git
git push -u origin main
```

## Hosting it for free with GitHub Pages

1. Push the repo (steps above)
2. On GitHub, go to your repo's **Settings → Pages**
3. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`
4. Save — your site will be live at `https://YOUR-USERNAME.github.io/swapcy/` within a minute or two

## Current limitations (this is a starting point, not the final product)

- Listings are stored only in each visitor's own browser — there's no shared database yet, so people on different devices won't see each other's posts. To make it truly multi-user, the next step is a backend (for example Firebase or Supabase) to store listings centrally.
- No authentication — anyone can post under any name.
- No image uploads yet — listing cards use a placeholder.

## Suggested next steps

1. Swap `localStorage` for a real backend (Supabase is free to start and works well for this)
2. Add simple email or student-ID verification so listings are tied to real people
3. Add photo upload for listings
4. Add a "mark as sold" button
