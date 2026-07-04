# Limbo Gambling Calculator

A comprehensive, single-file HTML application for analyzing multiplier-based limbo gambling games. Real-time calculations, interactive charts, and strategy tools.

## Features

- **Core Statistics** — Win probability, loss probability, expected value, house edge impact, risk of instant bust
- **Kelly Criterion** — Optimal bet sizing (or lack thereof in -EV games)
- **Interactive Charts** — Win probability curve, risk of ruin curve, Monte Carlo balance simulation
- **Martingale Recovery** — Required bet, cumulative loss, and feasibility checker for recovering from consecutive losses
- **Expected Growth Simulation** — Projected balance, P(profitable), standard deviation after N bets
- **Fully Responsive** — Works on desktop, tablet, and mobile
- **Dark Casino Theme** — Glass morphism cards, amber/gold accent colors, smooth animations

## Usage

Open `index.html` in any modern browser. All inputs update in real-time — no server or build step needed.

## Deploy for Free

Here are the best free hosting options for this static site:

### 1. GitHub Pages (recommended)

```bash
# Create a repo, then:
git add .
git commit -m "Add limbo calculator"
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

Enable Pages in repo Settings → Pages → deploy from `main` branch root.
Your site will be at `https://YOUR_USER.github.io/YOUR_REPO`

To serve from a subfolder instead (if you want the calculator at e.g. `https://YOUR_USER.github.io/limbo-calculator`), push to a repo named `limbo-calculator` and Pages will pick it up automatically.

### 2. Netlify (drag-and-drop)

1. Go to https://app.netlify.com/drop
2. Drag the `limbo-calculator` folder onto the drop target
3. Get a URL like `https://random-name-12345.netlify.app`
4. Optional: set up custom domain or connect a git repo for auto-deploys

### 3. Vercel

```bash
npm i -g vercel
cd limbo-calculator
vercel --prod
```

### 4. Cloudflare Pages

1. Dashboard → Pages → Create a project
2. Connect a git repo or upload the `index.html` directly
3. Free SSL, global CDN, unlimited bandwidth

### 5. tiiny.host (easiest for a single file)

1. Go to https://tiiny.host
2. Upload `index.html`
3. Get a shareable URL instantly

### 6. Surge.sh (from command line)

```bash
npm install -g surge
cd limbo-calculator
surge
```

## Math Reference

| Formula | Description |
|---------|-------------|
| P(win) = (1 − h/100) / m | Win probability for multiplier m with house edge h |
| EV = P(win) × bet × (m−1) − P(loss) × bet | Expected value per bet |
| EV ratio = P(win) × m − 1 | Expected return per dollar (= −h/100) |
| f* = (P(win) × m − 1) / (m − 1) | Kelly optimal fraction (negative in all −EV games) |
| P(bust) = P(loss)^⌈bal/bet⌉ | Probability of losing entire bankroll in a single run |

## License

MIT — built for educational purposes only.
