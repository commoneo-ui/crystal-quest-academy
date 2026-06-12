# Putting Crystal Quest Academy online (free)

You'll do this once. About 15 minutes. Afterwards, updates are drag-and-drop simple.

## Part 1 — Put the code on GitHub

1. Go to https://github.com and sign in (or create a free account).
2. Click the **+** in the top right → **New repository**.
3. Name it `crystal-quest-academy`. Choose **Private** (recommended). Do NOT tick "Add a README". Click **Create repository**.
4. On your computer, install GitHub Desktop from https://desktop.github.com (easiest way, no command line).
5. In GitHub Desktop: **File → Add local repository** → choose this `crystal-quest-academy` folder. It will say it isn't a repository yet — click **"create a repository here instead"**, keep the suggested settings, click **Create repository**.
6. Click **Publish repository**, keep "Keep this code private" ticked, publish.

That's it — the code is backed up on GitHub.

## Part 2 — Deploy on Netlify (free hosting)

1. Go to https://app.netlify.com and sign up — choose **Sign up with GitHub** (one click, ties the two together).
2. Click **Add new site → Import an existing project → GitHub**.
3. Authorize Netlify, then pick the `crystal-quest-academy` repository.
4. Netlify reads `netlify.toml` automatically — the build command and folder are already set. Just click **Deploy**.
5. Wait ~1 minute. You'll get a link like `https://random-name-12345.netlify.app`.
6. Optional: **Site configuration → Change site name** to something memorable, like `crystal-quest-academy.netlify.app`.

Open that link on her iPad/tablet, then use **Share → Add to Home Screen** so it looks and feels like a real app.

## Making changes later

Any change you commit and push in GitHub Desktop auto-deploys to Netlify within a minute or two. Typical flow:

1. Edit a file (e.g. add activities in `src/content/math-core.js` — see `src/content/SCHEMA.md` for the format).
2. In GitHub Desktop: write a short summary → **Commit to main** → **Push origin**.
3. Netlify rebuilds automatically. Refresh the site.

## No-GitHub fallback (fastest possible)

If you ever just want it online without GitHub: run `npm run build` in this folder, then drag the `dist` folder onto https://app.netlify.com/drop. Done. (You lose auto-updates, but it works.)


## First time running locally

If you want to preview on your own computer before deploying: install Node.js from https://nodejs.org (LTS version), then in this folder run `npm install` once, then `npm run dev` and open the link it prints. (If `npm install` complains, delete the `node_modules` folder and run it again.)

## Important notes

- **Her progress is saved in the browser on each device**, not on the website. Same link on two devices = two separate save files. Use the parent dashboard's Export to back up progress.
- Clearing the browser's site data erases progress — export first.
- The free Netlify tier is plenty for this; there is nothing to pay for.
