# KagazReady.in

Free, privacy-first, browser-based document prep toolkit for Indian competitive exams (SSC, UPSC, IBPS, RRB, NEET, JEE, BPSC, UPPSC, MPSC, CTET).

All image resizing, Name & Date strips, signature cleanup, PDF compression, and age eligibility checks run **100% locally in the user's browser**.

---

## Step 1: Test Free on GitHub Pages (Today — ₹0)

> **Important naming tip:** Create your GitHub repository named **`<your-github-username>.github.io`** (replace `<your-github-username>` with your actual GitHub username). This makes all root links (`/photo-resizer`, `/exams/ssc-cgl-chsl`, etc.) work cleanly — identical to your future `kagazready.in` domain.

1. Create a new public repo on GitHub named `<your-github-username>.github.io`.
2. Push this project folder to the `main` branch:
   ```powershell
   git init
   git add .
   git commit -m "Initial KagazReady.in MVP"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<your-github-username>.github.io.git
   git push -u origin main
   ```
3. On GitHub, open your repo → **Settings → Pages → Build and deployment → Source** → select **GitHub Actions**.
4. Wait ~1–2 minutes for the workflow in the **Actions** tab to turn green.
5. Visit `https://<your-github-username>.github.io` and test every tool!

---

## Step 2: Launch on Cloudflare Pages + `kagazready.in` (Later)

1. Buy `kagazready.in` (Cloudflare Registrar / Namecheap / GoDaddy).
2. Log in to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select the same GitHub repository.
4. Set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**, then add your custom domain `kagazready.in` under **Custom domains**.

---

## Step 3: Add Google AdSense (After Approval)

1. Paste your AdSense Auto-Ads script in `src/layouts/Layout.astro` (comment already placed in `<head>`).
2. Replace the placeholder inside `src/components/AdSlot.astro` with your responsive `<ins class="adsbygoogle">` code.
3. Push to `main` — all 21+ pages update automatically.

---

## Adding a New Exam Preset

Open `src/data/exams.ts` and add a new object to the `EXAMS` array. Rebuild/push, and Astro automatically creates a new `/exams/<slug>` page with a pre-configured tool, spec table, age checker, FAQs, JSON-LD schema, and sitemap entry.
