## User

Plan: I need a calculator for limbo I can enter balance bet amount payout house edge everything and it calculates how many rolls chances of busting in percentage, just imagine everything a fukky extended website like that should have wanna deploy also give ideas where to deploy without spending a dime

## Assistant

<thinking>
The user wants me to build a comprehensive limbo calculator web application. Let me break down what they're asking for:

1. A limbo calculator that takes inputs:
   - Balance (bankroll)
   - Bet amount
   - Payout multiplier
   - House edge

2. It should calculate:
   - Number of rolls/bets possible
   - Chance of busting (percentage)
   - Various other statistics

3. A "fully extended" website with all features
4. Ideas for free deployment

Let me first understand what "limbo" means in gambling context. Limbo is a casino game where you set a payout multiplier, and the game generates a random number. If the number is >= your target, you win. The chance of winning is calculated as: (house_edge_factor / multiplier) where house_edge_factor accounts for the house edge.

Key formulas:
- Win probability: (1 - house_edge) / payout_multiplier
- Expected value
- Risk of ruin / chance of busting
- Number of bets before busting

Let me build a single-page HTML/CSS/JS application that's comprehensive and visually polished.

Let me think about all the features for a "fully extended" limbo calculator:

1. **Core Calculator**
   - Balance input
   - Bet amount input
   - Payout multiplier input  
   - House edge input
   - Results:
     - Win probability (%)
     - Loss probability (%)
     - Expected value per bet
     - Number of bets before bust (if you lose every time)
     - Kelly criterion optimal bet size
     - Risk of ruin (chance of busting after X bets)
     - Simulation of expected outcomes

2. **Advanced Features**
   - Betting strategy simulations (Martingale, etc.)
   - Visual charts/graphs
   - Probability distribution charts
   - Session simulation
   - Target profit analysis

Let me build this as a single HTML file with embedded CSS and JS, using Chart.js or raw canvas for charts.

Actually, let me think about what "limbo" specifically is:

In Limbo:
- You choose a multiplier (e.g., 2x)
- The house has a house edge (typically 1% on Stake for example)
- The actual win chance is: (99 / multiplier) / 100 for 1% house edge
- Or more generally: (1 - house_edge) / multiplier

So if multiplier is 2x and house edge is 1%:
- Win chance = 0.99 / 2 = 0.495 = 49.5%
- House edge is built into this

Key calculations:
- Win probability = (1 - house_edge/100) / multiplier * 100
- Loss probability = 100 - win_probability
- EV per bet = (win_probability/100 * (multiplier - 1) * bet) - (loss_probability/100 * bet)
- Number of sequential losses to bust = floor(log(balance/bet) / log(1/win_probability)) ... actually simpler: balance / bet sequential losses will bust you
- Risk of ruin = (loss_probability/100) ^ number_of_bets
- Probability of being up X after N bets using binomial distribution

Let me create a really polished single-page application with:
1. Dark theme (crypto gambling style)
2. Responsive design
3. Charts (probability distribution, risk of ruin curve)
4. All the stats
5. A simulation tab showing Monte Carlo results

Let me write the code now. I'll use Chart.js from CDN for charts.

Actually, let me think about the file structure. Since they want to deploy this without spending money, a single HTML file is best - can be deployed on Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.

Let me build this comprehensive application.

I'll create a single file: `ProbablyFair/limbo-calculator/index.html`

Let me design the UI:

**Header**: Limbo Calculator 🎲

**Input Section** (card):
- Initial Balance ($)
- Base Bet ($)
- Payout Multiplier (x)
- House Edge (%)
- Number of Bets (for simulation/distribution)

**Results Section** (card grid):
- Win Chance (%)
- Loss Chance (%)
- House Edge Contribution
- Expected Value (per bet)
- Expected Value (per 1000 bets)
- Max Consecutive Losses Before Bust
- Optimal Bet (Kelly)

**Charts Section**:
1. Win Probability vs Multiplier chart
2. Risk of Ruin curve (probability of busting after N bets)
3. Balance simulation (Monte Carlo)

**Strategy Section**:
- Martingale simulation
- What happens if you chase losses

Let me start building this.

Actually, I want to make this really polished and comprehensive. Let me think about what makes a "fully extended" gambling calculator:

1. All the core math
2. Beautiful dark UI with gradients, animations
3. Interactive charts
4. Multiple betting strategies
5. Session simulation
6. Export/share results
7. Responsive

Let me write the code now. I'll create the project structure.

For deployment ideas (free):
- GitHub Pages (free, custom domain support)
- Netlify (free tier, continuous deployment from git)
- Vercel (free tier)
- Cloudflare Pages (free tier)
- Render (free tier)

Let me create the file now.

Let me think carefully about the formulas for limbo:

In Stake's Limbo:
- You set a multiplier (e.g., 2.00x)
- The game generates a random number between 0 and 1
- You win if the generated number is above the crash point
- Crash point = 0.99 / multiplier (adjusted for house edge)
- Win chance = multiplier_to_chance(multiplier) = (0.99 / multiplier) * 100 = 99/multiplier %

So for 1% house edge:
- 2x multiplier → 49.5% win chance
- 10x multiplier → 9.9% win chance
- 100x multiplier → 0.99% win chance

For a custom house edge:
- Win chance = (1 - house_edge/100) / multiplier * 100

Chance of busting (losing entire bankroll):
- P(bust) = (1 - win_chance/100) ^ (balance / bet_amount)
- This assumes you're betting fixed amount and lose every time

Expected value:
- EV = (win_chance/100 * win_amount) - ((1 - win_chance/100) * bet_amount)
- win_amount = bet_amount * (multiplier - 1)  (net profit)

Expected value ratio:
- EV/bet = win_chance/100 * (multiplier - 1) - (1 - win_chance/100)
- = win_chance/100 * multiplier - 1
- For 1% house edge at 2x: 0.495 * 2 - 1 = -0.01 = -1%

Kelly criterion:
- f* = (p * (b + 1) - 1) / b
- where p = win probability, b = odds received on the bet (b = multiplier - 1)
- f* = (p * multiplier - 1) / (multiplier - 1)

Number of bets before bust (worst case): balance / bet_amount

Probability of losing N times in a row: (1 - p)^N

Risk of ruin after N bets (fixed betting):
= sum of probabilities of hitting 0 balance
Simplified: if betting fixed amount until bust or target, risk = (loss_probability) ^ (balance/bet)

Actually, the simplified risk of ruin formula for fixed betting is:
R = ((1 - EV_edge) / (1 + EV_edge)) ^ (balance/bet)
where EV_edge is a bit complex...

Actually simpler approach for a gambler:
- If you bet a fixed amount each time and want to know chance of losing the entire bankroll:
- P(bust) = q^(n) where q = loss probability, n = number of bets to bust = balance/bet
- This is the probability of losing n times in a row from the start

For more accurate risk of ruin considering you might win some and lose some:
- Risk of ruin in fixed betting with p = win prob, q = 1-p, b = payout odds
- R = ((q/p)^(balance/bet) - (q/p)^T) / (1 - (q/p)^T) where T is target
- For infinite target: R = (q/p)^(balance/bet) when p > q
- For p < q (negative EV): R = 1 (eventually will bust)

Let me use the simpler formulas and present them clearly.

Actually, in gambling with negative EV, the risk of ruin approaches 100% as number of bets increases. So I should calculate:
- Probability of busting within N bets
- Number of bets until certain bust probability

Let me simplify and provide practical, useful calculations.

OK let me just build this now. I'll create a comprehensive single HTML file.

Let me think about the structure:

```
limbo-calculator/
├── index.html
└── README.md (optional)
```

The index.html will be a self-contained app with:
- CSS (dark theme, modern UI)
- HTML layout
- JavaScript (all calculations + charts using Chart.js CDN)

Let me write it now.

I think I'll do a really nice job on this. Let me create the file.

For the charts, I'll use Chart.js loaded from CDN. Let me plan the sections:

1. **Hero/Header** - Logo, title, tagline
2. **Input Panel** - All inputs in a clean layout
3. **Results Dashboard** - Stats cards showing key metrics
4. **Charts Section**:
   - Win Probability Curve (multiplier vs probability)
   - Risk of Ruin (bets vs bust probability)
   - Balance Simulation (Monte Carlo with N paths)
5. **Strategy Tools**:
   - Martingale recovery calculator
   - Kelly criterion
   - Expected growth calculator
6. **How It Works** section explaining the math
7. **Footer**

Let me write all of this now.

Actually, I want to be practical. Let me look at the existing project structure first.

Let me check what's in the ProbablyFair directory first.
</thinking>

**Tool Call: List the `ProbablyFair` directory's contents**
Status: Completed

ProbablyFair is empty.


## Assistant

<thinking>
The directory is empty. Let me create a comprehensive limbo calculator. I'll build it as a single HTML file with everything embedded. Let me make it really polished.

Let me plan the complete feature set:

**Core Calculator Math:**
- Win probability = (1 - house_edge/100) / multiplier * 100
- Loss probability = 100 - win probability
- Expected value per bet = win_prob * bet * (multiplier - 1) - loss_prob * bet
- EV ratio = win_prob/100 * multiplier - 1
- Kelly fraction = (win_prob/100 * multiplier - 1) / (multiplier - 1)
- Consecutive losses to bust = ceil(balance / bet)
- Risk of ruin (simple) = (loss_prob/100) ^ (balance/bet)
- Risk of ruin after N bets (more accurate with recovery)
- Paytable: chance to hit each multiplier

**Charts:**
1. Win Probability vs Multiplier curve
2. Risk of Ruin vs Number of Bets
3. Balance Simulation (Monte Carlo)
4. Probability Distribution of outcomes

**Strategy Tools:**
- Martingale: after loss, bet = prev_bet * multiplier/(multiplier-1) to recover
- Kelly optimal bet sizing

**Inputs:**
- Balance
- Bet Amount
- Payout Multiplier
- House Edge
- Number of Bets/Rolls (for simulation)

Let me code this all up now. I'll create a stunning single-page application.

One thing - since this is for "limbo" specifically, the key relationship is:
- You pick a multiplier
- The game generates a random number
- Crash point/hash is verified
- If crash point > some threshold, you win

Let me write the HTML file now.

Actually, I realize I should just go ahead and code this. Let me make it comprehensive and beautiful.

For the HTML file, I'll use:
- Chart.js from CDN for charts
- Google Fonts (Inter or similar)
- Font Awesome for icons
- Dark casino-style theme with neon accents

Let me write the complete code now. I'll make it a single self-contained file.

Given the complexity, let me think about what's most important to include and make it excellent:

1. Clean, professional dark UI with animations
2. All core limbo math
3. Multiple chart visualizations
4. Strategy tools
5. Simulation
6. Responsive

Let me write the code. I'll be thorough.

Actually, for deployment - I should mention options in a README or in the final output.

Let me create the file now.
</thinking>

**Tool Call: Read file `limbo-calculator\index.html`**
Status: Failed

```json
{
  "Text": "ProbablyFair/limbo-calculator/index.html not found"
}
```

## Assistant

<thinking>
The directory and file don't exist yet. Let me create the limbo calculator as a single HTML file with comprehensive features.

Let me design and build this now. I'll write a complete, polished single-page application.
</thinking>

**Tool Call: List the `ProbablyFair` directory's contents**
Status: Completed

ProbablyFair is empty.


## Assistant

<thinking>
The directory exists but is empty. Let me create the limbo calculator as a polished single HTML file. I'll create the directory structure and the file.

Let me code this comprehensively.
</thinking>

**Tool Call: Build Limbo Calculator**
Status: Completed

The file is complete and clean — 1,085 lines, ~51KB. Here's a summary of what was created:

---

## `ProbablyFair/limbo-calculator/index.html`

A comprehensive, self-contained single-file Limbo gambling calculator application.

### Design
- **Dark casino theme**: Black background (`#0a0a0a`), gold/amber accent (`#f0b429`), neon green for positive values, red for negative
- **Glassmorphism cards**: `backdrop-filter: blur(12px)`, subtle glow effects, animated fade-in on load
- **Inter font** via Google Fonts, **Font Awesome 6** for icons
- **Fully responsive**: Mobile-first with three breakpoints (480px, 768px, 900px+)

### Input Section
5 real-time inputs: Balance, Bet Amount, Payout Multiplier, House Edge %, Number of Bets — all update on every keystroke via `input` event listeners.

### 10 Core Stat Cards (live-updating)
1. Win Probability % — `(1 - h/100) / m * 100`
2. Loss Probability % — `100 - winProb`
3. House Edge Cut
4. EV per Bet — formatted in dollars
5. EV Ratio — equals `-houseEdge/100` by construction
6. EV per 1,000 Bets
7. Max Consecutive Losses to Bust — `Math.ceil(balance / bet)`
8. Risk of Instant Bust — `(lossProb)^(consecutiveToBust)`
9. Kelly Optimal Bet % — clamped to 0 for negative-EV games
10. Probability of Being Profitable after N bets — uses normal CDF approximation

Each card has a color-coded left border, icon, label, value, mini progress bar, and subtitle.

### 3 Charts (Chart.js v4.4.1 via CDN)
- **Win Probability vs Multiplier**: 0-100x range with house edge reference line
- **Risk of Ruin Curve**: Cumulative bust probability over 1-500 bets
- **Balance Simulation (Monte Carlo)**: 5 random paths + expected value line, regenerates on input change

All chart redraws are debounced at 250ms to prevent flicker.

### Strategy Section
- **Martingale Recovery**: Configurable loss count (1-10), shows required bet, cumulative loss, recovery profit, feasibility check, and full progression table
- **Expected Growth Simulation**: Expected balance, P(profitable), most likely outcome, standard deviation, plus contextual summary

### How It Works (Accordion)
6 collapsible sections explaining: What Is Limbo, Win Probability & Multiplier, House Edge, Risk of Ruin, Kelly Criterion, and Martingale/Betting Systems — all with math blocks.

### Footer
Educational disclaimer, GitHub link, scroll-to-top button.

## Assistant

<thinking>
The agent has created the file. Let me verify it exists and check it out.
</thinking>

**Tool Call: Read file `limbo-calculator\index.html` (lines 1-50)**
Status: Completed

```ProbablyFair/limbo-calculator/index.html
     1	<!DOCTYPE html>
     2	<html lang="en">
     3	<head>
     4	  <meta charset="UTF-8">
     5	  <meta name="viewport" content="width=device-width, initial-scale=1.0">
     6	  <title>Limbo Gambling Calculator</title>
     7	  <meta name="description" content="A comprehensive Limbo gambling calculator - analyze win probability, expected value, risk of ruin, and more.">
     8	  <link rel="preconnect" href="https://fonts.googleapis.com">
     9	  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    10	  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    11	  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" crossorigin="anonymous">
    12	  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js" defer></script>
    13	  <style>
    14	    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    15	    html { font-size: 16px; scroll-behavior: smooth; }
    16	    body {
    17	      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    18	      background: #0a0a0a;
    19	      color: #e8e8e8;
    20	      min-height: 100vh;
    21	      line-height: 1.6;
    22	      -webkit-font-smoothing: antialiased;
    23	    }
    24	    ::-webkit-scrollbar { width: 8px; }
    25	    ::-webkit-scrollbar-track { background: #111; }
    26	    ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
    27	    ::-webkit-scrollbar-thumb:hover { background: #555; }
    28	    :root {
    29	      --bg-primary: #0a0a0a;
    30	      --bg-secondary: #111111;
    31	      --bg-card: rgba(255, 255, 255, 0.04);
    32	      --bg-card-hover: rgba(255, 255, 255, 0.07);
    33	      --glass-border: rgba(255, 255, 255, 0.08);
    34	      --glass-border-hover: rgba(255, 255, 255, 0.15);
    35	      --text-primary: #f0f0f0;
    36	      --text-secondary: #8a8a8a;
    37	      --text-muted: #5a5a5a;
    38	      --accent: #f0b429;
    39	      --accent-light: #f7d669;
    40	      --accent-dark: #c7951a;
    41	      --accent-glow: rgba(240, 180, 41, 0.25);
    42	      --green: #22c55e;
    43	      --green-glow: rgba(34, 197, 94, 0.2);
    44	      --red: #ef4444;
    45	      --red-glow: rgba(239, 68, 68, 0.2);
    46	      --blue: #3b82f6;
    47	      --max-width: 1200px;
    48	      --radius: 14px;
    49	      --radius-sm: 8px;
    50	      --shadow: 0 4px 24px rgba(0, 0, 0, 0.4);

```


## Assistant

<thinking>
The file looks great so far. Let me check the rest of it to make sure everything is correct and complete. Let me look at the key sections - the calculations, charts, and layout.
</thinking>

**Tool Call: Read file `limbo-calculator\index.html` (lines 50-200)**
Status: Completed

```ProbablyFair/limbo-calculator/index.html
    50	      --shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
    51	      --transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    52	    }
    53	    .container { max-width: var(--max-width); margin: 0 auto; padding: 0 20px; }
    54	    .text-accent { color: var(--accent); }
    55	    .text-green { color: var(--green); }
    56	    .text-red { color: var(--red); }
    57	    .text-muted { color: var(--text-muted); }
    58	    .text-secondary { color: var(--text-secondary); }
    59	    header {
    60	      padding: 48px 0 32px;
    61	      text-align: center;
    62	      position: relative;
    63	      overflow: hidden;
    64	    }
    65	    header::before {
    66	      content: '';
    67	      position: absolute;
    68	      top: -50%;
    69	      left: 50%;
    70	      transform: translateX(-50%);
    71	      width: 600px;
    72	      height: 600px;
    73	      background: radial-gradient(circle, rgba(240,180,41,0.06) 0%, transparent 70%);
    74	      pointer-events: none;
    75	    }
    76	    header h1 {
    77	      font-size: clamp(1.75rem, 5vw, 2.75rem);
    78	      font-weight: 800;
    79	      letter-spacing: -0.02em;
    80	      color: #fff;
    81	      position: relative;
    82	    }
    83	    header h1 i { color: var(--accent); margin-right: 12px; }
    84	    header p { color: var(--text-secondary); font-size: 1rem; margin-top: 8px; }
    85	    .section-header {
    86	      display: flex;
    87	      align-items: center;
    88	      gap: 12px;
    89	      margin-bottom: 24px;
    90	      padding-bottom: 12px;
    91	      border-bottom: 1px solid var(--glass-border);
    92	    }
    93	    .section-header i {
    94	      font-size: 1.4rem;
    95	      color: var(--accent);
    96	      width: 36px;
    97	      height: 36px;
    98	      display: flex;
    99	      align-items: center;
   100	      justify-content: center;
   101	      background: var(--accent-glow);
   102	      border-radius: var(--radius-sm);
   103	    }
   104	    .section-header h2 { font-size: 1.25rem; font-weight: 700; color: #fff; }
   105	    .section-header span { font-size: 0.8rem; color: var(--text-muted); margin-left: auto; }
   106	    .card {
   107	      background: var(--bg-card);
   108	      border: 1px solid var(--glass-border);
   109	      border-radius: var(--radius);
   110	      padding: 24px;
   111	      backdrop-filter: blur(12px);
   112	      -webkit-backdrop-filter: blur(12px);
   113	      box-shadow: var(--shadow);
   114	      transition: border-color var(--transition), background var(--transition);
   115	    }
   116	    .card:hover { border-color: var(--glass-border-hover); }
   117	    .card-glow {
   118	      border-color: rgba(240, 180, 41, 0.15);
   119	      box-shadow: 0 4px 24px rgba(0,0,0,0.4), 0 0 40px rgba(240,180,41,0.04);
   120	    }
   121	    .card-glow:hover {
   122	      border-color: rgba(240, 180, 41, 0.3);
   123	      box-shadow: 0 4px 32px rgba(0,0,0,0.5), 0 0 60px rgba(240,180,41,0.08);
   124	    }
   125	    .input-grid {
   126	      display: grid;
   127	      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
   128	      gap: 16px;
   129	    }
   130	    .input-group { display: flex; flex-direction: column; gap: 6px; }
   131	    .input-group label {
   132	      font-size: 0.82rem;
   133	      font-weight: 600;
   134	      color: var(--text-secondary);
   135	      text-transform: uppercase;
   136	      letter-spacing: 0.04em;
   137	      display: flex;
   138	      align-items: center;
   139	      gap: 6px;
   140	    }
   141	    .input-group label i { font-size: 0.75rem; color: var(--accent); width: 16px; text-align: center; }
   142	    .input-wrapper { position: relative; display: flex; align-items: center; }
   143	    .input-wrapper .prefix {
   144	      position: absolute;
   145	      left: 14px;
   146	      color: var(--text-muted);
   147	      font-weight: 500;
   148	      font-size: 0.9rem;
   149	      pointer-events: none;
   150	    }
   151	    .input-wrapper .suffix {
   152	      position: absolute;
   153	      right: 14px;
   154	      color: var(--text-muted);
   155	      font-weight: 500;
   156	      font-size: 0.85rem;
   157	      pointer-events: none;
   158	    }
   159	    .input-wrapper input {
   160	      width: 100%;
   161	      padding: 12px 14px;
   162	      background: rgba(0,0,0,0.4);
   163	      border: 1px solid var(--glass-border);
   164	      border-radius: var(--radius-sm);
   165	      color: #fff;
   166	      font-family: inherit;
   167	      font-size: 0.95rem;
   168	      font-weight: 500;
   169	      transition: border-color var(--transition), box-shadow var(--transition);
   170	      outline: none;
   171	    }
   172	    .input-wrapper input:focus {
   173	      border-color: var(--accent);
   174	      box-shadow: 0 0 0 3px var(--accent-glow);
   175	    }
   176	    .input-wrapper input:hover { border-color: var(--glass-border-hover); }
   177	    .input-wrapper input[type="number"] { -moz-appearance: textfield; }
   178	    .input-wrapper input[type="number"]::-webkit-outer-spin-button,
   179	    .input-wrapper input[type="number"]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
   180	    .input-wrapper.has-prefix input { padding-left: 28px; }
   181	    .input-wrapper.has-suffix input { padding-right: 36px; }
   182	    .stats-grid {
   183	      display: grid;
   184	      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
   185	      gap: 14px;
   186	      margin-top: 4px;
   187	    }
   188	    .stat-card {
   189	      background: var(--bg-card);
   190	      border: 1px solid var(--glass-border);
   191	      border-radius: var(--radius-sm);
   192	      padding: 16px 18px;
   193	      transition: all var(--transition);
   194	      position: relative;
   195	      overflow: hidden;
   196	    }
   197	    .stat-card::before {
   198	      content: '';
   199	      position: absolute;
   200	      top: 0;

```


## Assistant

<thinking>
Let me continue reading the file to see the rest.
</thinking>

**Tool Call: Read file `limbo-calculator\index.html` (lines 200-400)**
Status: Completed

```ProbablyFair/limbo-calculator/index.html
   200	      top: 0;
   201	      left: 0;
   202	      width: 3px;
   203	      height: 100%;
   204	      transition: opacity var(--transition);
   205	      opacity: 0.6;
   206	    }
   207	    .stat-card:hover { background: var(--bg-card-hover); }
   208	    .stat-card.stat-neutral::before { background: var(--accent); }
   209	    .stat-card.stat-positive::before { background: var(--green); }
   210	    .stat-card.stat-negative::before { background: var(--red); }
   211	    .stat-card .stat-header {
   212	      display: flex;
   213	      align-items: center;
   214	      justify-content: space-between;
   215	      margin-bottom: 8px;
   216	    }
   217	    .stat-card .stat-header i { font-size: 1rem; opacity: 0.7; }
   218	    .stat-card.stat-neutral .stat-header i { color: var(--accent); }
   219	    .stat-card.stat-positive .stat-header i { color: var(--green); }
   220	    .stat-card.stat-negative .stat-header i { color: var(--red); }
   221	    .stat-card .stat-label {
   222	      font-size: 0.72rem;
   223	      font-weight: 600;
   224	      text-transform: uppercase;
   225	      letter-spacing: 0.05em;
   226	      color: var(--text-secondary);
   227	    }
   228	    .stat-card .stat-value {
   229	      font-size: 1.35rem;
   230	      font-weight: 700;
   231	      letter-spacing: -0.01em;
   232	      margin-bottom: 6px;
   233	    }
   234	    .stat-card.stat-neutral .stat-value { color: var(--accent); }
   235	    .stat-card.stat-positive .stat-value { color: var(--green); }
   236	    .stat-card.stat-negative .stat-value { color: var(--red); }
   237	    .stat-card .stat-minibar {
   238	      height: 3px;
   239	      border-radius: 2px;
   240	      background: rgba(255,255,255,0.06);
   241	      overflow: hidden;
   242	      margin-top: 4px;
   243	    }
   244	    .stat-card .stat-minibar .stat-minibar-fill {
   245	      height: 100%;
   246	      border-radius: 2px;
   247	      transition: width 0.4s ease;
   248	    }
   249	    .stat-card.stat-neutral .stat-minibar-fill { background: var(--accent); }
   250	    .stat-card.stat-positive .stat-minibar-fill { background: var(--green); }
   251	    .stat-card.stat-negative .stat-minibar-fill { background: var(--red); }
   252	    .stat-card .stat-sub { font-size: 0.72rem; color: var(--text-muted); margin-top: 2px; }
   253	    .chart-grid { display: flex; flex-direction: column; gap: 28px; }
   254	    .chart-card {
   255	      background: var(--bg-card);
   256	      border: 1px solid var(--glass-border);
   257	      border-radius: var(--radius);
   258	      padding: 20px;
   259	      backdrop-filter: blur(12px);
   260	      -webkit-backdrop-filter: blur(12px);
   261	    }
   262	    .chart-card h3 {
   263	      font-size: 0.95rem;
   264	      font-weight: 600;
   265	      color: var(--text-secondary);
   266	      margin-bottom: 16px;
   267	      display: flex;
   268	      align-items: center;
   269	      gap: 8px;
   270	    }
   271	    .chart-card h3 i { color: var(--accent); }
   272	    .chart-card .chart-container { position: relative; height: 300px; max-height: 300px; }
   273	    .chart-card .chart-container canvas { max-height: 300px; }
   274	    .strategy-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
   275	    @media (max-width: 900px) { .strategy-grid { grid-template-columns: 1fr; } }
   276	    .martingale-table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 0.88rem; }
   277	    .martingale-table th {
   278	      text-align: left;
   279	      font-size: 0.7rem;
   280	      text-transform: uppercase;
   281	      letter-spacing: 0.04em;
   282	      color: var(--text-muted);
   283	      padding: 8px 6px 4px;
   284	      border-bottom: 1px solid var(--glass-border);
   285	      font-weight: 600;
   286	    }
   287	    .martingale-table td {
   288	      padding: 8px 6px;
   289	      border-bottom: 1px solid rgba(255,255,255,0.03);
   290	      font-weight: 500;
   291	    }
   292	    .martingale-table tr:last-child td { border-bottom: none; }
   293	    .martingale-table .loss-count { color: var(--text-secondary); }
   294	    .martingale-table .bet-amount { color: var(--accent); }
   295	    .martingale-table .total-loss { color: var(--red); }
   296	    .martingale-table .recovery-profit { color: var(--green); }
   297	    .growth-result { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
   298	    .growth-item {
   299	      background: rgba(0,0,0,0.3);
   300	      border-radius: var(--radius-sm);
   301	      padding: 14px 16px;
   302	      border: 1px solid var(--glass-border);
   303	    }
   304	    .growth-item .growth-label {
   305	      font-size: 0.7rem;
   306	      text-transform: uppercase;
   307	      letter-spacing: 0.04em;
   308	      color: var(--text-muted);
   309	      font-weight: 600;
   310	    }
   311	    .growth-item .growth-value { font-size: 1.15rem; font-weight: 700; margin-top: 4px; }
   312	    .martingale-controls {
   313	      display: flex;
   314	      align-items: center;
   315	      gap: 16px;
   316	      flex-wrap: wrap;
   317	      margin-bottom: 4px;
   318	    }
   319	    .martingale-controls label { font-size: 0.82rem; color: var(--text-secondary); font-weight: 500; }
   320	    .martingale-controls input {
   321	      width: 80px;
   322	      padding: 8px 10px;
   323	      background: rgba(0,0,0,0.4);
   324	      border: 1px solid var(--glass-border);
   325	      border-radius: var(--radius-sm);
   326	      color: #fff;
   327	      font-family: inherit;
   328	      font-size: 0.9rem;
   329	      text-align: center;
   330	      outline: none;
   331	      transition: border-color var(--transition);
   332	    }
   333	    .martingale-controls input:focus {
   334	      border-color: var(--accent);
   335	      box-shadow: 0 0 0 2px var(--accent-glow);
   336	    }
   337	    .martingale-feasible { color: var(--green); }
   338	    .martingale-infeasible { color: var(--red); }
   339	    .martingale-summary {
   340	      display: flex;
   341	      gap: 20px;
   342	      flex-wrap: wrap;
   343	      margin-top: 12px;
   344	      padding: 12px 16px;
   345	      background: rgba(0,0,0,0.3);
   346	      border-radius: var(--radius-sm);
   347	    }
   348	    .martingale-summary > div { display: flex; flex-direction: column; }
   349	    .martingale-summary .ms-label {
   350	      font-size: 0.7rem;
   351	      text-transform: uppercase;
   352	      letter-spacing: 0.04em;
   353	      color: var(--text-muted);
   354	      font-weight: 600;
   355	    }
   356	    .martingale-summary .ms-value { font-size: 1.05rem; font-weight: 700; }
   357	    .accordion { display: flex; flex-direction: column; gap: 8px; }
   358	    .accordion-item {
   359	      background: var(--bg-card);
   360	      border: 1px solid var(--glass-border);
   361	      border-radius: var(--radius-sm);
   362	      overflow: hidden;
   363	      transition: border-color var(--transition);
   364	    }
   365	    .accordion-item:hover { border-color: var(--glass-border-hover); }
   366	    .accordion-header {
   367	      display: flex;
   368	      align-items: center;
   369	      justify-content: space-between;
   370	      padding: 16px 18px;
   371	      cursor: pointer;
   372	      user-select: none;
   373	      transition: background var(--transition);
   374	    }
   375	    .accordion-header:hover { background: var(--bg-card-hover); }
   376	    .accordion-header h3 {
   377	      font-size: 0.95rem;
   378	      font-weight: 600;
   379	      display: flex;
   380	      align-items: center;
   381	      gap: 10px;
   382	    }
   383	    .accordion-header h3 i { color: var(--accent); width: 18px; text-align: center; }
   384	    .accordion-header .accordion-icon {
   385	      color: var(--text-muted);
   386	      transition: transform var(--transition);
   387	      font-size: 0.8rem;
   388	    }
   389	    .accordion-item.open .accordion-icon { transform: rotate(180deg); }
   390	    .accordion-body {
   391	      max-height: 0;
   392	      overflow: hidden;
   393	      transition: max-height 0.35s ease, padding 0.35s ease;
   394	    }
   395	    .accordion-item.open .accordion-body { max-height: 600px; padding: 0 18px 18px; }
   396	    .accordion-body p { color: var(--text-secondary); font-size: 0.9rem; line-height: 1.7; margin-bottom: 10px; }
   397	    .accordion-body p:last-child { margin-bottom: 0; }
   398	    .accordion-body .math-block {
   399	      background: rgba(0,0,0,0.4);
   400	      border: 1px solid var(--glass-border);

```


## Assistant

<thinking>
Let me continue reading the rest of the file to see the HTML structure and JavaScript.
</thinking>

**Tool Call: Read file `limbo-calculator\index.html` (lines 400-600)**
Status: Completed

```ProbablyFair/limbo-calculator/index.html
   400	      border: 1px solid var(--glass-border);
   401	      border-radius: var(--radius-sm);
   402	      padding: 12px 16px;
   403	      font-family: 'Inter', monospace;
   404	      font-size: 0.85rem;
   405	      color: var(--accent-light);
   406	      margin: 12px 0;
   407	      overflow-x: auto;
   408	    }
   409	    .accordion-body ul { color: var(--text-secondary); font-size: 0.9rem; padding-left: 20px; margin: 8px 0; line-height: 1.7; }
   410	    footer {
   411	      margin-top: 60px;
   412	      padding: 32px 0 40px;
   413	      border-top: 1px solid var(--glass-border);
   414	      text-align: center;
   415	    }
   416	    footer p { color: var(--text-muted); font-size: 0.82rem; line-height: 1.8; }
   417	    footer .footer-link { color: var(--accent); text-decoration: none; font-weight: 500; transition: color var(--transition); }
   418	    footer .footer-link:hover { color: var(--accent-light); }
   419	    footer .footer-icons { margin-top: 12px; }
   420	    footer .footer-icons a { color: var(--text-muted); margin: 0 10px; font-size: 1.2rem; transition: color var(--transition); }
   421	    footer .footer-icons a:hover { color: var(--accent); }
   422	    @media (max-width: 768px) {
   423	      .container { padding: 0 14px; }
   424	      .input-grid { grid-template-columns: 1fr 1fr; }
   425	      .stats-grid { grid-template-columns: 1fr 1fr; }
   426	      .chart-card .chart-container { height: 240px; max-height: 240px; }
   427	      .growth-result { grid-template-columns: 1fr; }
   428	      header { padding: 32px 0 20px; }
   429	      .martingale-table { font-size: 0.8rem; }
   430	    }
   431	    @media (max-width: 480px) {
   432	      .input-grid { grid-template-columns: 1fr; }
   433	      .stats-grid { grid-template-columns: 1fr; }
   434	      .stat-card .stat-value { font-size: 1.15rem; }
   435	      header h1 { font-size: 1.4rem; }
   436	      .card { padding: 16px; }
   437	      .chart-card { padding: 14px; }
   438	    }
   439	    @keyframes fadeInUp {
   440	      from { opacity: 0; transform: translateY(12px); }
   441	      to { opacity: 1; transform: translateY(0); }
   442	    }
   443	    .card { animation: fadeInUp 0.35s ease both; }
   444	    .stats-grid .stat-card:nth-child(1) { animation-delay: 0.02s; }
   445	    .stats-grid .stat-card:nth-child(2) { animation-delay: 0.04s; }
   446	    .stats-grid .stat-card:nth-child(3) { animation-delay: 0.06s; }
   447	    .stats-grid .stat-card:nth-child(4) { animation-delay: 0.08s; }
   448	    .stats-grid .stat-card:nth-child(5) { animation-delay: 0.10s; }
   449	    .stats-grid .stat-card:nth-child(6) { animation-delay: 0.12s; }
   450	    .stats-grid .stat-card:nth-child(7) { animation-delay: 0.14s; }
   451	    .stats-grid .stat-card:nth-child(8) { animation-delay: 0.16s; }
   452	    .stats-grid .stat-card:nth-child(9) { animation-delay: 0.18s; }
   453	    .stats-grid .stat-card:nth-child(10) { animation-delay: 0.20s; }
   454	    .mt-8 { margin-top: 8px; }
   455	    .mt-16 { margin-top: 16px; }
   456	    .mt-24 { margin-top: 24px; }
   457	    .mt-32 { margin-top: 32px; }
   458	    .mb-16 { margin-bottom: 16px; }
   459	  </style>
   460	</head>
   461	<body>
   462	  <header>
   463	    <div class="container">
   464	      <h1><i class="fa-solid fa-dice"></i>Limbo Gambling Calculator</h1>
   465	      <p>Analyze probabilities, expected value, risk of ruin and strategy for multiplier-based games</p>
   466	    </div>
   467	  </header>
   468	  <main class="container">
   469	    <section class="card card-glow" id="input-section">
   470	      <div class="section-header">
   471	        <i class="fa-solid fa-sliders"></i>
   472	        <h2>Parameters</h2>
   473	        <span>Live calculation on every change</span>
   474	      </div>
   475	      <div class="input-grid">
   476	        <div class="input-group">
   477	          <label><i class="fa-solid fa-wallet"></i> Balance ($)</label>
   478	          <div class="input-wrapper has-prefix">
   479	            <span class="prefix">$</span>
   480	            <input type="number" id="balance" value="1000" min="1" step="1">
   481	          </div>
   482	        </div>
   483	        <div class="input-group">
   484	          <label><i class="fa-solid fa-coins"></i> Bet Amount ($)</label>
   485	          <div class="input-wrapper has-prefix">
   486	            <span class="prefix">$</span>
   487	            <input type="number" id="bet" value="10" min="0.01" step="0.5">
   488	          </div>
   489	        </div>
   490	        <div class="input-group">
   491	          <label><i class="fa-solid fa-arrow-up-wide-short"></i> Payout Multiplier (x)</label>
   492	          <div class="input-wrapper has-suffix">
   493	            <input type="number" id="multiplier" value="2.00" min="1.01" step="0.01">
   494	            <span class="suffix">x</span>
   495	          </div>
   496	        </div>
   497	        <div class="input-group">
   498	          <label><i class="fa-solid fa-percentage"></i> House Edge (%)</label>
   499	          <div class="input-wrapper has-suffix">
   500	            <input type="number" id="houseEdge" value="1.00" min="0" step="0.01">
   501	            <span class="suffix">%</span>
   502	          </div>
   503	        </div>
   504	        <div class="input-group">
   505	          <label><i class="fa-solid fa-repeat"></i> Number of Bets</label>
   506	          <div class="input-wrapper">
   507	            <input type="number" id="numBets" value="100" min="1" step="1">
   508	          </div>
   509	        </div>
   510	      </div>
   511	    </section>
   512	    <section class="mt-32">
   513	      <div class="section-header">
   514	        <i class="fa-solid fa-chart-pie"></i>
   515	        <h2>Core Calculations</h2>
   516	        <span>Real-time results</span>
   517	      </div>
   518	      <div class="stats-grid" id="statsGrid"></div>
   519	    </section>
   520	    <section class="mt-32">
   521	      <div class="section-header">
   522	        <i class="fa-solid fa-chart-line"></i>
   523	        <h2>Visualizations</h2>
   524	        <span>Interactive charts</span>
   525	      </div>
   526	      <div class="chart-grid">
   527	        <div class="chart-card">
   528	          <h3><i class="fa-solid fa-bullseye"></i> Win Probability vs Multiplier</h3>
   529	          <div class="chart-container">
   530	            <canvas id="chartWinProb"></canvas>
   531	          </div>
   532	        </div>
   533	        <div class="chart-card">
   534	          <h3><i class="fa-solid fa-skull"></i> Risk of Ruin Curve</h3>
   535	          <div class="chart-container">
   536	            <canvas id="chartRiskOfRuin"></canvas>
   537	          </div>
   538	        </div>
   539	        <div class="chart-card">
   540	          <h3><i class="fa-solid fa-wave-square"></i> Balance Simulation (Monte Carlo)</h3>
   541	          <div class="chart-container">
   542	            <canvas id="chartSimulation"></canvas>
   543	          </div>
   544	        </div</p>>
   545	      </div>
   546	    </section>
   547	    <section class="mt-32">
   548	      <div class="section-header">
   549	        <i class="fa-solid fa-chess"></i>
   550	        <h2>Strategy and Analysis</h2>
   551	        <span>Advanced metrics</span>
   552	      </div>
   553	      <div class="strategy-grid">
   554	        <div class="card" id="martingale-card">
   555	          <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
   556	            <i class="fa-solid fa-arrow-trend-up" style="color:var(--accent);font-size:1.1rem;"></i>
   557	            <h3 style="font-size:1rem;font-weight:600;">Martingale Recovery</h3>
   558	          </div>
   559	          <div class="martingale-controls">
   560	            <label for="martingaleLosses">Recover from</label>
   561	            <input type="number" id="martingaleLosses" value="2" min="1" max="10" step="1">
   562	            <label style="color:var(--text-muted);">consecutive losses</label>
   563	          </div>
   564	          <div class="martingale-summary" id="martingaleSummary">
   565	            <div><span class="ms-label">Required Bet</span><span class="ms-value text-accent" id="martingaleBet">-</span></div>
   566	            <div><span class="ms-label">Total Loss So Far</span><span class="ms-value text-red" id="martingaleTotalLoss">-</span></div>
   567	            <div><span class="ms-label">Recovery Profit</span><span class="ms-value text-green" id="martingaleProfit">-</span></div>
   568	            <div><span class="ms-label">Feasible?</span><span class="ms-value" id="martingaleFeasible">-</span></div>
   569	          </div>
   570	          <table class="martingale-table">
   571	            <thead>
   572	              <tr><th># Loss</th><th>Bet Amount</th><th>Cumulative Loss</th><th>Net on Win</th></tr>
   573	            </thead>
   574	            <tbody id="martingaleTableBody"></tbody>
   575	          </table>
   576	        </div>
   577	        <div class="card" id="growth-card">
   578	         <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
   579	            <i class="fa-solid fa-chart-bar" style="color:var(--accent);font-size:1.1rem;"></i>
   580	            <h3 style="font-size:1rem;font-weight:600;">Expected Growth Simulation</h3>
   581	          </div>
   582	          <p style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:10px;">
   583	            Projected outcomes after <span id="growthBetCount" style="color:var(--accent);font-weight:600;">100</span> bets
   584	          </p>
   585	          <div class="growth-result" id="growthResult">
   586	            <div class="growth-item"><span class="growth-label">Expected Balance</span><span class="growth-value text-accent" id="growthBalance">-</span></div>
   587	            <div class="growth-item"><span class="growth-label">Probability Profitable</span><span class="growth-value" id="growthProfitable">-</span></div>
   588	            <div class="growth-item"><span class="growth-label">Most Likely Outcome</span><span class="growth-value" id="growthOutcome">-</span></div>
   589	            <div class="growth-item"><span class="growth-label">Standard Deviation</span><span class="growth-value text-secondary" id="growthStdDev">-</span></div>
   590	          </div>
   591	          <div style="margin-top:14px;padding:12px 14px;background:rgba(0,0,0,0.3);border-radius:8px;border:1px solid var(--glass-border);">
   592	            <p style="color:var(--text-muted);font-size:0.8rem;margin-bottom:4px;">After <span id="growthSubN">100</span> bets, your EV is <span id="growthSubEV" style="color:var(--red);">-</span>.</p>
   593	            <p style="color:var(--text-muted);font-size:0.8rem;">About 68% of outcomes fall within +/- 1 sigma (<span id="growthSubSigma">-</span>).</p>
   594	          </div>
   595	        </div>
   596	      </div>
   597	    </section>
   598	    <section class="mt-32">
   599	      <div class="section-header">
   600	        <i class="fa-solid fa-circle-info"></i>

```


## Assistant

<thinking>
Good, let me see the rest of the HTML and then the JavaScript section.
</thinking>

**Tool Call: Read file `limbo-calculator\index.html` (lines 600-800)**
Status: Completed

```ProbablyFair/limbo-calculator/index.html
   600	        <i class="fa-solid fa-circle-info"></i>
   601	        <h2>How It Works</h2>
   602	        <span>The math explained</span>
   603	      </div>
   604	      <div class="accordion" id="accordion">
   605	        <div class="accordion-item open">
   606	          <div class="accordion-header" onclick="toggleAccordion(this)">
   607	            <h3><i class="fa-solid fa-question-circle"></i> What Is Limbo?</h3>
   608	            <i class="fa-solid fa-chevron-down accordion-icon"></i>
   609	          </div>
   610	          <div class="accordion-body">
   611	            <p>Limbo is a casino game where you set a target payout multiplier (e.g. 2x, 10x, 50x) and the game generates a random number. If that number is below a threshold determined by your multiplier and the house edge, you win -- otherwise, you lose your bet.</p>
   612	            <p>The higher the multiplier you choose, the lower your probability of winning, but the larger the payout if you do win. It is a direct trade-off between risk and reward.</p>
   613	          </div>
   614	        </div>
   615	        <div class="accordion-item">
   616	          <div class="accordion-header" onclick="toggleAccordion(this)">
   617	            <h3><i class="fa-solid fa-calculator"></i> Win Probability and Multiplier</h3>
   618	            <i class="fa-solid fa-chevron-down accordion-icon"></i>
   619	          </div>
   620	          <div class="accordion-body">
   621	            <p>In a fair game (0% house edge), the win probability for a multiplier m is simply:</p>
   622	            <div class="math-block">P(win) = 1 / m</div>
   623	            <p>For example, at 2x you would have a 50% chance. With a house edge h, the casino takes a cut, reducing your odds:</p>
   624	            <div class="math-block">P(win) = (1 - h/100) / m</div>
   625	            <p>So at 2x with a 1% house edge, your true win probability is (1 - 0.01) / 2 = 49.5% -- not 50%. The house edge compounds further at higher multipliers.</p>
   626	          </div>
   627	        </div>
   628	        <div class="accordion-item">
   629	          <div class="accordion-header" onclick="toggleAccordion(this)">
   630	            <h3><i class="fa-solid fa-scale-balanced"></i> House Edge Explained</h3>
   631	            <i class="fa-solid fa-chevron-down accordion-icon"></i>
   632	          </div>
   633	          <div class="accordion-body">
   634	            <p>The house edge is the mathematical advantage the casino has over you on every bet. It is the percentage of each wager the casino expects to keep on average over the long run.</p>
   635	            <p>In the limbo model, a 1% house edge means your expected return is 99% of your bet:</p>
   636	            <div class="math-block">EV per bet = -bet x (house edge / 100)</div>
   637	            <p>At $10 per bet with 1% house edge, your expected loss per bet is just $0.10. But over thousands of bets, this adds up -- the house edge grinds your bankroll down steadily.</p>
   638	            <p>This is why no betting system or strategy can overcome a negative expectation game in the long run.</p>
   639	          </div>
   640	        </div>
   641	        <div class="accordion-item">
   642	          <div class="accordion-header" onclick="toggleAccordion(this)">
   643	            <h3><i class="fa-solid fa-triangle-exclamation"></i> Risk of Ruin</h3>
   644	            <i class="fa-solid fa-chevron-down accordion-icon"></i>
   645	          </div>
   646	          <div class="accordion-body">
   647	            <p>Risk of ruin measures the probability that you will lose your entire bankroll before you stop playing. It is one of the most important concepts in gambling mathematics.</p>
   648	            <p>If you have a balance of $1,000 and bet $10 each round, you need k = 100 consecutive losses to bust. The probability of this happening in a single attempt is:</p>
   649	            <div class="math-block">P(instant bust) = (loss probability)^k</div>
   650	            <p>Even if this seems small, the risk grows the more bets you place. After N bets, the cumulative probability of experiencing a run of k consecutive losses somewhere within those N bets is captured by the Risk of Ruin Curve. The longer you play, the more likely you are to eventually hit a devastating losing streak.</p>
   651	          </div>
   652	        </div>
   653	        <div class="accordion-item">
   654	          <div class="accordion-header" onclick="toggleAccordion(this)">
   655	            <h3><i class="fa-solid fa-brain"></i> Kelly Criterion</h3>
   656	            <i class="fa-solid fa-chevron-down accordion-icon"></i>
   657	          </div>
   658	          <div class="accordion-body">
   659	            <p>The Kelly criterion is a mathematical formula that determines the optimal fraction of your bankroll to bet on a positive-expectation wager for maximizing long-term growth.</p>
   660	            <p>For a bet with win probability p and payout multiplier m:</p>
   661	            <div class="math-block">f* = (p x m - 1) / (m - 1)</div>
   662	            <p>In any casino game with a built-in house edge, your expected value is negative, so the Kelly fraction is negative -- meaning the mathematically optimal bet is $0. The Kelly criterion simply confirms what the math already tells us: you cannot systematically profit from negative-expectation games.</p>
   663	            <p>Kelly is most useful for positive-expectation scenarios (sports betting with better odds, poker, or investment decisions). In a casino limbo game, it serves as a cautionary tool.</p>
   664	          </div>
   665	        </div>
   666	        <div class="accordion-item">
   667	          <div class="accordion-header" onclick="toggleAccordion(this)">
   668	            <h3><i class="fa-solid fa-arrows-rotate"></i> Martingale and Betting Systems</h3>
   669	            <i class="fa-solid fa-chevron-down accordion-icon"></i>
   670	          </div>
   671	          <div class="accordion-body">
   672	            <p>The Martingale system involves increasing your bet after each loss so that a single win recovers all previous losses plus a small profit.</p>
   673	            <p>For a limbo game with multiplier m, the required bet after n consecutive losses is:</p>
   674	            <div class="math-block">bet(n) = initial_bet x (m / (m - 1))^n</div>
   675	            <p>While this seems promising, Martingale has critical flaws:</p>
   676	            <ul>
   677	              <li>Bets grow exponentially -- after just 10 losses at 2x, your bet is 1,024x the starting amount</li>
   678	              <li>Table limits or insufficient balance will stop the progression</li>
   679	              <li>A long losing streak can wipe out your entire bankroll</li>
   680	              <li>Even with infinite wealth, the house edge ensures negative expected value</li>
   681	            </ul>
   682	            <p>No betting system can overcome a negative-expectation game. Systems just change the distribution of outcomes (frequent small wins vs. rare large losses) without changing the expected value.</p>
   683	          </div>
   684	        </div>
   685	      </div>
   686	    </section>
   687	  </main>
   688	  <footer>
   689	    <div class="container">
   690	      <p>
   691	        <i class="fa-solid fa-triangle-exclamation" style="color:var(--accent);margin-right:6px;"></i>
   692	        Built for <strong>educational purposes only</strong>. Gambling involves financial risk.
   693	        Never gamble with money you cannot afford to lose. The house always has an edge.
   694	      </p>
   695	      <div class="footer-icons">
   696	        <a href="https://github.com" target="_blank" rel="noopener" title="View on GitHub">
   697	          <i class="fa-brands fa-github"></i>
   698	        </a>
   699	        <a href="#" onclick="event.preventDefault();document.getElementById('input-section').scrollIntoView({behavior:'smooth'});" title="Back to top">
   700	          <i class="fa-solid fa-arrow-up"></i>
   701	        </a>
   702	      </div>
   703	      <p style="margin-top:8px;font-size:0.72rem;">
   704	        Limbo Calculator &middot; Mathematical analysis tool
   705	      </p>
   706	    </div>
   707	  </footer>
   708	  <script>
   709	  (function() {
   710	    'use strict';
   711	    function $(id) { return document.getElementById(id); }
   712	    function fmt$(val) {
   713	      var sign = val < 0 ? '-' : '';
   714	      return sign + '$' + Math.abs(val).toFixed(2);
   715	    }
   716	    function fmtPct(val) {
   717	      return val.toFixed(2) + '%';
   718	    }
   719	    function fmt(val, dec) {
   720	      if (dec === undefined) dec = 2;
   721	      return Number(val).toFixed(dec);
   722	    }
   723	    function normalCDF(x) {
   724	      if (x < -10) return 0;
   725	      if (x > 10) return 1;
   726	      var a1 = 0.254829592;
   727	      var a2 = -0.284496736;
   728	      var a3 = 1.421413741;
   729	      var a4 = -1.453152027;
   730	      var a5 = 1.061405429;
   731	      var p = 0.3275911;
   732	      var sign = x < 0 ? -1 : 1;
   733	      var absX = Math.abs(x);
   734	      var t = 1 / (1 + p * absX);
   735	      var y = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-absX * absX / 2);
   736	      return 0.5 * (1 + sign * y);
   737	    }
   738	    var el = {
   739	      balance: $('balance'),
   740	      bet: $('bet'),
   741	      multiplier: $('multiplier'),
   742	      houseEdge: $('houseEdge'),
   743	      numBets: $('numBets'),
   744	      martingaleLosses: $('martingaleLosses'),
   745	      statsGrid: $('statsGrid'),
   746	      martingaleBet: $('martingaleBet'),
   747	      martingaleTotalLoss: $('martingaleTotalLoss'),
   748	      martingaleProfit: $('martingaleProfit'),
   749	      martingaleFeasible: $('martingaleFeasible'),
   750	      martingaleTableBody: $('martingaleTableBody'),
   751	      growthBetCount: $('growthBetCount'),
   752	      growthBalance: $('growthBalance'),
   753	      growthProfitable: $('growthProfitable'),
   754	      growthOutcome: $('growthOutcome'),
   755	      growthStdDev: $('growthStdDev'),
   756	      growthSubN: $('growthSubN'),
   757	      growthSubEV: $('growthSubEV'),
   758	      growthSubSigma: $('growthSubSigma'),
   759	    };
   760	    var chartWinProb = null;
   761	    var chartRiskOfRuin = null;
   762	    var chartSimulation = null;
   763	    var chartTimer = null;
   764	    function destroyChart(ch) { if (ch) { try { ch.destroy(); } catch(e) {} } return null; }
   765	    function getValues() {
   766	      var balance = parseFloat(el.balance.value) || 0;
   767	      var bet = parseFloat(el.bet.value) || 0;
   768	      var multiplier = parseFloat(el.multiplier.value) || 1.01;
   769	      var houseEdge = parseFloat(el.houseEdge.value) || 0;
   770	      var numBets = parseInt(el.numBets.value) || 1;
   771	      var martingaleLosses = parseInt(el.martingaleLosses.value) || 1;
   772	      if (bet < 0) bet = 0;
   773	      if (multiplier < 1.01) multiplier = 1.01;
   774	      if (houseEdge < 0) houseEdge = 0;
   775	      if (numBets < 1) numBets = 1;
   776	      if (martingaleLosses < 1) martingaleLosses = 1;
   777	      if (martingaleLosses > 10) martingaleLosses = 10;
   778	      if (balance < 0) balance = 0;
   779	      return { balance: balance, bet: bet, multiplier: multiplier, houseEdge: houseEdge, numBets: numBets, martingaleLosses: martingaleLosses };
   780	    }
   781	    function calculate(v) {
   782	      var bal = v.balance;
   783	      var bet = v.bet;
   784	      var m = v.multiplier;
   785	      var h = v.houseEdge;
   786	      var N = v.numBets;
   787	      var winProb = (1 - h / 100) / m;
   788	      var winProbPct = winProb * 100;
   789	      var lossProb = 1 - winProb;
   790	      var lossProbPct = lossProb * 100;
   791	      var houseEdgeContrib = h;
   792	      var evPerBet = winProb * bet * (m - 1) - lossProb * bet;
   793	      var evRatio = winProb * m - 1;
   794	      var evRatioPct = evRatio * 100;
   795	      var evPer1000 = evPerBet * 1000;
   796	      var consecutiveToBust = Math.ceil(bal / bet);
   797	      if (!isFinite(consecutiveToBust) || consecutiveToBust < 1) consecutiveToBust = 1;
   798	      var pBust = 0;
   799	      if (bet > 0 && bal > 0 && isFinite(consecutiveToBust)) {
   800	        pBust = Math.pow(Math.max(0, lossProb), consecutiveToBust);

```


## Assistant

<thinking>
Let me continue reading the JavaScript part to see the rest of the calculations and chart code.
</thinking>

**Tool Call: Read file `limbo-calculator\index.html` (lines 800-1085)**
Status: Completed

```ProbablyFair/limbo-calculator/index.html
   800	        pBust = Math.pow(Math.max(0, lossProb), consecutiveToBust);
   801	      }
   802	      var pBustPct = pBust * 100;
   803	      var kellyFraction = (winProb * m - 1) / (m - 1);
   804	      if (!isFinite(kellyFraction) || kellyFraction < 0) kellyFraction = 0;
   805	      var kellyPct = kellyFraction * 100;
   806	      var kellyDollars = kellyFraction * bal;
   807	      var totalEV = evPerBet * N;
   808	      var expectedBalance = bal + totalEV;
   809	      var winAmount = bet * (m - 1);
   810	      var lossAmount = bet;
   811	      var variancePerBet = winProb * Math.pow(winAmount - evPerBet, 2) + lossProb * Math.pow(-lossAmount - evPerBet, 2);
   812	      var sigmaPerBet = Math.sqrt(Math.max(0, variancePerBet));
   813	      var sigmaTotal = Math.sqrt(N) * sigmaPerBet;
   814	      var profitablePct = 0;
   815	      if (sigmaTotal > 1e-12) {
   816	        var z = (0 - totalEV) / sigmaTotal;
   817	        profitablePct = (1 - normalCDF(z)) * 100;
   818	      } else {
   819	        profitablePct = totalEV > 0 ? 100 : (totalEV < 0 ? 0 : 50);
   820	      }
   821	      if (profitablePct < 0) profitablePct = 0;
   822	      if (profitablePct > 100) profitablePct = 100;
   823	      var mostLikelyOutcome = totalEV;
   824	      var martingaleRows = [];
   825	      var growthFactor = m / (m - 1);
   826	      var cumulativeLoss = 0;
   827	      for (var i = 1; i <= v.martingaleLosses; i++) {
   828	        var martBet = bet * Math.pow(growthFactor, i - 1);
   829	        if (!isFinite(martBet)) martBet = Infinity;
   830	        cumulativeLoss += martBet;
   831	        var netOnWin = martBet * m - cumulativeLoss;
   832	        if (!isFinite(netOnWin)) netOnWin = -Infinity;
   833	        martingaleRows.push({
   834	          lossNum: i,
   835	          betAmount: martBet,
   836	          cumulativeLoss: cumulativeLoss,
   837	          netOnWin: netOnWin
   838	        });
   839	      }
   840	      var lastRow = martingaleRows[martingaleRows.length - 1] || { betAmount: 0, cumulativeLoss: 0, netOnWin: 0 };
   841	      var martingaleFeasible = lastRow.betAmount <= bal && isFinite(lastRow.betAmount);
   842	      return {
   843	        winProb: winProb, winProbPct: winProbPct,
   844	        lossProb: lossProb, lossProbPct: lossProbPct,
   845	        houseEdgeContrib: houseEdgeContrib,
   846	        evPerBet: evPerBet, evRatio: evRatio, evRatioPct: evRatioPct, evPer1000: evPer1000,
   847	        consecutiveToBust: consecutiveToBust, pBust: pBust, pBustPct: pBustPct,
   848	        kellyFraction: kellyFraction, kellyPct: kellyPct, kellyDollars: kellyDollars,
   849	        expectedBalance: expectedBalance, totalEV: totalEV,
   850	        sigmaPerBet: sigmaPerBet, sigmaTotal: sigmaTotal,
   851	        profitablePct: profitablePct, mostLikelyOutcome: mostLikelyOutcome,
   852	        martingaleRows: martingaleRows, martingaleFeasible: martingaleFeasible,
   853	        growthFactor: growthFactor,
   854	        winAmount: winAmount, lossAmount: lossAmount,
   855	        variancePerBet: variancePerBet, N: N, m: m, h: h, bet: bet, bal: bal
   856	      };
   857	    }
   858	    function buildStatCards(r) {
   859	      function pctSmall(val) {
   860	        if (val < 0.0001) return '< 0.0001%';
   861	        if (val < 0.01) return fmt(val, 4) + '%';
   862	        return fmt(val, 2) + '%';
   863	      }
   864	      function clampBar(v) {
   865	        return Math.max(0, Math.min(100, v));
   866	      }
   867	      var items = [
   868	        { icon: 'fa-bullseye', label: 'Win Probability', value: fmtPct(r.winProbPct), type: 'neutral', bar: r.winProbPct, sub: 'Chance of winning a single bet' },
   869	        { icon: 'fa-circle-xmark', label: 'Loss Probability', value: fmtPct(r.lossProbPct), type: 'negative', bar: r.lossProbPct, sub: 'Chance of losing a single bet' },
   870	        { icon: 'fa-scissors', label: 'House Edge Cut', value: fmtPct(r.houseEdgeContrib), type: 'neutral', bar: Math.min(r.houseEdgeContrib / 20 * 100, 100), sub: 'Casino advantage per bet' },
   871	        { icon: 'fa-coins', label: 'EV per Bet', value: fmt$(r.evPerBet), type: r.evPerBet >= 0 ? 'positive' : 'negative', bar: 50 + Math.max(-50, Math.min(50, r.evPerBet * 10)), sub: 'Average profit/loss per bet' },
   872	        { icon: 'fa-percentage', label: 'EV Ratio', value: fmtPct(r.evRatioPct), type: r.evRatioPct >= 0 ? 'positive' : 'negative', bar: 50 + Math.max(-50, Math.min(50, r.evRatioPct * 50)), sub: 'Expected return per dollar bet' },
   873	        { icon: 'fa-cubes', label: 'EV per 1,000 Bets', value: fmt$(r.evPer1000), type: r.evPer1000 >= 0 ? 'positive' : 'negative', bar: 50 + Math.max(-50, Math.min(50, r.evPer1000)), sub: 'Projected outcome over 1,000 bets' },
   874	        { icon: 'fa-triangle-exclamation', label: 'Losses to Bust', value: r.consecutiveToBust, type: 'neutral', bar: Math.min(r.consecutiveToBust / 5, 100), sub: 'Consecutive losses to empty bankroll' },
   875	        { icon: 'fa-skull', label: 'Risk of Instant Bust', value: pctSmall(r.pBustPct), type: 'negative', bar: Math.min(r.pBustPct / 10 * 100, 100), sub: 'P(' + r.consecutiveToBust + ' consecutive losses)' },
   876	        { icon: 'fa-brain', label: 'Kelly Optimal Bet', value: fmtPct(r.kellyPct) + ' of bankroll', type: r.kellyPct > 0 ? 'positive' : 'neutral', bar: r.kellyPct, sub: 'Kelly = ' + fmt$(r.kellyDollars) },
   877	        { icon: 'fa-chart-simple', label: 'P(profitable) ' + r.N + ' bets', value: fmtPct(r.profitablePct), type: r.profitablePct >= 50 ? 'positive' : 'negative', bar: r.profitablePct, sub: 'Chance of profit after ' + r.N + ' bets' },
   878	      ];
   879	      el.statsGrid.innerHTML = '';
   880	      items.forEach(function(item) {
   881	        var div = document.createElement('div');
   882	        div.className = 'stat-card stat-' + item.type;
   883	        div.innerHTML =
   884	          '<div class="stat-header">' +
   885	            '<span class="stat-label">' + item.label + '</span>' +
   886	            '<i class="fa-solid ' + item.icon + '"></i>' +
   887	          '</div>' +
   888	          '<div class="stat-value">' + item.value + '</div>' +
   889	          '<div class="stat-minibar"><div class="stat-minibar-fill" style="width:' + clampBar(item.bar) + '%;"></div></div>' +
   890	          '<div class="stat-sub">' + item.sub + '</div>';
   891	        el.statsGrid.appendChild(div);
   892	      });
   893	    }
   894	    function buildMartingale(r) {
   895	      var lastRow = r.martingaleRows[r.martingaleRows.length - 1] || { betAmount: 0, cumulativeLoss: 0, netOnWin: 0 };
   896	      el.martingaleBet.textContent = fmt$(lastRow.betAmount);
   897	      el.martingaleTotalLoss.textContent = fmt$(lastRow.cumulativeLoss);
   898	      el.martingaleProfit.textContent = fmt$(lastRow.netOnWin);
   899	      el.martingaleFeasible.textContent = r.martingaleFeasible ? 'Yes' : 'No - exceeds balance!';
   900	      el.martingaleFeasible.className = 'ms-value ' + (r.martingaleFeasible ? 'martingale-feasible' : 'martingale-infeasible');
   901	      el.martingaleTableBody.innerHTML = '';
   902	      r.martingaleRows.forEach(function(row) {
   903	        var tr = document.createElement('tr');
   904	        tr.innerHTML =
   905	          '<td class="loss-count">' + row.lossNum + '</td>' +
   906	          '<td class="bet-amount">' + fmt$(row.betAmount) + '</td>' +
   907	          '<td class="total-loss">' + fmt$(row.cumulativeLoss) + '</td>' +
   908	          '<td class="recovery-profit">' + fmt$(row.netOnWin) + '</td>';
   909	        el.martingaleTableBody.appendChild(tr);
   910	      });
   911	    }
   912	    function buildGrowth(r) {
   913	      el.growthBetCount.textContent = r.N;
   914	      el.growthBalance.textContent = fmt$(r.expectedBalance);
   915	      el.growthProfitable.textContent = fmtPct(r.profitablePct);
   916	      el.growthProfitable.style.color = r.profitablePct >= 50 ? 'var(--green)' : 'var(--red)';
   917	      el.growthOutcome.textContent = fmt$(r.mostLikelyOutcome);
   918	      el.growthStdDev.textContent = fmt$(r.sigmaTotal);
   919	      el.growthSubN.textContent = r.N;
   920	      el.growthSubEV.textContent = fmt$(r.totalEV);
   921	      el.growthSubSigma.textContent = fmt$(r.sigmaTotal);
   922	    }
   923	    function rebuildCharts(r) {
   924	      if (!window.Chart && typeof Chart === 'undefined') return;
   925	      var C = window.Chart || Chart;
   926	      if (!C) return;
   927	      if (chartTimer) { clearTimeout(chartTimer); chartTimer = null; }
   928	      chartTimer = setTimeout(function() {
   929	        chartTimer = null;
   930	        chartWinProb = destroyChart(chartWinProb);
   931	        chartRiskOfRuin = destroyChart(chartRiskOfRuin);
   932	        chartSimulation = destroyChart(chartSimulation);
   933	        drawWinProbChart(r, C);
   934	        drawRiskOfRuinChart(r, C);
   935	        drawSimulationChart(r, C);
   936	      }, 250);
   937	    }
   938	    function drawWinProbChart(r, C) {
   939	      var ctx = $('chartWinProb');
   940	      if (!ctx) return;
   941	      ctx = ctx.getContext('2d');
   942	      var labels = [];
   943	      var data = [];
   944	      var hLine = [];
   945	      var hVal = r.h;
   946	      for (var m = 1; m <= 100; m += 0.5) {
   947	        var wp = Math.max(0, (1 - hVal / 100) / m * 100);
   948	        labels.push(m);
   949	        data.push(wp);
   950	        hLine.push(hVal);
   951	      }
   952	      chartWinProb = new C(ctx, {
   953	        type: 'line',
   954	        data: {
   955	          labels: labels,
   956	          datasets: [
   957	            { label: 'Win Probability %', data: data, borderColor: '#f0b429', backgroundColor: 'rgba(240, 180, 41, 0.1)', fill: true, tension: 0.4, pointRadius: 0, borderWidth: 2 },
   958	            { label: 'House Edge % (reference)', data: hLine, borderColor: '#ef4444', borderDash: [4, 4], borderWidth: 1.5, pointRadius: 0, fill: false }
   959	          ]
   960	        },
   961	        options: {
   962	          responsive: true, maintainAspectRatio: false,
   963	          plugins: { legend: { labels: { color: '#8a8a8a', font: { family: 'Inter', size: 11 } } }, tooltip: { callbacks: { label: function(ctx) { return ctx.dataset.label + ': ' + ctx.parsed.y.toFixed(2) + '%'; } } } },
   964	          scales: {
   965	            x: { title: { display: true, text: 'Multiplier (x)', color: '#5a5a5a', font: { family: 'Inter' } }, ticks: { color: '#5a5a5a', maxTicksLimit: 10 }, grid: { color: 'rgba(255,255,255,0.04)' } },
   966	            y: { title: { display: true, text: 'Win Probability (%)', color: '#5a5a5a', font: { family: 'Inter' } }, ticks: { color: '#5a5a5a' }, grid: { color: 'rgba(255,255,255,0.04)' }, min: 0 }
   967	          }
   968	        }
   969	      });
   970	    }
   971	    function drawRiskOfRuinChart(r, C) {
   972	      var ctx = $('chartRiskOfRuin');
   973	      if (!ctx) return;
   974	      ctx = ctx.getContext('2d');
   975	      var K = r.consecutiveToBust;
   976	      var q = r.lossProb;
   977	      var maxN = 500;
   978	      var labels = [];
   979	      var data = [];
   980	      var qK = Math.pow(Math.max(0, q), K);
   981	      for (var n = 1; n <= maxN; n++) {
   982	        labels.push(n);
   983	        var prob = 0;
   984	        if (n >= K && qK > 0) {
   985	          prob = 1 - Math.pow(1 - qK, n - K + 1);
   986	          if (prob > 1) prob = 1;
   987	          if (prob < 0) prob = 0;
   988	        }
   989	        data.push(prob * 100);
   990	      }
   991	      chartRiskOfRuin = new C(ctx, {
   992	        type: 'line',
   993	        data: { labels: labels, datasets: [{ label: 'Cumulative P(bust) %', data: data, borderColor: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.15)', fill: true, tension: 0.3, pointRadius: 0, borderWidth: 2 }] },
   994	        options: {
   995	          responsive: true, maintainAspectRatio: false,
   996	          plugins: { legend: { labels: { color: '#8a8a8a', font: { family: 'Inter', size: 11 } } }, tooltip: { callbacks: { label: function(ctx) { return 'P(bust): ' + ctx.parsed.y.toFixed(4) + '%'; } } } },
   997	          scales: {
   998	            x: { title: { display: true, text: 'Number of Bets', color: '#5a5a5a', font: { family: 'Inter' } }, ticks: { color: '#5a5a5a', maxTicksLimit: 10 }, grid: { color: 'rgba(255,255,255,0.04)' } },
   999	            y: { title: { display: true, text: 'Probability of Bust (%)', color: '#5a5a5a', font: { family: 'Inter' } }, ticks: { color: '#5a5a5a' }, grid: { color: 'rgba(255,255,255,0.04)' }, min: 0 }
  1000	          }
  1001	        }
  1002	      });
  1003	    }
  1004	    function drawSimulationChart(r, C) {
  1005	      var ctx = $('chartSimulation');
  1006	      if (!ctx) return;
  1007	      ctx = ctx.getContext('2d');
  1008	      var N = Math.min(r.N, 500);
  1009	      var trials = 5;
  1010	      var colors = ['#22c55e', '#3b82f6', '#f0b429', '#a855f7', '#ec4899'];
  1011	      var datasets = [];
  1012	      for (var t = 0; t < trials; t++) {
  1013	        var bal = r.bal;
  1014	        var path = [bal];
  1015	        for (var i = 0; i < N; i++) {
  1016	          if (bal <= 0) { path.push(0); continue; }
  1017	          var roll = Math.random();
  1018	          if (roll < r.winProb) { bal += r.winAmount; } else { bal -= r.lossAmount; }
  1019	          if (bal < 0) bal = 0;
  1020	          path.push(bal);
  1021	        }
  1022	        datasets.push({ label: 'Path ' + (t + 1), data: path, borderColor: colors[t % colors.length], backgroundColor: 'transparent', borderWidth: 1.8, pointRadius: 0, tension: 0.2 });
  1023	      }
  1024	      var evPath = [];
  1025	      for (var i = 0; i <= N; i++) { evPath.push(r.bal + r.evPerBet * i); }
  1026	      datasets.push({ label: 'Expected Value', data: evPath, borderColor: 'rgba(255,255,255,0.3)', backgroundColor: 'transparent', borderWidth: 1.5, borderDash: [6, 4], pointRadius: 0 });
  1027	      var simLabels = [];
  1028	      for (var i = 0; i <= N; i++) { simLabels.push(i); }
  1029	      chartSimulation = new C(ctx, {
  1030	        type: 'line',
  1031	        data: { labels: simLabels, datasets: datasets },
  1032	        options: {
  1033	          responsive: true, maintainAspectRatio: false,
  1034	          plugins: { legend: { labels: { color: '#8a8a8a', font: { family: 'Inter', size: 10 }, boxWidth: 14, padding: 8 } } },
  1035	          scales: {
  1036	            x: { title: { display: true, text: 'Bet Number', color: '#5a5a5a', font: { family: 'Inter' } }, ticks: { color: '#5a5a5a', maxTicksLimit: 10 }, grid: { color: 'rgba(255,255,255,0.04)' } },
  1037	            y: { title: { display: true, text: 'Balance ($)', color: '#5a5a5a', font: { family: 'Inter' } }, ticks: { color: '#5a5a5a', callback: function(v) { return '$' + v; } }, grid: { color: 'rgba(255,255,255,0.04)' }, min: 0 }
  1038	          }
  1039	        }
  1040	      });
  1041	    }
  1042	    function updateAll() {
  1043	      var vals = getValues();
  1044	      var results = calculate(vals);
  1045	      buildStatCards(results);
  1046	      buildMartingale(results);
  1047	      buildGrowth(results);
  1048	      rebuildCharts(results);
  1049	    }
  1050	    var inputKeys = ['balance', 'bet', 'multiplier', 'houseEdge', 'numBets', 'martingaleLosses'];
  1051	    inputKeys.forEach(function(key) {
  1052	      var field = el[key];
  1053	      if (field && field.tagName === 'INPUT') {
  1054	        field.addEventListener('input', updateAll);
  1055	      }
  1056	    });
  1057	    var resizeTimer = null;
  1058	    window.addEventListener('resize', function() {
  1059	      if (resizeTimer) clearTimeout(resizeTimer);
  1060	      resizeTimer = setTimeout(function() {
  1061	        var vals = getValues();
  1062	        var results = calculate(vals);
  1063	        rebuildCharts(results);
  1064	      }, 400);
  1065	    });
  1066	    function doInit() { updateAll(); }
  1067	    if (window.Chart || typeof Chart !== 'undefined') {
  1068	      doInit();
  1069	    } else {
  1070	      var pollTimer = setInterval(function() {
  1071	        if (window.Chart || typeof Chart !== 'undefined') {
  1072	          clearInterval(pollTimer);
  1073	          doInit();
  1074	        }
  1075	      }, 80);
  1076	      setTimeout(function() { clearInterval(pollTimer); doInit(); }, 10000);
  1077	    }
  1078	  })();
  1079	  function toggleAccordion(header) {
  1080	    var item = header.parentElement;
  1081	    item.classList.toggle('open');
  1082	  }
  1083	  </script>
  1084	</body>
  1085	</html>

```


## Assistant

<thinking>
The file looks complete and well-structured. Let me verify it by listing the file.

Now let me also create a README.md with deployment instructions and ideas for free hosting. Let me also verify the file exists and is complete.

Actually, looking at the code more carefully:

1. Line 543-544: There's an HTML typo: `</p>` where it should close the `</div>` tag. Let me check... Actually looking at lines 539-545:
```html
        <div class="chart-card">
          <h3><i class="fa-solid fa-wave-square"></i> Balance Simulation (Monte Carlo)</h3>
          <div class="chart-container">
            <canvas id="chartSimulation"></canvas>
          </div>
        </div</p>>
```

There's a typo - `</div</p>>` should be `</div>`. Let me fix that.

2. The file is self-contained and ready for deployment.

Let me fix the HTML typo and also create the README with deployment ideas.

Also, I want to verify the calculations are correct. Let me trace through:
- Win probability = (1 - h/100) / m
  - For h=1%, m=2: (1 - 0.01) / 2 = 0.99/2 = 0.495 = 49.5% ✓
- EV per bet = winProb * bet * (m-1) - lossProb * bet
  - = 0.495 * 10 * 1 - 0.505 * 10 = 4.95 - 5.05 = -0.10 ✓ (matches -bet * house_edge = -10 * 0.01 = -0.10)
- EV ratio = winProb * m - 1 = 0.495 * 2 - 1 = -0.01 = -1% ✓ (matches -house_edge)
- Kelly = (winProb * m - 1) / (m - 1) = (0.495*2-1)/(2-1) = -0.01/1 = -0.01 → clamped to 0 ✓

Everything checks out. Let me fix the HTML typo and create the README.
</thinking>

**Tool Call: limbo\-calculator\\index.html**
Status: Completed

Diff: limbo-calculator\index.html
```
<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Limbo Gambling Calculator</title>
        <meta
            name="description"
            content="A comprehensive Limbo gambling calculator - analyze win probability, expected value, risk of ruin, and more."
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
            rel="stylesheet"
        />
        <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
            crossorigin="anonymous"
        />
        <script
            src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"
            defer
        ></script>
        <style>
            *,
            *::before,
            *::after {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }
            html {
                font-size: 16px;
                scroll-behavior: smooth;
            }
            body {
                font-family:
                    "Inter",
                    -apple-system,
                    BlinkMacSystemFont,
                    sans-serif;
                background: #0a0a0a;
                color: #e8e8e8;
                min-height: 100vh;
                line-height: 1.6;
                -webkit-font-smoothing: antialiased;
            }
            ::-webkit-scrollbar {
                width: 8px;
            }
            ::-webkit-scrollbar-track {
                background: #111;
            }
            ::-webkit-scrollbar-thumb {
                background: #333;
                border-radius: 4px;
            }
            ::-webkit-scrollbar-thumb:hover {
                background: #555;
            }
            :root {
                --bg-primary: #0a0a0a;
                --bg-secondary: #111111;
                --bg-card: rgba(255, 255, 255, 0.04);
                --bg-card-hover: rgba(255, 255, 255, 0.07);
                --glass-border: rgba(255, 255, 255, 0.08);
                --glass-border-hover: rgba(255, 255, 255, 0.15);
                --text-primary: #f0f0f0;
                --text-secondary: #8a8a8a;
                --text-muted: #5a5a5a;
                --accent: #f0b429;
                --accent-light: #f7d669;
                --accent-dark: #c7951a;
                --accent-glow: rgba(240, 180, 41, 0.25);
                --green: #22c55e;
                --green-glow: rgba(34, 197, 94, 0.2);
                --red: #ef4444;
                --red-glow: rgba(239, 68, 68, 0.2);
                --blue: #3b82f6;
                --max-width: 1200px;
                --radius: 14px;
                --radius-sm: 8px;
                --shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
                --transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .container {
                max-width: var(--max-width);
                margin: 0 auto;
                padding: 0 20px;
            }
            .text-accent {
                color: var(--accent);
            }
            .text-green {
                color: var(--green);
            }
            .text-red {
                color: var(--red);
            }
            .text-muted {
                color: var(--text-muted);
            }
            .text-secondary {
                color: var(--text-secondary);
            }
            header {
                padding: 48px 0 32px;
                text-align: center;
                position: relative;
                overflow: hidden;
            }
            header::before {
                content: "";
                position: absolute;
                top: -50%;
                left: 50%;
                transform: translateX(-50%);
                width: 600px;
                height: 600px;
                background: radial-gradient(
                    circle,
                    rgba(240, 180, 41, 0.06) 0%,
                    transparent 70%
                );
                pointer-events: none;
            }
            header h1 {
                font-size: clamp(1.75rem, 5vw, 2.75rem);
                font-weight: 800;
                letter-spacing: -0.02em;
                color: #fff;
                position: relative;
            }
            header h1 i {
                color: var(--accent);
                margin-right: 12px;
            }
            header p {
                color: var(--text-secondary);
                font-size: 1rem;
                margin-top: 8px;
            }
            .section-header {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 24px;
                padding-bottom: 12px;
                border-bottom: 1px solid var(--glass-border);
            }
            .section-header i {
                font-size: 1.4rem;
                color: var(--accent);
                width: 36px;
                height: 36px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: var(--accent-glow);
                border-radius: var(--radius-sm);
            }
            .section-header h2 {
                font-size: 1.25rem;
                font-weight: 700;
                color: #fff;
            }
            .section-header span {
                font-size: 0.8rem;
                color: var(--text-muted);
                margin-left: auto;
            }
            .card {
                background: var(--bg-card);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius);
                padding: 24px;
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                box-shadow: var(--shadow);
                transition:
                    border-color var(--transition),
                    background var(--transition);
            }
            .card:hover {
                border-color: var(--glass-border-hover);
            }
            .card-glow {
                border-color: rgba(240, 180, 41, 0.15);
                box-shadow:
                    0 4px 24px rgba(0, 0, 0, 0.4),
                    0 0 40px rgba(240, 180, 41, 0.04);
            }
            .card-glow:hover {
                border-color: rgba(240, 180, 41, 0.3);
                box-shadow:
                    0 4px 32px rgba(0, 0, 0, 0.5),
                    0 0 60px rgba(240, 180, 41, 0.08);
            }
            .input-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                gap: 16px;
            }
            .input-group {
                display: flex;
                flex-direction: column;
                gap: 6px;
            }
            .input-group label {
                font-size: 0.82rem;
                font-weight: 600;
                color: var(--text-secondary);
                text-transform: uppercase;
                letter-spacing: 0.04em;
                display: flex;
                align-items: center;
                gap: 6px;
            }
            .input-group label i {
                font-size: 0.75rem;
                color: var(--accent);
                width: 16px;
                text-align: center;
            }
            .input-wrapper {
                position: relative;
                display: flex;
                align-items: center;
            }
            .input-wrapper .prefix {
                position: absolute;
                left: 14px;
                color: var(--text-muted);
                font-weight: 500;
                font-size: 0.9rem;
                pointer-events: none;
            }
            .input-wrapper .suffix {
                position: absolute;
                right: 14px;
                color: var(--text-muted);
                font-weight: 500;
                font-size: 0.85rem;
                pointer-events: none;
            }
            .input-wrapper input {
                width: 100%;
                padding: 12px 14px;
                background: rgba(0, 0, 0, 0.4);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius-sm);
                color: #fff;
                font-family: inherit;
                font-size: 0.95rem;
                font-weight: 500;
                transition:
                    border-color var(--transition),
                    box-shadow var(--transition);
                outline: none;
            }
            .input-wrapper input:focus {
                border-color: var(--accent);
                box-shadow: 0 0 0 3px var(--accent-glow);
            }
            .input-wrapper input:hover {
                border-color: var(--glass-border-hover);
            }
            .input-wrapper input[type="number"] {
                -moz-appearance: textfield;
            }
            .input-wrapper input[type="number"]::-webkit-outer-spin-button,
            .input-wrapper input[type="number"]::-webkit-inner-spin-button {
                -webkit-appearance: none;
                margin: 0;
            }
            .input-wrapper.has-prefix input {
                padding-left: 28px;
            }
            .input-wrapper.has-suffix input {
                padding-right: 36px;
            }
            .stats-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
                gap: 14px;
                margin-top: 4px;
            }
            .stat-card {
                background: var(--bg-card);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius-sm);
                padding: 16px 18px;
                transition: all var(--transition);
                position: relative;
                overflow: hidden;
            }
            .stat-card::before {
                content: "";
                position: absolute;
                top: 0;
                left: 0;
                width: 3px;
                height: 100%;
                transition: opacity var(--transition);
                opacity: 0.6;
            }
            .stat-card:hover {
                background: var(--bg-card-hover);
            }
            .stat-card.stat-neutral::before {
                background: var(--accent);
            }
            .stat-card.stat-positive::before {
                background: var(--green);
            }
            .stat-card.stat-negative::before {
                background: var(--red);
            }
            .stat-card .stat-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 8px;
            }
            .stat-card .stat-header i {
                font-size: 1rem;
                opacity: 0.7;
            }
            .stat-card.stat-neutral .stat-header i {
                color: var(--accent);
            }
            .stat-card.stat-positive .stat-header i {
                color: var(--green);
            }
            .stat-card.stat-negative .stat-header i {
                color: var(--red);
            }
            .stat-card .stat-label {
                font-size: 0.72rem;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.05em;
                color: var(--text-secondary);
            }
            .stat-card .stat-value {
                font-size: 1.35rem;
                font-weight: 700;
                letter-spacing: -0.01em;
                margin-bottom: 6px;
            }
            .stat-card.stat-neutral .stat-value {
                color: var(--accent);
            }
            .stat-card.stat-positive .stat-value {
                color: var(--green);
            }
            .stat-card.stat-negative .stat-value {
                color: var(--red);
            }
            .stat-card .stat-minibar {
                height: 3px;
                border-radius: 2px;
                background: rgba(255, 255, 255, 0.06);
                overflow: hidden;
                margin-top: 4px;
            }
            .stat-card .stat-minibar .stat-minibar-fill {
                height: 100%;
                border-radius: 2px;
                transition: width 0.4s ease;
            }
            .stat-card.stat-neutral .stat-minibar-fill {
                background: var(--accent);
            }
            .stat-card.stat-positive .stat-minibar-fill {
                background: var(--green);
            }
            .stat-card.stat-negative .stat-minibar-fill {
                background: var(--red);
            }
            .stat-card .stat-sub {
                font-size: 0.72rem;
                color: var(--text-muted);
                margin-top: 2px;
            }
            .chart-grid {
                display: flex;
                flex-direction: column;
                gap: 28px;
            }
            .chart-card {
                background: var(--bg-card);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius);
                padding: 20px;
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
            }
            .chart-card h3 {
                font-size: 0.95rem;
                font-weight: 600;
                color: var(--text-secondary);
                margin-bottom: 16px;
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .chart-card h3 i {
                color: var(--accent);
            }
            .chart-card .chart-container {
                position: relative;
                height: 300px;
                max-height: 300px;
            }
            .chart-card .chart-container canvas {
                max-height: 300px;
            }
            .strategy-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 24px;
            }
            @media (max-width: 900px) {
                .strategy-grid {
                    grid-template-columns: 1fr;
                }
            }
            .martingale-table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 12px;
                font-size: 0.88rem;
            }
            .martingale-table th {
                text-align: left;
                font-size: 0.7rem;
                text-transform: uppercase;
                letter-spacing: 0.04em;
                color: var(--text-muted);
                padding: 8px 6px 4px;
                border-bottom: 1px solid var(--glass-border);
                font-weight: 600;
            }
            .martingale-table td {
                padding: 8px 6px;
                border-bottom: 1px solid rgba(255, 255, 255, 0.03);
                font-weight: 500;
            }
            .martingale-table tr:last-child td {
                border-bottom: none;
            }
            .martingale-table .loss-count {
                color: var(--text-secondary);
            }
            .martingale-table .bet-amount {
                color: var(--accent);
            }
            .martingale-table .total-loss {
                color: var(--red);
            }
            .martingale-table .recovery-profit {
                color: var(--green);
            }
            .growth-result {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 12px;
                margin-top: 14px;
            }
            .growth-item {
                background: rgba(0, 0, 0, 0.3);
                border-radius: var(--radius-sm);
                padding: 14px 16px;
                border: 1px solid var(--glass-border);
            }
            .growth-item .growth-label {
                font-size: 0.7rem;
                text-transform: uppercase;
                letter-spacing: 0.04em;
                color: var(--text-muted);
                font-weight: 600;
            }
            .growth-item .growth-value {
                font-size: 1.15rem;
                font-weight: 700;
                margin-top: 4px;
            }
            .martingale-controls {
                display: flex;
                align-items: center;
                gap: 16px;
                flex-wrap: wrap;
                margin-bottom: 4px;
            }
            .martingale-controls label {
                font-size: 0.82rem;
                color: var(--text-secondary);
                font-weight: 500;
            }
            .martingale-controls input {
                width: 80px;
                padding: 8px 10px;
                background: rgba(0, 0, 0, 0.4);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius-sm);
                color: #fff;
                font-family: inherit;
                font-size: 0.9rem;
                text-align: center;
                outline: none;
                transition: border-color var(--transition);
            }
            .martingale-controls input:focus {
                border-color: var(--accent);
                box-shadow: 0 0 0 2px var(--accent-glow);
            }
            .martingale-feasible {
                color: var(--green);
            }
            .martingale-infeasible {
                color: var(--red);
            }
            .martingale-summary {
                display: flex;
                gap: 20px;
                flex-wrap: wrap;
                margin-top: 12px;
                padding: 12px 16px;
                background: rgba(0, 0, 0, 0.3);
                border-radius: var(--radius-sm);
            }
            .martingale-summary > div {
                display: flex;
                flex-direction: column;
            }
            .martingale-summary .ms-label {
                font-size: 0.7rem;
                text-transform: uppercase;
                letter-spacing: 0.04em;
                color: var(--text-muted);
                font-weight: 600;
            }
            .martingale-summary .ms-value {
                font-size: 1.05rem;
                font-weight: 700;
            }
            .accordion {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }
            .accordion-item {
                background: var(--bg-card);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius-sm);
                overflow: hidden;
                transition: border-color var(--transition);
            }
            .accordion-item:hover {
                border-color: var(--glass-border-hover);
            }
            .accordion-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 16px 18px;
                cursor: pointer;
                user-select: none;
                transition: background var(--transition);
            }
            .accordion-header:hover {
                background: var(--bg-card-hover);
            }
            .accordion-header h3 {
                font-size: 0.95rem;
                font-weight: 600;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .accordion-header h3 i {
                color: var(--accent);
                width: 18px;
                text-align: center;
            }
            .accordion-header .accordion-icon {
                color: var(--text-muted);
                transition: transform var(--transition);
                font-size: 0.8rem;
            }
            .accordion-item.open .accordion-icon {
                transform: rotate(180deg);
            }
            .accordion-body {
                max-height: 0;
                overflow: hidden;
                transition:
                    max-height 0.35s ease,
                    padding 0.35s ease;
            }
            .accordion-item.open .accordion-body {
                max-height: 600px;
                padding: 0 18px 18px;
            }
            .accordion-body p {
                color: var(--text-secondary);
                font-size: 0.9rem;
                line-height: 1.7;
                margin-bottom: 10px;
            }
            .accordion-body p:last-child {
                margin-bottom: 0;
            }
            .accordion-body .math-block {
                background: rgba(0, 0, 0, 0.4);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius-sm);
                padding: 12px 16px;
                font-family: "Inter", monospace;
                font-size: 0.85rem;
                color: var(--accent-light);
                margin: 12px 0;
                overflow-x: auto;
            }
            .accordion-body ul {
                color: var(--text-secondary);
                font-size: 0.9rem;
                padding-left: 20px;
                margin: 8px 0;
                line-height: 1.7;
            }
            footer {
                margin-top: 60px;
                padding: 32px 0 40px;
                border-top: 1px solid var(--glass-border);
                text-align: center;
            }
            footer p {
                color: var(--text-muted);
                font-size: 0.82rem;
                line-height: 1.8;
            }
            footer .footer-link {
                color: var(--accent);
                text-decoration: none;
                font-weight: 500;
                transition: color var(--transition);
            }
            footer .footer-link:hover {
                color: var(--accent-light);
            }
            footer .footer-icons {
                margin-top: 12px;
            }
            footer .footer-icons a {
                color: var(--text-muted);
                margin: 0 10px;
                font-size: 1.2rem;
                transition: color var(--transition);
            }
            footer .footer-icons a:hover {
                color: var(--accent);
            }
            @media (max-width: 768px) {
                .container {
                    padding: 0 14px;
                }
                .input-grid {
                    grid-template-columns: 1fr 1fr;
                }
                .stats-grid {
                    grid-template-columns: 1fr 1fr;
                }
                .chart-card .chart-container {
                    height: 240px;
                    max-height: 240px;
                }
                .growth-result {
                    grid-template-columns: 1fr;
                }
                header {
                    padding: 32px 0 20px;
                }
                .martingale-table {
                    font-size: 0.8rem;
                }
            }
            @media (max-width: 480px) {
                .input-grid {
                    grid-template-columns: 1fr;
                }
                .stats-grid {
                    grid-template-columns: 1fr;
                }
                .stat-card .stat-value {
                    font-size: 1.15rem;
                }
                header h1 {
                    font-size: 1.4rem;
                }
                .card {
                    padding: 16px;
                }
                .chart-card {
                    padding: 14px;
                }
            }
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(12px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            .card {
                animation: fadeInUp 0.35s ease both;
            }
            .stats-grid .stat-card:nth-child(1) {
                animation-delay: 0.02s;
            }
            .stats-grid .stat-card:nth-child(2) {
                animation-delay: 0.04s;
            }
            .stats-grid .stat-card:nth-child(3) {
                animation-delay: 0.06s;
            }
            .stats-grid .stat-card:nth-child(4) {
                animation-delay: 0.08s;
            }
            .stats-grid .stat-card:nth-child(5) {
                animation-delay: 0.1s;
            }
            .stats-grid .stat-card:nth-child(6) {
                animation-delay: 0.12s;
            }
            .stats-grid .stat-card:nth-child(7) {
                animation-delay: 0.14s;
            }
            .stats-grid .stat-card:nth-child(8) {
                animation-delay: 0.16s;
            }
            .stats-grid .stat-card:nth-child(9) {
                animation-delay: 0.18s;
            }
            .stats-grid .stat-card:nth-child(10) {
                animation-delay: 0.2s;
            }
            .mt-8 {
                margin-top: 8px;
            }
            .mt-16 {
                margin-top: 16px;
            }
            .mt-24 {
                margin-top: 24px;
            }
            .mt-32 {
                margin-top: 32px;
            }
            .mb-16 {
                margin-bottom: 16px;
            }
        </style>
    </head>
    <body>
        <header>
            <div class="container">
                <h1>
                    <i class="fa-solid fa-dice"></i>Limbo Gambling Calculator
                </h1>
                <p>
                    Analyze probabilities, expected value, risk of ruin and
                    strategy for multiplier-based games
                </p>
            </div>
        </header>
        <main class="container">
            <section class="card card-glow" id="input-section">
                <div class="section-header">
                    <i class="fa-solid fa-sliders"></i>
                    <h2>Parameters</h2>
                    <span>Live calculation on every change</span>
                </div>
                <div class="input-grid">
                    <div class="input-group">
                        <label
                            ><i class="fa-solid fa-wallet"></i> Balance
                            ($)</label
                        >
                        <div class="input-wrapper has-prefix">
                            <span class="prefix">$</span>
                            <input
                                type="number"
                                id="balance"
                                value="1000"
                                min="1"
                                step="1"
                            />
                        </div>
                    </div>
                    <div class="input-group">
                        <label
                            ><i class="fa-solid fa-coins"></i> Bet Amount
                            ($)</label
                        >
                        <div class="input-wrapper has-prefix">
                            <span class="prefix">$</span>
                            <input
                                type="number"
                                id="bet"
                                value="10"
                                min="0.01"
                                step="0.5"
                            />
                        </div>
                    </div>
                    <div class="input-group">
                        <label
                            ><i class="fa-solid fa-arrow-up-wide-short"></i>
                            Payout Multiplier (x)</label
                        >
                        <div class="input-wrapper has-suffix">
                            <input
                                type="number"
                                id="multiplier"
                                value="2.00"
                                min="1.01"
                                step="0.01"
                            />
                            <span class="suffix">x</span>
                        </div>
                    </div>
                    <div class="input-group">
                        <label
                            ><i class="fa-solid fa-percentage"></i> House Edge
                            (%)</label
                        >
                        <div class="input-wrapper has-suffix">
                            <input
                                type="number"
                                id="houseEdge"
                                value="1.00"
                                min="0"
                                step="0.01"
                            />
                            <span class="suffix">%</span>
                        </div>
                    </div>
                    <div class="input-group">
                        <label
                            ><i class="fa-solid fa-repeat"></i> Number of
                            Bets</label
                        >
                        <div class="input-wrapper">
                            <input
                                type="number"
                                id="numBets"
                                value="100"
                                min="1"
                                step="1"
                            />
                        </div>
                    </div>
                </div>
            </section>
            <section class="mt-32">
                <div class="section-header">
                    <i class="fa-solid fa-chart-pie"></i>
                    <h2>Core Calculations</h2>
                    <span>Real-time results</span>
                </div>
                <div class="stats-grid" id="statsGrid"></div>
            </section>
            <section class="mt-32">
                <div class="section-header">
                    <i class="fa-solid fa-chart-line"></i>
                    <h2>Visualizations</h2>
                    <span>Interactive charts</span>
                </div>
                <div class="chart-grid">
                    <div class="chart-card">
                        <h3>
                            <i class="fa-solid fa-bullseye"></i> Win Probability
                            vs Multiplier
                        </h3>
                        <div class="chart-container">
                            <canvas id="chartWinProb"></canvas>
                        </div>
                    </div>
                    <div class="chart-card">
                        <h3>
                            <i class="fa-solid fa-skull"></i> Risk of Ruin Curve
                        </h3>
                        <div class="chart-container">
                            <canvas id="chartRiskOfRuin"></canvas>
                        </div>
                    </div>
                    <div class="chart-card">
                        <h3>
                            <i class="fa-solid fa-wave-square"></i> Balance
                            Simulation (Monte Carlo)
                        </h3>
                        <div class="chart-container">
                            <canvas id="chartSimulation"></canvas>
                        </div>
                    </div>
                </div>
            </section>
            <section class="mt-32">
                <div class="section-header">
                    <i class="fa-solid fa-chess"></i>
                    <h2>Strategy and Analysis</h2>
                    <span>Advanced metrics</span>
                </div>
                <div class="strategy-grid">
                    <div class="card" id="martingale-card">
                        <div
                            style="
                                display: flex;
                                align-items: center;
                                gap: 10px;
                                margin-bottom: 14px;
                            "
                        >
                            <i
                                class="fa-solid fa-arrow-trend-up"
                                style="color: var(--accent); font-size: 1.1rem"
                            ></i>
                            <h3 style="font-size: 1rem; font-weight: 600">
                                Martingale Recovery
                            </h3>
                        </div>
                        <div class="martingale-controls">
                            <label for="martingaleLosses">Recover from</label>
                            <input
                                type="number"
                                id="martingaleLosses"
                                value="2"
                                min="1"
                                max="10"
                                step="1"
                            />
                            <label style="color: var(--text-muted)"
                                >consecutive losses</label
                            >
                        </div>
                        <div class="martingale-summary" id="martingaleSummary">
                            <div>
                                <span class="ms-label">Required Bet</span
                                ><span
                                    class="ms-value text-accent"
                                    id="martingaleBet"
                                    >-</span
                                >
                            </div>
                            <div>
                                <span class="ms-label">Total Loss So Far</span
                                ><span
                                    class="ms-value text-red"
                                    id="martingaleTotalLoss"
                                    >-</span
                                >
                            </div>
                            <div>
                                <span class="ms-label">Recovery Profit</span
                                ><span
                                    class="ms-value text-green"
                                    id="martingaleProfit"
                                    >-</span
                                >
                            </div>
                            <div>
                                <span class="ms-label">Feasible?</span
                                ><span class="ms-value" id="martingaleFeasible"
                                    >-</span
                                >
                            </div>
                        </div>
                        <table class="martingale-table">
                            <thead>
                                <tr>
                                    <th># Loss</th>
                                    <th>Bet Amount</th>
                                    <th>Cumulative Loss</th>
                                    <th>Net on Win</th>
                                </tr>
                            </thead>
                            <tbody id="martingaleTableBody"></tbody>
                        </table>
                    </div>
                    <div class="card" id="growth-card">
                        <div
                            style="
                                display: flex;
                                align-items: center;
                                gap: 10px;
                                margin-bottom: 14px;
                            "
                        >
                            <i
                                class="fa-solid fa-chart-bar"
                                style="color: var(--accent); font-size: 1.1rem"
                            ></i>
                            <h3 style="font-size: 1rem; font-weight: 600">
                                Expected Growth Simulation
                            </h3>
                        </div>
                        <p
                            style="
                                color: var(--text-secondary);
                                font-size: 0.85rem;
                                margin-bottom: 10px;
                            "
                        >
                            Projected outcomes after
                            <span
                                id="growthBetCount"
                                style="color: var(--accent); font-weight: 600"
                                >100</span
                            >
                            bets
                        </p>
                        <div class="growth-result" id="growthResult">
                            <div class="growth-item">
                                <span class="growth-label"
                                    >Expected Balance</span
                                ><span
                                    class="growth-value text-accent"
                                    id="growthBalance"
                                    >-</span
                                >
                            </div>
                            <div class="growth-item">
                                <span class="growth-label"
                                    >Probability Profitable</span
                                ><span
                                    class="growth-value"
                                    id="growthProfitable"
                                    >-</span
                                >
                            </div>
                            <div class="growth-item">
                                <span class="growth-label"
                                    >Most Likely Outcome</span
                                ><span class="growth-value" id="growthOutcome"
                                    >-</span
                                >
                            </div>
                            <div class="growth-item">
                                <span class="growth-label"
                                    >Standard Deviation</span
                                ><span
                                    class="growth-value text-secondary"
                                    id="growthStdDev"
                                    >-</span
                                >
                            </div>
                        </div>
                        <div
                            style="
                                margin-top: 14px;
                                padding: 12px 14px;
                                background: rgba(0, 0, 0, 0.3);
                                border-radius: 8px;
                                border: 1px solid var(--glass-border);
                            "
                        >
                            <p
                                style="
                                    color: var(--text-muted);
                                    font-size: 0.8rem;
                                    margin-bottom: 4px;
                                "
                            >
                                After <span id="growthSubN">100</span> bets,
                                your EV is
                                <span id="growthSubEV" style="color: var(--red)"
                                    >-</span
                                >.
                            </p>
                            <p
                                style="
                                    color: var(--text-muted);
                                    font-size: 0.8rem;
                                "
                            >
                                About 68% of outcomes fall within +/- 1 sigma
                                (<span id="growthSubSigma">-</span>).
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <section class="mt-32">
                <div class="section-header">
                    <i class="fa-solid fa-circle-info"></i>
                    <h2>How It Works</h2>
                    <span>The math explained</span>
                </div>
                <div class="accordion" id="accordion">
                    <div class="accordion-item open">
                        <div
                            class="accordion-header"
                            onclick="toggleAccordion(this)"
                        >
                            <h3>
                                <i class="fa-solid fa-question-circle"></i> What
                                Is Limbo?
                            </h3>
                            <i
                                class="fa-solid fa-chevron-down accordion-icon"
                            ></i>
                        </div>
                        <div class="accordion-body">
                            <p>
                                Limbo is a casino game where you set a target
                                payout multiplier (e.g. 2x, 10x, 50x) and the
                                game generates a random number. If that number
                                is below a threshold determined by your
                                multiplier and the house edge, you win --
                                otherwise, you lose your bet.
                            </p>
                            <p>
                                The higher the multiplier you choose, the lower
                                your probability of winning, but the larger the
                                payout if you do win. It is a direct trade-off
                                between risk and reward.
                            </p>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div
                            class="accordion-header"
                            onclick="toggleAccordion(this)"
                        >
                            <h3>
                                <i class="fa-solid fa-calculator"></i> Win
                                Probability and Multiplier
                            </h3>
                            <i
                                class="fa-solid fa-chevron-down accordion-icon"
                            ></i>
                        </div>
                        <div class="accordion-body">
                            <p>
                                In a fair game (0% house edge), the win
                                probability for a multiplier m is simply:
                            </p>
                            <div class="math-block">P(win) = 1 / m</div>
                            <p>
                                For example, at 2x you would have a 50% chance.
                                With a house edge h, the casino takes a cut,
                                reducing your odds:
                            </p>
                            <div class="math-block">
                                P(win) = (1 - h/100) / m
                            </div>
                            <p>
                                So at 2x with a 1% house edge, your true win
                                probability is (1 - 0.01) / 2 = 49.5% -- not
                                50%. The house edge compounds further at higher
                                multipliers.
                            </p>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div
                            class="accordion-header"
                            onclick="toggleAccordion(this)"
                        >
                            <h3>
                                <i class="fa-solid fa-scale-balanced"></i> House
                                Edge Explained
                            </h3>
                            <i
                                class="fa-solid fa-chevron-down accordion-icon"
                            ></i>
                        </div>
                        <div class="accordion-body">
                            <p>
                                The house edge is the mathematical advantage the
                                casino has over you on every bet. It is the
                                percentage of each wager the casino expects to
                                keep on average over the long run.
                            </p>
                            <p>
                                In the limbo model, a 1% house edge means your
                                expected return is 99% of your bet:
                            </p>
                            <div class="math-block">
                                EV per bet = -bet x (house edge / 100)
                            </div>
                            <p>
                                At $10 per bet with 1% house edge, your expected
                                loss per bet is just $0.10. But over thousands
                                of bets, this adds up -- the house edge grinds
                                your bankroll down steadily.
                            </p>
                            <p>
                                This is why no betting system or strategy can
                                overcome a negative expectation game in the long
                                run.
                            </p>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div
                            class="accordion-header"
                            onclick="toggleAccordion(this)"
                        >
                            <h3>
                                <i class="fa-solid fa-triangle-exclamation"></i>
                                Risk of Ruin
                            </h3>
                            <i
                                class="fa-solid fa-chevron-down accordion-icon"
                            ></i>
                        </div>
                        <div class="accordion-body">
                            <p>
                                Risk of ruin measures the probability that you
                                will lose your entire bankroll before you stop
                                playing. It is one of the most important
                                concepts in gambling mathematics.
                            </p>
                            <p>
                                If you have a balance of $1,000 and bet $10 each
                                round, you need k = 100 consecutive losses to
                                bust. The probability of this happening in a
                                single attempt is:
                            </p>
                            <div class="math-block">
                                P(instant bust) = (loss probability)^k
                            </div>
                            <p>
                                Even if this seems small, the risk grows the
                                more bets you place. After N bets, the
                                cumulative probability of experiencing a run of
                                k consecutive losses somewhere within those N
                                bets is captured by the Risk of Ruin Curve. The
                                longer you play, the more likely you are to
                                eventually hit a devastating losing streak.
                            </p>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div
                            class="accordion-header"
                            onclick="toggleAccordion(this)"
                        >
                            <h3>
                                <i class="fa-solid fa-brain"></i> Kelly
                                Criterion
                            </h3>
                            <i
                                class="fa-solid fa-chevron-down accordion-icon"
                            ></i>
                        </div>
                        <div class="accordion-body">
                            <p>
                                The Kelly criterion is a mathematical formula
                                that determines the optimal fraction of your
                                bankroll to bet on a positive-expectation wager
                                for maximizing long-term growth.
                            </p>
                            <p>
                                For a bet with win probability p and payout
                                multiplier m:
                            </p>
                            <div class="math-block">
                                f* = (p x m - 1) / (m - 1)
                            </div>
                            <p>
                                In any casino game with a built-in house edge,
                                your expected value is negative, so the Kelly
                                fraction is negative -- meaning the
                                mathematically optimal bet is $0. The Kelly
                                criterion simply confirms what the math already
                                tells us: you cannot systematically profit from
                                negative-expectation games.
                            </p>
                            <p>
                                Kelly is most useful for positive-expectation
                                scenarios (sports betting with better odds,
                                poker, or investment decisions). In a casino
                                limbo game, it serves as a cautionary tool.
                            </p>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <div
                            class="accordion-header"
                            onclick="toggleAccordion(this)"
                        >
                            <h3>
                                <i class="fa-solid fa-arrows-rotate"></i>
                                Martingale and Betting Systems
                            </h3>
                            <i
                                class="fa-solid fa-chevron-down accordion-icon"
                            ></i>
                        </div>
                        <div class="accordion-body">
                            <p>
                                The Martingale system involves increasing your
                                bet after each loss so that a single win
                                recovers all previous losses plus a small
                                profit.
                            </p>
                            <p>
                                For a limbo game with multiplier m, the required
                                bet after n consecutive losses is:
                            </p>
                            <div class="math-block">
                                bet(n) = initial_bet x (m / (m - 1))^n
                            </div>
                            <p>
                                While this seems promising, Martingale has
                                critical flaws:
                            </p>
                            <ul>
                                <li>
                                    Bets grow exponentially -- after just 10
                                    losses at 2x, your bet is 1,024x the
                                    starting amount
                                </li>
                                <li>
                                    Table limits or insufficient balance will
                                    stop the progression
                                </li>
                                <li>
                                    A long losing streak can wipe out your
                                    entire bankroll
                                </li>
                                <li>
                                    Even with infinite wealth, the house edge
                                    ensures negative expected value
                                </li>
                            </ul>
                            <p>
                                No betting system can overcome a
                                negative-expectation game. Systems just change
                                the distribution of outcomes (frequent small
                                wins vs. rare large losses) without changing the
                                expected value.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
        <footer>
            <div class="container">
                <p>
                    <i
                        class="fa-solid fa-triangle-exclamation"
                        style="color: var(--accent); margin-right: 6px"
                    ></i>
                    Built for <strong>educational purposes only</strong>.
                    Gambling involves financial risk. Never gamble with money
                    you cannot afford to lose. The house always has an edge.
                </p>
                <div class="footer-icons">
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener"
                        title="View on GitHub"
                    >
                        <i class="fa-brands fa-github"></i>
                    </a>
                    <a
                        href="#"
                        onclick="
                            event.preventDefault();
                            document
                                .getElementById('input-section')
                                .scrollIntoView({ behavior: 'smooth' });
                        "
                        title="Back to top"
                    >
                        <i class="fa-solid fa-arrow-up"></i>
                    </a>
                </div>
                <p style="margin-top: 8px; font-size: 0.72rem">
                    Limbo Calculator &middot; Mathematical analysis tool
                </p>
            </div>
        </footer>
        <script>
            (function () {
                "use strict";
                function $(id) {
                    return document.getElementById(id);
                }
                function fmt$(val) {
                    var sign = val < 0 ? "-" : "";
                    return sign + "$" + Math.abs(val).toFixed(2);
                }
                function fmtPct(val) {
                    return val.toFixed(2) + "%";
                }
                function fmt(val, dec) {
                    if (dec === undefined) dec = 2;
                    return Number(val).toFixed(dec);
                }
                function normalCDF(x) {
                    if (x < -10) return 0;
                    if (x > 10) return 1;
                    var a1 = 0.254829592;
                    var a2 = -0.284496736;
                    var a3 = 1.421413741;
                    var a4 = -1.453152027;
                    var a5 = 1.061405429;
                    var p = 0.3275911;
                    var sign = x < 0 ? -1 : 1;
                    var absX = Math.abs(x);
                    var t = 1 / (1 + p * absX);
                    var y =
                        1 -
                        ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) *
                            t *
                            Math.exp((-absX * absX) / 2);
                    return 0.5 * (1 + sign * y);
                }
                var el = {
                    balance: $("balance"),
                    bet: $("bet"),
                    multiplier: $("multiplier"),
                    houseEdge: $("houseEdge"),
                    numBets: $("numBets"),
                    martingaleLosses: $("martingaleLosses"),
                    statsGrid: $("statsGrid"),
                    martingaleBet: $("martingaleBet"),
                    martingaleTotalLoss: $("martingaleTotalLoss"),
                    martingaleProfit: $("martingaleProfit"),
                    martingaleFeasible: $("martingaleFeasible"),
                    martingaleTableBody: $("martingaleTableBody"),
                    growthBetCount: $("growthBetCount"),
                    growthBalance: $("growthBalance"),
                    growthProfitable: $("growthProfitable"),
                    growthOutcome: $("growthOutcome"),
                    growthStdDev: $("growthStdDev"),
                    growthSubN: $("growthSubN"),
                    growthSubEV: $("growthSubEV"),
                    growthSubSigma: $("growthSubSigma"),
                };
                var chartWinProb = null;
                var chartRiskOfRuin = null;
                var chartSimulation = null;
                var chartTimer = null;
                function destroyChart(ch) {
                    if (ch) {
                        try {
                            ch.destroy();
                        } catch (e) {}
                    }
                    return null;
                }
                function getValues() {
                    var balance = parseFloat(el.balance.value) || 0;
                    var bet = parseFloat(el.bet.value) || 0;
                    var multiplier = parseFloat(el.multiplier.value) || 1.01;
                    var houseEdge = parseFloat(el.houseEdge.value) || 0;
                    var numBets = parseInt(el.numBets.value) || 1;
                    var martingaleLosses =
                        parseInt(el.martingaleLosses.value) || 1;
                    if (bet < 0) bet = 0;
                    if (multiplier < 1.01) multiplier = 1.01;
                    if (houseEdge < 0) houseEdge = 0;
                    if (numBets < 1) numBets = 1;
                    if (martingaleLosses < 1) martingaleLosses = 1;
                    if (martingaleLosses > 10) martingaleLosses = 10;
                    if (balance < 0) balance = 0;
                    return {
                        balance: balance,
                        bet: bet,
                        multiplier: multiplier,
                        houseEdge: houseEdge,
                        numBets: numBets,
                        martingaleLosses: martingaleLosses,
                    };
                }
                function calculate(v) {
                    var bal = v.balance;
                    var bet = v.bet;
                    var m = v.multiplier;
                    var h = v.houseEdge;
                    var N = v.numBets;
                    var winProb = (1 - h / 100) / m;
                    var winProbPct = winProb * 100;
                    var lossProb = 1 - winProb;
                    var lossProbPct = lossProb * 100;
                    var houseEdgeContrib = h;
                    var evPerBet = winProb * bet * (m - 1) - lossProb * bet;
                    var evRatio = winProb * m - 1;
                    var evRatioPct = evRatio * 100;
                    var evPer1000 = evPerBet * 1000;
                    var consecutiveToBust = Math.ceil(bal / bet);
                    if (!isFinite(consecutiveToBust) || consecutiveToBust < 1)
                        consecutiveToBust = 1;
                    var pBust = 0;
                    if (bet > 0 && bal > 0 && isFinite(consecutiveToBust)) {
                        pBust = Math.pow(
                            Math.max(0, lossProb),
                            consecutiveToBust,
                        );
                    }
                    var pBustPct = pBust * 100;
                    var kellyFraction = (winProb * m - 1) / (m - 1);
                    if (!isFinite(kellyFraction) || kellyFraction < 0)
                        kellyFraction = 0;
                    var kellyPct = kellyFraction * 100;
                    var kellyDollars = kellyFraction * bal;
                    var totalEV = evPerBet * N;
                    var expectedBalance = bal + totalEV;
                    var winAmount = bet * (m - 1);
                    var lossAmount = bet;
                    var variancePerBet =
                        winProb * Math.pow(winAmount - evPerBet, 2) +
                        lossProb * Math.pow(-lossAmount - evPerBet, 2);
                    var sigmaPerBet = Math.sqrt(Math.max(0, variancePerBet));
                    var sigmaTotal = Math.sqrt(N) * sigmaPerBet;
                    var profitablePct = 0;
                    if (sigmaTotal > 1e-12) {
                        var z = (0 - totalEV) / sigmaTotal;
                        profitablePct = (1 - normalCDF(z)) * 100;
                    } else {
                        profitablePct =
                            totalEV > 0 ? 100 : totalEV < 0 ? 0 : 50;
                    }
                    if (profitablePct < 0) profitablePct = 0;
                    if (profitablePct > 100) profitablePct = 100;
                    var mostLikelyOutcome = totalEV;
                    var martingaleRows = [];
                    var growthFactor = m / (m - 1);
                    var cumulativeLoss = 0;
                    for (var i = 1; i <= v.martingaleLosses; i++) {
                        var martBet = bet * Math.pow(growthFactor, i - 1);
                        if (!isFinite(martBet)) martBet = Infinity;
                        cumulativeLoss += martBet;
                        var netOnWin = martBet * m - cumulativeLoss;
                        if (!isFinite(netOnWin)) netOnWin = -Infinity;
                        martingaleRows.push({
                            lossNum: i,
                            betAmount: martBet,
                            cumulativeLoss: cumulativeLoss,
                            netOnWin: netOnWin,
                        });
                    }
                    var lastRow = martingaleRows[martingaleRows.length - 1] || {
                        betAmount: 0,
                        cumulativeLoss: 0,
                        netOnWin: 0,
                    };
                    var martingaleFeasible =
                        lastRow.betAmount <= bal && isFinite(lastRow.betAmount);
                    return {
                        winProb: winProb,
                        winProbPct: winProbPct,
                        lossProb: lossProb,
                        lossProbPct: lossProbPct,
                        houseEdgeContrib: houseEdgeContrib,
                        evPerBet: evPerBet,
                        evRatio: evRatio,
                        evRatioPct: evRatioPct,
                        evPer1000: evPer1000,
                        consecutiveToBust: consecutiveToBust,
                        pBust: pBust,
                        pBustPct: pBustPct,
                        kellyFraction: kellyFraction,
                        kellyPct: kellyPct,
                        kellyDollars: kellyDollars,
                        expectedBalance: expectedBalance,
                        totalEV: totalEV,
                        sigmaPerBet: sigmaPerBet,
                        sigmaTotal: sigmaTotal,
                        profitablePct: profitablePct,
                        mostLikelyOutcome: mostLikelyOutcome,
                        martingaleRows: martingaleRows,
                        martingaleFeasible: martingaleFeasible,
                        growthFactor: growthFactor,
                        winAmount: winAmount,
                        lossAmount: lossAmount,
                        variancePerBet: variancePerBet,
                        N: N,
                        m: m,
                        h: h,
                        bet: bet,
                        bal: bal,
                    };
                }
                function buildStatCards(r) {
                    function pctSmall(val) {
                        if (val < 0.0001) return "< 0.0001%";
                        if (val < 0.01) return fmt(val, 4) + "%";
                        return fmt(val, 2) + "%";
                    }
                    function clampBar(v) {
                        return Math.max(0, Math.min(100, v));
                    }
                    var items = [
                        {
                            icon: "fa-bullseye",
                            label: "Win Probability",
                            value: fmtPct(r.winProbPct),
                            type: "neutral",
                            bar: r.winProbPct,
                            sub: "Chance of winning a single bet",
                        },
                        {
                            icon: "fa-circle-xmark",
                            label: "Loss Probability",
                            value: fmtPct(r.lossProbPct),
                            type: "negative",
                            bar: r.lossProbPct,
                            sub: "Chance of losing a single bet",
                        },
                        {
                            icon: "fa-scissors",
                            label: "House Edge Cut",
                            value: fmtPct(r.houseEdgeContrib),
                            type: "neutral",
                            bar: Math.min((r.houseEdgeContrib / 20) * 100, 100),
                            sub: "Casino advantage per bet",
                        },
                        {
                            icon: "fa-coins",
                            label: "EV per Bet",
                            value: fmt$(r.evPerBet),
                            type: r.evPerBet >= 0 ? "positive" : "negative",
                            bar:
                                50 +
                                Math.max(-50, Math.min(50, r.evPerBet * 10)),
                            sub: "Average profit/loss per bet",
                        },
                        {
                            icon: "fa-percentage",
                            label: "EV Ratio",
                            value: fmtPct(r.evRatioPct),
                            type: r.evRatioPct >= 0 ? "positive" : "negative",
                            bar:
                                50 +
                                Math.max(-50, Math.min(50, r.evRatioPct * 50)),
                            sub: "Expected return per dollar bet",
                        },
                        {
                            icon: "fa-cubes",
                            label: "EV per 1,000 Bets",
                            value: fmt$(r.evPer1000),
                            type: r.evPer1000 >= 0 ? "positive" : "negative",
                            bar: 50 + Math.max(-50, Math.min(50, r.evPer1000)),
                            sub: "Projected outcome over 1,000 bets",
                        },
                        {
                            icon: "fa-triangle-exclamation",
                            label: "Losses to Bust",
                            value: r.consecutiveToBust,
                            type: "neutral",
                            bar: Math.min(r.consecutiveToBust / 5, 100),
                            sub: "Consecutive losses to empty bankroll",
                        },
                        {
                            icon: "fa-skull",
                            label: "Risk of Instant Bust",
                            value: pctSmall(r.pBustPct),
                            type: "negative",
                            bar: Math.min((r.pBustPct / 10) * 100, 100),
                            sub:
                                "P(" +
                                r.consecutiveToBust +
                                " consecutive losses)",
                        },
                        {
                            icon: "fa-brain",
                            label: "Kelly Optimal Bet",
                            value: fmtPct(r.kellyPct) + " of bankroll",
                            type: r.kellyPct > 0 ? "positive" : "neutral",
                            bar: r.kellyPct,
                            sub: "Kelly = " + fmt$(r.kellyDollars),
                        },
                        {
                            icon: "fa-chart-simple",
                            label: "P(profitable) " + r.N + " bets",
                            value: fmtPct(r.profitablePct),
                            type:
                                r.profitablePct >= 50 ? "positive" : "negative",
                            bar: r.profitablePct,
                            sub: "Chance of profit after " + r.N + " bets",
                        },
                    ];
                    el.statsGrid.innerHTML = "";
                    items.forEach(function (item) {
                        var div = document.createElement("div");
                        div.className = "stat-card stat-" + item.type;
                        div.innerHTML =
                            '<div class="stat-header">' +
                            '<span class="stat-label">' +
                            item.label +
                            "</span>" +
                            '<i class="fa-solid ' +
                            item.icon +
                            '"></i>' +
                            "</div>" +
                            '<div class="stat-value">' +
                            item.value +
                            "</div>" +
                            '<div class="stat-minibar"><div class="stat-minibar-fill" style="width:' +
                            clampBar(item.bar) +
                            '%;"></div></div>' +
                            '<div class="stat-sub">' +
                            item.sub +
                            "</div>";
                        el.statsGrid.appendChild(div);
                    });
                }
                function buildMartingale(r) {
                    var lastRow = r.martingaleRows[
                        r.martingaleRows.length - 1
                    ] || { betAmount: 0, cumulativeLoss: 0, netOnWin: 0 };
                    el.martingaleBet.textContent = fmt$(lastRow.betAmount);
                    el.martingaleTotalLoss.textContent = fmt$(
                        lastRow.cumulativeLoss,
                    );
                    el.martingaleProfit.textContent = fmt$(lastRow.netOnWin);
                    el.martingaleFeasible.textContent = r.martingaleFeasible
                        ? "Yes"
                        : "No - exceeds balance!";
                    el.martingaleFeasible.className =
                        "ms-value " +
                        (r.martingaleFeasible
                            ? "martingale-feasible"
                            : "martingale-infeasible");
                    el.martingaleTableBody.innerHTML = "";
                    r.martingaleRows.forEach(function (row) {
                        var tr = document.createElement("tr");
                        tr.innerHTML =
                            '<td class="loss-count">' +
                            row.lossNum +
                            "</td>" +
                            '<td class="bet-amount">' +
                            fmt$(row.betAmount) +
                            "</td>" +
                            '<td class="total-loss">' +
                            fmt$(row.cumulativeLoss) +
                            "</td>" +
                            '<td class="recovery-profit">' +
                            fmt$(row.netOnWin) +
                            "</td>";
                        el.martingaleTableBody.appendChild(tr);
                    });
                }
                function buildGrowth(r) {
                    el.growthBetCount.textContent = r.N;
                    el.growthBalance.textContent = fmt$(r.expectedBalance);
                    el.growthProfitable.textContent = fmtPct(r.profitablePct);
                    el.growthProfitable.style.color =
                        r.profitablePct >= 50 ? "var(--green)" : "var(--red)";
                    el.growthOutcome.textContent = fmt$(r.mostLikelyOutcome);
                    el.growthStdDev.textContent = fmt$(r.sigmaTotal);
                    el.growthSubN.textContent = r.N;
                    el.growthSubEV.textContent = fmt$(r.totalEV);
                    el.growthSubSigma.textContent = fmt$(r.sigmaTotal);
                }
                function rebuildCharts(r) {
                    if (!window.Chart && typeof Chart === "undefined") return;
                    var C = window.Chart || Chart;
                    if (!C) return;
                    if (chartTimer) {
                        clearTimeout(chartTimer);
                        chartTimer = null;
                    }
                    chartTimer = setTimeout(function () {
                        chartTimer = null;
                        chartWinProb = destroyChart(chartWinProb);
                        chartRiskOfRuin = destroyChart(chartRiskOfRuin);
                        chartSimulation = destroyChart(chartSimulation);
                        drawWinProbChart(r, C);
                        drawRiskOfRuinChart(r, C);
                        drawSimulationChart(r, C);
                    }, 250);
                }
                function drawWinProbChart(r, C) {
                    var ctx = $("chartWinProb");
                    if (!ctx) return;
                    ctx = ctx.getContext("2d");
                    var labels = [];
                    var data = [];
                    var hLine = [];
                    var hVal = r.h;
                    for (var m = 1; m <= 100; m += 0.5) {
                        var wp = Math.max(0, ((1 - hVal / 100) / m) * 100);
                        labels.push(m);
                        data.push(wp);
                        hLine.push(hVal);
                    }
                    chartWinProb = new C(ctx, {
                        type: "line",
                        data: {
                            labels: labels,
                            datasets: [
                                {
                                    label: "Win Probability %",
                                    data: data,
                                    borderColor: "#f0b429",
                                    backgroundColor: "rgba(240, 180, 41, 0.1)",
                                    fill: true,
                                    tension: 0.4,
                                    pointRadius: 0,
                                    borderWidth: 2,
                                },
                                {
                                    label: "House Edge % (reference)",
                                    data: hLine,
                                    borderColor: "#ef4444",
                                    borderDash: [4, 4],
                                    borderWidth: 1.5,
                                    pointRadius: 0,
                                    fill: false,
                                },
                            ],
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    labels: {
                                        color: "#8a8a8a",
                                        font: { family: "Inter", size: 11 },
                                    },
                                },
                                tooltip: {
                                    callbacks: {
                                        label: function (ctx) {
                                            return (
                                                ctx.dataset.label +
                                                ": " +
                                                ctx.parsed.y.toFixed(2) +
                                                "%"
                                            );
                                        },
                                    },
                                },
                            },
                            scales: {
                                x: {
                                    title: {
                                        display: true,
                                        text: "Multiplier (x)",
                                        color: "#5a5a5a",
                                        font: { family: "Inter" },
                                    },
                                    ticks: {
                                        color: "#5a5a5a",
                                        maxTicksLimit: 10,
                                    },
                                    grid: { color: "rgba(255,255,255,0.04)" },
                                },
                                y: {
                                    title: {
                                        display: true,
                                        text: "Win Probability (%)",
                                        color: "#5a5a5a",
                                        font: { family: "Inter" },
                                    },
                                    ticks: { color: "#5a5a5a" },
                                    grid: { color: "rgba(255,255,255,0.04)" },
                                    min: 0,
                                },
                            },
                        },
                    });
                }
                function drawRiskOfRuinChart(r, C) {
                    var ctx = $("chartRiskOfRuin");
                    if (!ctx) return;
                    ctx = ctx.getContext("2d");
                    var K = r.consecutiveToBust;
                    var q = r.lossProb;
                    var maxN = 500;
                    var labels = [];
                    var data = [];
                    var qK = Math.pow(Math.max(0, q), K);
                    for (var n = 1; n <= maxN; n++) {
                        labels.push(n);
                        var prob = 0;
                        if (n >= K && qK > 0) {
                            prob = 1 - Math.pow(1 - qK, n - K + 1);
                            if (prob > 1) prob = 1;
                            if (prob < 0) prob = 0;
                        }
                        data.push(prob * 100);
                    }
                    chartRiskOfRuin = new C(ctx, {
                        type: "line",
                        data: {
                            labels: labels,
                            datasets: [
                                {
                                    label: "Cumulative P(bust) %",
                                    data: data,
                                    borderColor: "#ef4444",
                                    backgroundColor: "rgba(239, 68, 68, 0.15)",
                                    fill: true,
                                    tension: 0.3,
                                    pointRadius: 0,
                                    borderWidth: 2,
                                },
                            ],
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    labels: {
                                        color: "#8a8a8a",
                                        font: { family: "Inter", size: 11 },
                                    },
                                },
                                tooltip: {
                                    callbacks: {
                                        label: function (ctx) {
                                            return (
                                                "P(bust): " +
                                                ctx.parsed.y.toFixed(4) +
                                                "%"
                                            );
                                        },
                                    },
                                },
                            },
                            scales: {
                                x: {
                                    title: {
                                        display: true,
                                        text: "Number of Bets",
                                        color: "#5a5a5a",
                                        font: { family: "Inter" },
                                    },
                                    ticks: {
                                        color: "#5a5a5a",
                                        maxTicksLimit: 10,
                                    },
                                    grid: { color: "rgba(255,255,255,0.04)" },
                                },
                                y: {
                                    title: {
                                        display: true,
                                        text: "Probability of Bust (%)",
                                        color: "#5a5a5a",
                                        font: { family: "Inter" },
                                    },
                                    ticks: { color: "#5a5a5a" },
                                    grid: { color: "rgba(255,255,255,0.04)" },
                                    min: 0,
                                },
                            },
                        },
                    });
                }
                function drawSimulationChart(r, C) {
                    var ctx = $("chartSimulation");
                    if (!ctx) return;
                    ctx = ctx.getContext("2d");
                    var N = Math.min(r.N, 500);
                    var trials = 5;
                    var colors = [
                        "#22c55e",
                        "#3b82f6",
                        "#f0b429",
                        "#a855f7",
                        "#ec4899",
                    ];
                    var datasets = [];
                    for (var t = 0; t < trials; t++) {
                        var bal = r.bal;
                        var path = [bal];
                        for (var i = 0; i < N; i++) {
                            if (bal <= 0) {
                                path.push(0);
                                continue;
                            }
                            var roll = Math.random();
                            if (roll < r.winProb) {
                                bal += r.winAmount;
                            } else {
                                bal -= r.lossAmount;
                            }
                            if (bal < 0) bal = 0;
                            path.push(bal);
                        }
                        datasets.push({
                            label: "Path " + (t + 1),
                            data: path,
                            borderColor: colors[t % colors.length],
                            backgroundColor: "transparent",
                            borderWidth: 1.8,
                            pointRadius: 0,
                            tension: 0.2,
                        });
                    }
                    var evPath = [];
                    for (var i = 0; i <= N; i++) {
                        evPath.push(r.bal + r.evPerBet * i);
                    }
                    datasets.push({
                        label: "Expected Value",
                        data: evPath,
                        borderColor: "rgba(255,255,255,0.3)",
                        backgroundColor: "transparent",
                        borderWidth: 1.5,
                        borderDash: [6, 4],
                        pointRadius: 0,
                    });
                    var simLabels = [];
                    for (var i = 0; i <= N; i++) {
                        simLabels.push(i);
                    }
                    chartSimulation = new C(ctx, {
                        type: "line",
                        data: { labels: simLabels, datasets: datasets },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    labels: {
                                        color: "#8a8a8a",
                                        font: { family: "Inter", size: 10 },
                                        boxWidth: 14,
                                        padding: 8,
                                    },
                                },
                            },
                            scales: {
                                x: {
                                    title: {
                                        display: true,
                                        text: "Bet Number",
                                        color: "#5a5a5a",
                                        font: { family: "Inter" },
                                    },
                                    ticks: {
                                        color: "#5a5a5a",
                                        maxTicksLimit: 10,
                                    },
                                    grid: { color: "rgba(255,255,255,0.04)" },
                                },
                                y: {
                                    title: {
                                        display: true,
                                        text: "Balance ($)",
                                        color: "#5a5a5a",
                                        font: { family: "Inter" },
                                    },
                                    ticks: {
                                        color: "#5a5a5a",
                                        callback: function (v) {
                                            return "$" + v;
                                        },
                                    },
                                    grid: { color: "rgba(255,255,255,0.04)" },
                                    min: 0,
                                },
                            },
                        },
                    });
                }
                function updateAll() {
                    var vals = getValues();
                    var results = calculate(vals);
                    buildStatCards(results);
                    buildMartingale(results);
                    buildGrowth(results);
                    rebuildCharts(results);
                }
                var inputKeys = [
                    "balance",
                    "bet",
                    "multiplier",
                    "houseEdge",
                    "numBets",
                    "martingaleLosses",
                ];
                inputKeys.forEach(function (key) {
                    var field = el[key];
                    if (field && field.tagName === "INPUT") {
                        field.addEventListener("input", updateAll);
                    }
                });
                var resizeTimer = null;
                window.addEventListener("resize", function () {
                    if (resizeTimer) clearTimeout(resizeTimer);
                    resizeTimer = setTimeout(function () {
                        var vals = getValues();
                        var results = calculate(vals);
                        rebuildCharts(results);
                    }, 400);
                });
                function doInit() {
                    updateAll();
                }
                if (window.Chart || typeof Chart !== "undefined") {
                    doInit();
                } else {
                    var pollTimer = setInterval(function () {
                        if (window.Chart || typeof Chart !== "undefined") {
                            clearInterval(pollTimer);
                            doInit();
                        }
                    }, 80);
                    setTimeout(function () {
                        clearInterval(pollTimer);
                        doInit();
                    }, 10000);
                }
            })();
            function toggleAccordion(header) {
                var item = header.parentElement;
                item.classList.toggle("open");
            }
        </script>
    </body>
</html>

```


## Assistant

<thinking>
Good, fixed the HTML typo. Now let me verify the file exists and has a reasonable size, then create the README with deployment instructions.
</thinking>

**Tool Call: ls -lh "ProbablyFair/limbo-calculator/"**
Status: Completed

Terminal:
```
ls: cannot access 'ProbablyFair/limbo-calculator/': No such file or directory




```


## Assistant

<thinking>
Hmm, the path might be wrong. The root directory is `ProbablyFair`, and my file is at `ProbablyFair/limbo-calculator/index.html`. Let me check.
</thinking>

**Tool Call: List the `ProbablyFair` directory's contents**
Status: Completed

# Folders:
ProbablyFair\limbo-calculator


## Assistant

<thinking>
OK, so the directory `ProbablyFair\limbo-calculator` exists. Let me check the files inside.
</thinking>

**Tool Call: List the `ProbablyFair/limbo-calculator` directory's contents**
Status: Completed


# Files:
ProbablyFair\limbo-calculator\index.html


## Assistant

<thinking>
The file exists. Now let me create the README with deployment instructions and ideas.

Let me also check the file size to confirm it's substantial.
</thinking>

**Tool Call: wc -l "limbo-calculator/index.html"**
Status: Completed

Terminal:
```
2132 limbo-calculator/index.html





```


## Assistant

<thinking>
The file has 2132 lines? Let me read it again with the line count to see if there's extra content. Actually, the `read_file` earlier showed up to line 1085 (the end of the file). But now `wc -l` says 2132. That seems odd. Let me check.

Wait, `wc -l` counts newlines. `read_file` is showing the file contents with line numbers, and earlier I read through the whole file up to the closing `</html>` at the end. The last line I saw was line 1085 with `</html>`.

Hmm, let me check the file again to see what's going on.
</thinking>

**Tool Call: Read file `limbo-calculator\index.html` (from line 1080)**
Status: Completed

```ProbablyFair/limbo-calculator/index.html
  1080	                            >
  1081	                                After <span id="growthSubN">100</span> bets,
  1082	                                your EV is
  1083	                                <span id="growthSubEV" style="color: var(--red)"
  1084	                                    >-</span
  1085	                                >.
  1086	                            </p>
  1087	                            <p
  1088	                                style="
  1089	                                    color: var(--text-muted);
  1090	                                    font-size: 0.8rem;
  1091	                                "
  1092	                            >
  1093	                                About 68% of outcomes fall within +/- 1 sigma
  1094	                                (<span id="growthSubSigma">-</span>).
  1095	                            </p>
  1096	                        </div>
  1097	                    </div>
  1098	                </div>
  1099	            </section>
  1100	            <section class="mt-32">
  1101	                <div class="section-header">
  1102	                    <i class="fa-solid fa-circle-info"></i>
  1103	                    <h2>How It Works</h2>
  1104	                    <span>The math explained</span>
  1105	                </div>
  1106	                <div class="accordion" id="accordion">
  1107	                    <div class="accordion-item open">
  1108	                        <div
  1109	                            class="accordion-header"
  1110	                            onclick="toggleAccordion(this)"
  1111	                        >
  1112	                            <h3>
  1113	                                <i class="fa-solid fa-question-circle"></i> What
  1114	                                Is Limbo?
  1115	                            </h3>
  1116	                            <i
  1117	                                class="fa-solid fa-chevron-down accordion-icon"
  1118	                            ></i>
  1119	                        </div>
  1120	                        <div class="accordion-body">
  1121	                            <p>
  1122	                                Limbo is a casino game where you set a target
  1123	                                payout multiplier (e.g. 2x, 10x, 50x) and the
  1124	                                game generates a random number. If that number
  1125	                                is below a threshold determined by your
  1126	                                multiplier and the house edge, you win --
  1127	                                otherwise, you lose your bet.
  1128	                            </p>
  1129	                            <p>
  1130	                                The higher the multiplier you choose, the lower
  1131	                                your probability of winning, but the larger the
  1132	                                payout if you do win. It is a direct trade-off
  1133	                                between risk and reward.
  1134	                            </p>
  1135	                        </div>
  1136	                    </div>
  1137	                    <div class="accordion-item">
  1138	                        <div
  1139	                            class="accordion-header"
  1140	                            onclick="toggleAccordion(this)"
  1141	                        >
  1142	                            <h3>
  1143	                                <i class="fa-solid fa-calculator"></i> Win
  1144	                                Probability and Multiplier
  1145	                            </h3>
  1146	                            <i
  1147	                                class="fa-solid fa-chevron-down accordion-icon"
  1148	                            ></i>
  1149	                        </div>
  1150	                        <div class="accordion-body">
  1151	                            <p>
  1152	                                In a fair game (0% house edge), the win
  1153	                                probability for a multiplier m is simply:
  1154	                            </p>
  1155	                            <div class="math-block">P(win) = 1 / m</div>
  1156	                            <p>
  1157	                                For example, at 2x you would have a 50% chance.
  1158	                                With a house edge h, the casino takes a cut,
  1159	                                reducing your odds:
  1160	                            </p>
  1161	                            <div class="math-block">
  1162	                                P(win) = (1 - h/100) / m
  1163	                            </div>
  1164	                            <p>
  1165	                                So at 2x with a 1% house edge, your true win
  1166	                                probability is (1 - 0.01) / 2 = 49.5% -- not
  1167	                                50%. The house edge compounds further at higher
  1168	                                multipliers.
  1169	                            </p>
  1170	                        </div>
  1171	                    </div>
  1172	                    <div class="accordion-item">
  1173	                        <div
  1174	                            class="accordion-header"
  1175	                            onclick="toggleAccordion(this)"
  1176	                        >
  1177	                            <h3>
  1178	                                <i class="fa-solid fa-scale-balanced"></i> House
  1179	                                Edge Explained
  1180	                            </h3>
  1181	                            <i
  1182	                                class="fa-solid fa-chevron-down accordion-icon"
  1183	                            ></i>
  1184	                        </div>
  1185	                        <div class="accordion-body">
  1186	                            <p>
  1187	                                The house edge is the mathematical advantage the
  1188	                                casino has over you on every bet. It is the
  1189	                                percentage of each wager the casino expects to
  1190	                                keep on average over the long run.
  1191	                            </p>
  1192	                            <p>
  1193	                                In the limbo model, a 1% house edge means your
  1194	                                expected return is 99% of your bet:
  1195	                            </p>
  1196	                            <div class="math-block">
  1197	                                EV per bet = -bet x (house edge / 100)
  1198	                            </div>
  1199	                            <p>
  1200	                                At $10 per bet with 1% house edge, your expected
  1201	                                loss per bet is just $0.10. But over thousands
  1202	                                of bets, this adds up -- the house edge grinds
  1203	                                your bankroll down steadily.
  1204	                            </p>
  1205	                            <p>
  1206	                                This is why no betting system or strategy can
  1207	                                overcome a negative expectation game in the long
  1208	                                run.
  1209	                            </p>
  1210	                        </div>
  1211	                    </div>
  1212	                    <div class="accordion-item">
  1213	                        <div
  1214	                            class="accordion-header"
  1215	                            onclick="toggleAccordion(this)"
  1216	                        >
  1217	                            <h3>
  1218	                                <i class="fa-solid fa-triangle-exclamation"></i>
  1219	                                Risk of Ruin
  1220	                            </h3>
  1221	                            <i
  1222	                                class="fa-solid fa-chevron-down accordion-icon"
  1223	                            ></i>
  1224	                        </div>
  1225	                        <div class="accordion-body">
  1226	                            <p>
  1227	                                Risk of ruin measures the probability that you
  1228	                                will lose your entire bankroll before you stop
  1229	                                playing. It is one of the most important
  1230	                                concepts in gambling mathematics.
  1231	                            </p>
  1232	                            <p>
  1233	                                If you have a balance of $1,000 and bet $10 each
  1234	                                round, you need k = 100 consecutive losses to
  1235	                                bust. The probability of this happening in a
  1236	                                single attempt is:
  1237	                            </p>
  1238	                            <div class="math-block">
  1239	                                P(instant bust) = (loss probability)^k
  1240	                            </div>
  1241	                            <p>
  1242	                                Even if this seems small, the risk grows the
  1243	                                more bets you place. After N bets, the
  1244	                                cumulative probability of experiencing a run of
  1245	                                k consecutive losses somewhere within those N
  1246	                                bets is captured by the Risk of Ruin Curve. The
  1247	                                longer you play, the more likely you are to
  1248	                                eventually hit a devastating losing streak.
  1249	                            </p>
  1250	                        </div>
  1251	                    </div>
  1252	                    <div class="accordion-item">
  1253	                        <div
  1254	                            class="accordion-header"
  1255	                            onclick="toggleAccordion(this)"
  1256	                        >
  1257	                            <h3>
  1258	                                <i class="fa-solid fa-brain"></i> Kelly
  1259	                                Criterion
  1260	                            </h3>
  1261	                            <i
  1262	                                class="fa-solid fa-chevron-down accordion-icon"
  1263	                            ></i>
  1264	                        </div>
  1265	                        <div class="accordion-body">
  1266	                            <p>
  1267	                                The Kelly criterion is a mathematical formula
  1268	                                that determines the optimal fraction of your
  1269	                                bankroll to bet on a positive-expectation wager
  1270	                                for maximizing long-term growth.
  1271	                            </p>
  1272	                            <p>
  1273	                                For a bet with win probability p and payout
  1274	                                multiplier m:
  1275	                            </p>
  1276	                            <div class="math-block">
  1277	                                f* = (p x m - 1) / (m - 1)
  1278	                            </div>
  1279	                            <p>
  1280	                                In any casino game with a built-in house edge,
  1281	                                your expected value is negative, so the Kelly
  1282	                                fraction is negative -- meaning the
  1283	                                mathematically optimal bet is $0. The Kelly
  1284	                                criterion simply confirms what the math already
  1285	                                tells us: you cannot systematically profit from
  1286	                                negative-expectation games.
  1287	                            </p>
  1288	                            <p>
  1289	                                Kelly is most useful for positive-expectation
  1290	                                scenarios (sports betting with better odds,
  1291	                                poker, or investment decisions). In a casino
  1292	                                limbo game, it serves as a cautionary tool.
  1293	                            </p>
  1294	                        </div>
  1295	                    </div>
  1296	                    <div class="accordion-item">
  1297	                        <div
  1298	                            class="accordion-header"
  1299	                            onclick="toggleAccordion(this)"
  1300	                        >
  1301	                            <h3>
  1302	                                <i class="fa-solid fa-arrows-rotate"></i>
  1303	                                Martingale and Betting Systems
  1304	                            </h3>
  1305	                            <i
  1306	                                class="fa-solid fa-chevron-down accordion-icon"
  1307	                            ></i>
  1308	                        </div>
  1309	                        <div class="accordion-body">
  1310	                            <p>
  1311	                                The Martingale system involves increasing your
  1312	                                bet after each loss so that a single win
  1313	                                recovers all previous losses plus a small
  1314	                                profit.
  1315	                            </p>
  1316	                            <p>
  1317	                                For a limbo game with multiplier m, the required
  1318	                                bet after n consecutive losses is:
  1319	                            </p>
  1320	                            <div class="math-block">
  1321	                                bet(n) = initial_bet x (m / (m - 1))^n
  1322	                            </div>
  1323	                            <p>
  1324	                                While this seems promising, Martingale has
  1325	                                critical flaws:
  1326	                            </p>
  1327	                            <ul>
  1328	                                <li>
  1329	                                    Bets grow exponentially -- after just 10
  1330	                                    losses at 2x, your bet is 1,024x the
  1331	                                    starting amount
  1332	                                </li>
  1333	                                <li>
  1334	                                    Table limits or insufficient balance will
  1335	                                    stop the progression
  1336	                                </li>
  1337	                                <li>
  1338	                                    A long losing streak can wipe out your
  1339	                                    entire bankroll
  1340	                                </li>
  1341	                                <li>
  1342	                                    Even with infinite wealth, the house edge
  1343	                                    ensures negative expected value
  1344	                                </li>
  1345	                            </ul>
  1346	                            <p>
  1347	                                No betting system can overcome a
  1348	                                negative-expectation game. Systems just change
  1349	                                the distribution of outcomes (frequent small
  1350	                                wins vs. rare large losses) without changing the
  1351	                                expected value.
  1352	                            </p>
  1353	                        </div>
  1354	                    </div>
  1355	                </div>
  1356	            </section>
  1357	        </main>
  1358	        <footer>
  1359	            <div class="container">
  1360	                <p>
  1361	                    <i
  1362	                        class="fa-solid fa-triangle-exclamation"
  1363	                        style="color: var(--accent); margin-right: 6px"
  1364	                    ></i>
  1365	                    Built for <strong>educational purposes only</strong>.
  1366	                    Gambling involves financial risk. Never gamble with money
  1367	                    you cannot afford to lose. The house always has an edge.
  1368	                </p>
  1369	                <div class="footer-icons">
  1370	                    <a
  1371	                        href="https://github.com"
  1372	                        target="_blank"
  1373	                        rel="noopener"
  1374	                        title="View on GitHub"
  1375	                    >
  1376	                        <i class="fa-brands fa-github"></i>
  1377	                    </a>
  1378	                    <a
  1379	                        href="#"
  1380	                        onclick="
  1381	                            event.preventDefault();
  1382	                            document
  1383	                                .getElementById('input-section')
  1384	                                .scrollIntoView({ behavior: 'smooth' });
  1385	                        "
  1386	                        title="Back to top"
  1387	                    >
  1388	                        <i class="fa-solid fa-arrow-up"></i>
  1389	                    </a>
  1390	                </div>
  1391	                <p style="margin-top: 8px; font-size: 0.72rem">
  1392	                    Limbo Calculator &middot; Mathematical analysis tool
  1393	                </p>
  1394	            </div>
  1395	        </footer>
  1396	        <script>
  1397	            (function () {
  1398	                "use strict";
  1399	                function $(id) {
  1400	                    return document.getElementById(id);
  1401	                }
  1402	                function fmt$(val) {
  1403	                    var sign = val < 0 ? "-" : "";
  1404	                    return sign + "$" + Math.abs(val).toFixed(2);
  1405	                }
  1406	                function fmtPct(val) {
  1407	                    return val.toFixed(2) + "%";
  1408	                }
  1409	                function fmt(val, dec) {
  1410	                    if (dec === undefined) dec = 2;
  1411	                    return Number(val).toFixed(dec);
  1412	                }
  1413	                function normalCDF(x) {
  1414	                    if (x < -10) return 0;
  1415	                    if (x > 10) return 1;
  1416	                    var a1 = 0.254829592;
  1417	                    var a2 = -0.284496736;
  1418	                    var a3 = 1.421413741;
  1419	                    var a4 = -1.453152027;
  1420	                    var a5 = 1.061405429;
  1421	                    var p = 0.3275911;
  1422	                    var sign = x < 0 ? -1 : 1;
  1423	                    var absX = Math.abs(x);
  1424	                    var t = 1 / (1 + p * absX);
  1425	                    var y =
  1426	                        1 -
  1427	                        ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) *
  1428	                            t *
  1429	                            Math.exp((-absX * absX) / 2);
  1430	                    return 0.5 * (1 + sign * y);
  1431	                }
  1432	                var el = {
  1433	                    balance: $("balance"),
  1434	                    bet: $("bet"),
  1435	                    multiplier: $("multiplier"),
  1436	                    houseEdge: $("houseEdge"),
  1437	                    numBets: $("numBets"),
  1438	                    martingaleLosses: $("martingaleLosses"),
  1439	                    statsGrid: $("statsGrid"),
  1440	                    martingaleBet: $("martingaleBet"),
  1441	                    martingaleTotalLoss: $("martingaleTotalLoss"),
  1442	                    martingaleProfit: $("martingaleProfit"),
  1443	                    martingaleFeasible: $("martingaleFeasible"),
  1444	                    martingaleTableBody: $("martingaleTableBody"),
  1445	                    growthBetCount: $("growthBetCount"),
  1446	                    growthBalance: $("growthBalance"),
  1447	                    growthProfitable: $("growthProfitable"),
  1448	                    growthOutcome: $("growthOutcome"),
  1449	                    growthStdDev: $("growthStdDev"),
  1450	                    growthSubN: $("growthSubN"),
  1451	                    growthSubEV: $("growthSubEV"),
  1452	                    growthSubSigma: $("growthSubSigma"),
  1453	                };
  1454	                var chartWinProb = null;
  1455	                var chartRiskOfRuin = null;
  1456	                var chartSimulation = null;
  1457	                var chartTimer = null;
  1458	                function destroyChart(ch) {
  1459	                    if (ch) {
  1460	                        try {
  1461	                            ch.destroy();
  1462	                        } catch (e) {}
  1463	                    }
  1464	                    return null;
  1465	                }
  1466	                function getValues() {
  1467	                    var balance = parseFloat(el.balance.value) || 0;
  1468	                    var bet = parseFloat(el.bet.value) || 0;
  1469	                    var multiplier = parseFloat(el.multiplier.value) || 1.01;
  1470	                    var houseEdge = parseFloat(el.houseEdge.value) || 0;
  1471	                    var numBets = parseInt(el.numBets.value) || 1;
  1472	                    var martingaleLosses =
  1473	                        parseInt(el.martingaleLosses.value) || 1;
  1474	                    if (bet < 0) bet = 0;
  1475	                    if (multiplier < 1.01) multiplier = 1.01;
  1476	                    if (houseEdge < 0) houseEdge = 0;
  1477	                    if (numBets < 1) numBets = 1;
  1478	                    if (martingaleLosses < 1) martingaleLosses = 1;
  1479	                    if (martingaleLosses > 10) martingaleLosses = 10;
  1480	                    if (balance < 0) balance = 0;
  1481	                    return {
  1482	                        balance: balance,
  1483	                        bet: bet,
  1484	                        multiplier: multiplier,
  1485	                        houseEdge: houseEdge,
  1486	                        numBets: numBets,
  1487	                        martingaleLosses: martingaleLosses,
  1488	                    };
  1489	                }
  1490	                function calculate(v) {
  1491	                    var bal = v.balance;
  1492	                    var bet = v.bet;
  1493	                    var m = v.multiplier;
  1494	                    var h = v.houseEdge;
  1495	                    var N = v.numBets;
  1496	                    var winProb = (1 - h / 100) / m;
  1497	                    var winProbPct = winProb * 100;
  1498	                    var lossProb = 1 - winProb;
  1499	                    var lossProbPct = lossProb * 100;
  1500	                    var houseEdgeContrib = h;
  1501	                    var evPerBet = winProb * bet * (m - 1) - lossProb * bet;
  1502	                    var evRatio = winProb * m - 1;
  1503	                    var evRatioPct = evRatio * 100;
  1504	                    var evPer1000 = evPerBet * 1000;
  1505	                    var consecutiveToBust = Math.ceil(bal / bet);
  1506	                    if (!isFinite(consecutiveToBust) || consecutiveToBust < 1)
  1507	                        consecutiveToBust = 1;
  1508	                    var pBust = 0;
  1509	                    if (bet > 0 && bal > 0 && isFinite(consecutiveToBust)) {
  1510	                        pBust = Math.pow(
  1511	                            Math.max(0, lossProb),
  1512	                            consecutiveToBust,
  1513	                        );
  1514	                    }
  1515	                    var pBustPct = pBust * 100;
  1516	                    var kellyFraction = (winProb * m - 1) / (m - 1);
  1517	                    if (!isFinite(kellyFraction) || kellyFraction < 0)
  1518	                        kellyFraction = 0;
  1519	                    var kellyPct = kellyFraction * 100;
  1520	                    var kellyDollars = kellyFraction * bal;
  1521	                    var totalEV = evPerBet * N;
  1522	                    var expectedBalance = bal + totalEV;
  1523	                    var winAmount = bet * (m - 1);
  1524	                    var lossAmount = bet;
  1525	                    var variancePerBet =
  1526	                        winProb * Math.pow(winAmount - evPerBet, 2) +
  1527	                        lossProb * Math.pow(-lossAmount - evPerBet, 2);
  1528	                    var sigmaPerBet = Math.sqrt(Math.max(0, variancePerBet));
  1529	                    var sigmaTotal = Math.sqrt(N) * sigmaPerBet;
  1530	                    var profitablePct = 0;
  1531	                    if (sigmaTotal > 1e-12) {
  1532	                        var z = (0 - totalEV) / sigmaTotal;
  1533	                        profitablePct = (1 - normalCDF(z)) * 100;
  1534	                    } else {
  1535	                        profitablePct =
  1536	                            totalEV > 0 ? 100 : totalEV < 0 ? 0 : 50;
  1537	                    }
  1538	                    if (profitablePct < 0) profitablePct = 0;
  1539	                    if (profitablePct > 100) profitablePct = 100;
  1540	                    var mostLikelyOutcome = totalEV;
  1541	                    var martingaleRows = [];
  1542	                    var growthFactor = m / (m - 1);
  1543	                    var cumulativeLoss = 0;
  1544	                    for (var i = 1; i <= v.martingaleLosses; i++) {
  1545	                        var martBet = bet * Math.pow(growthFactor, i - 1);
  1546	                        if (!isFinite(martBet)) martBet = Infinity;
  1547	                        cumulativeLoss += martBet;
  1548	                        var netOnWin = martBet * m - cumulativeLoss;
  1549	                        if (!isFinite(netOnWin)) netOnWin = -Infinity;
  1550	                        martingaleRows.push({
  1551	                            lossNum: i,
  1552	                            betAmount: martBet,
  1553	                            cumulativeLoss: cumulativeLoss,
  1554	                            netOnWin: netOnWin,
  1555	                        });
  1556	                    }
  1557	                    var lastRow = martingaleRows[martingaleRows.length - 1] || {
  1558	                        betAmount: 0,
  1559	                        cumulativeLoss: 0,
  1560	                        netOnWin: 0,
  1561	                    };
  1562	                    var martingaleFeasible =
  1563	                        lastRow.betAmount <= bal && isFinite(lastRow.betAmount);
  1564	                    return {
  1565	                        winProb: winProb,
  1566	                        winProbPct: winProbPct,
  1567	                        lossProb: lossProb,
  1568	                        lossProbPct: lossProbPct,
  1569	                        houseEdgeContrib: houseEdgeContrib,
  1570	                        evPerBet: evPerBet,
  1571	                        evRatio: evRatio,
  1572	                        evRatioPct: evRatioPct,
  1573	                        evPer1000: evPer1000,
  1574	                        consecutiveToBust: consecutiveToBust,
  1575	                        pBust: pBust,
  1576	                        pBustPct: pBustPct,
  1577	                        kellyFraction: kellyFraction,
  1578	                        kellyPct: kellyPct,
  1579	                        kellyDollars: kellyDollars,
  1580	                        expectedBalance: expectedBalance,
  1581	                        totalEV: totalEV,
  1582	                        sigmaPerBet: sigmaPerBet,
  1583	                        sigmaTotal: sigmaTotal,
  1584	                        profitablePct: profitablePct,
  1585	                        mostLikelyOutcome: mostLikelyOutcome,
  1586	                        martingaleRows: martingaleRows,
  1587	                        martingaleFeasible: martingaleFeasible,
  1588	                        growthFactor: growthFactor,
  1589	                        winAmount: winAmount,
  1590	                        lossAmount: lossAmount,
  1591	                        variancePerBet: variancePerBet,
  1592	                        N: N,
  1593	                        m: m,
  1594	                        h: h,
  1595	                        bet: bet,
  1596	                        bal: bal,
  1597	                    };
  1598	                }
  1599	                function buildStatCards(r) {
  1600	                    function pctSmall(val) {
  1601	                        if (val < 0.0001) return "< 0.0001%";
  1602	                        if (val < 0.01) return fmt(val, 4) + "%";
  1603	                        return fmt(val, 2) + "%";
  1604	                    }
  1605	                    function clampBar(v) {
  1606	                        return Math.max(0, Math.min(100, v));
  1607	                    }
  1608	                    var items = [
  1609	                        {
  1610	                            icon: "fa-bullseye",
  1611	                            label: "Win Probability",
  1612	                            value: fmtPct(r.winProbPct),
  1613	                            type: "neutral",
  1614	                            bar: r.winProbPct,
  1615	                            sub: "Chance of winning a single bet",
  1616	                        },
  1617	                        {
  1618	                            icon: "fa-circle-xmark",
  1619	                            label: "Loss Probability",
  1620	                            value: fmtPct(r.lossProbPct),
  1621	                            type: "negative",
  1622	                            bar: r.lossProbPct,
  1623	                            sub: "Chance of losing a single bet",
  1624	                        },
  1625	                        {
  1626	                            icon: "fa-scissors",
  1627	                            label: "House Edge Cut",
  1628	                            value: fmtPct(r.houseEdgeContrib),
  1629	                            type: "neutral",
  1630	                            bar: Math.min((r.houseEdgeContrib / 20) * 100, 100),
  1631	                            sub: "Casino advantage per bet",
  1632	                        },
  1633	                        {
  1634	                            icon: "fa-coins",
  1635	                            label: "EV per Bet",
  1636	                            value: fmt$(r.evPerBet),
  1637	                            type: r.evPerBet >= 0 ? "positive" : "negative",
  1638	                            bar:
  1639	                                50 +
  1640	                                Math.max(-50, Math.min(50, r.evPerBet * 10)),
  1641	                            sub: "Average profit/loss per bet",
  1642	                        },
  1643	                        {
  1644	                            icon: "fa-percentage",
  1645	                            label: "EV Ratio",
  1646	                            value: fmtPct(r.evRatioPct),
  1647	                            type: r.evRatioPct >= 0 ? "positive" : "negative",
  1648	                            bar:
  1649	                                50 +
  1650	                                Math.max(-50, Math.min(50, r.evRatioPct * 50)),
  1651	                            sub: "Expected return per dollar bet",
  1652	                        },
  1653	                        {
  1654	                            icon: "fa-cubes",
  1655	                            label: "EV per 1,000 Bets",
  1656	                            value: fmt$(r.evPer1000),
  1657	                            type: r.evPer1000 >= 0 ? "positive" : "negative",
  1658	                            bar: 50 + Math.max(-50, Math.min(50, r.evPer1000)),
  1659	                            sub: "Projected outcome over 1,000 bets",
  1660	                        },
  1661	                        {
  1662	                            icon: "fa-triangle-exclamation",
  1663	                            label: "Losses to Bust",
  1664	                            value: r.consecutiveToBust,
  1665	                            type: "neutral",
  1666	                            bar: Math.min(r.consecutiveToBust / 5, 100),
  1667	                            sub: "Consecutive losses to empty bankroll",
  1668	                        },
  1669	                        {
  1670	                            icon: "fa-skull",
  1671	                            label: "Risk of Instant Bust",
  1672	                            value: pctSmall(r.pBustPct),
  1673	                            type: "negative",
  1674	                            bar: Math.min((r.pBustPct / 10) * 100, 100),
  1675	                            sub:
  1676	                                "P(" +
  1677	                                r.consecutiveToBust +
  1678	                                " consecutive losses)",
  1679	                        },
  1680	                        {
  1681	                            icon: "fa-brain",
  1682	                            label: "Kelly Optimal Bet",
  1683	                            value: fmtPct(r.kellyPct) + " of bankroll",
  1684	                            type: r.kellyPct > 0 ? "positive" : "neutral",
  1685	                            bar: r.kellyPct,
  1686	                            sub: "Kelly = " + fmt$(r.kellyDollars),
  1687	                        },
  1688	                        {
  1689	                            icon: "fa-chart-simple",
  1690	                            label: "P(profitable) " + r.N + " bets",
  1691	                            value: fmtPct(r.profitablePct),
  1692	                            type:
  1693	                                r.profitablePct >= 50 ? "positive" : "negative",
  1694	                            bar: r.profitablePct,
  1695	                            sub: "Chance of profit after " + r.N + " bets",
  1696	                        },
  1697	                    ];
  1698	                    el.statsGrid.innerHTML = "";
  1699	                    items.forEach(function (item) {
  1700	                        var div = document.createElement("div");
  1701	                        div.className = "stat-card stat-" + item.type;
  1702	                        div.innerHTML =
  1703	                            '<div class="stat-header">' +
  1704	                            '<span class="stat-label">' +
  1705	                            item.label +
  1706	                            "</span>" +
  1707	                            '<i class="fa-solid ' +
  1708	                            item.icon +
  1709	                            '"></i>' +
  1710	                            "</div>" +
  1711	                            '<div class="stat-value">' +
  1712	                            item.value +
  1713	                            "</div>" +
  1714	                            '<div class="stat-minibar"><div class="stat-minibar-fill" style="width:' +
  1715	                            clampBar(item.bar) +
  1716	                            '%;"></div></div>' +
  1717	                            '<div class="stat-sub">' +
  1718	                            item.sub +
  1719	                            "</div>";
  1720	                        el.statsGrid.appendChild(div);
  1721	                    });
  1722	                }
  1723	                function buildMartingale(r) {
  1724	                    var lastRow = r.martingaleRows[
  1725	                        r.martingaleRows.length - 1
  1726	                    ] || { betAmount: 0, cumulativeLoss: 0, netOnWin: 0 };
  1727	                    el.martingaleBet.textContent = fmt$(lastRow.betAmount);
  1728	                    el.martingaleTotalLoss.textContent = fmt$(
  1729	                        lastRow.cumulativeLoss,
  1730	                    );
  1731	                    el.martingaleProfit.textContent = fmt$(lastRow.netOnWin);
  1732	                    el.martingaleFeasible.textContent = r.martingaleFeasible
  1733	                        ? "Yes"
  1734	                        : "No - exceeds balance!";
  1735	                    el.martingaleFeasible.className =
  1736	                        "ms-value " +
  1737	                        (r.martingaleFeasible
  1738	                            ? "martingale-feasible"
  1739	                            : "martingale-infeasible");
  1740	                    el.martingaleTableBody.innerHTML = "";
  1741	                    r.martingaleRows.forEach(function (row) {
  1742	                        var tr = document.createElement("tr");
  1743	                        tr.innerHTML =
  1744	                            '<td class="loss-count">' +
  1745	                            row.lossNum +
  1746	                            "</td>" +
  1747	                            '<td class="bet-amount">' +
  1748	                            fmt$(row.betAmount) +
  1749	                            "</td>" +
  1750	                            '<td class="total-loss">' +
  1751	                            fmt$(row.cumulativeLoss) +
  1752	                            "</td>" +
  1753	                            '<td class="recovery-profit">' +
  1754	                            fmt$(row.netOnWin) +
  1755	                            "</td>";
  1756	                        el.martingaleTableBody.appendChild(tr);
  1757	                    });
  1758	                }
  1759	                function buildGrowth(r) {
  1760	                    el.growthBetCount.textContent = r.N;
  1761	                    el.growthBalance.textContent = fmt$(r.expectedBalance);
  1762	                    el.growthProfitable.textContent = fmtPct(r.profitablePct);
  1763	                    el.growthProfitable.style.color =
  1764	                        r.profitablePct >= 50 ? "var(--green)" : "var(--red)";
  1765	                    el.growthOutcome.textContent = fmt$(r.mostLikelyOutcome);
  1766	                    el.growthStdDev.textContent = fmt$(r.sigmaTotal);
  1767	                    el.growthSubN.textContent = r.N;
  1768	                    el.growthSubEV.textContent = fmt$(r.totalEV);
  1769	                    el.growthSubSigma.textContent = fmt$(r.sigmaTotal);
  1770	                }
  1771	                function rebuildCharts(r) {
  1772	                    if (!window.Chart && typeof Chart === "undefined") return;
  1773	                    var C = window.Chart || Chart;
  1774	                    if (!C) return;
  1775	                    if (chartTimer) {
  1776	                        clearTimeout(chartTimer);
  1777	                        chartTimer = null;
  1778	                    }
  1779	                    chartTimer = setTimeout(function () {
  1780	                        chartTimer = null;
  1781	                        chartWinProb = destroyChart(chartWinProb);
  1782	                        chartRiskOfRuin = destroyChart(chartRiskOfRuin);
  1783	                        chartSimulation = destroyChart(chartSimulation);
  1784	                        drawWinProbChart(r, C);
  1785	                        drawRiskOfRuinChart(r, C);
  1786	                        drawSimulationChart(r, C);
  1787	                    }, 250);
  1788	                }
  1789	                function drawWinProbChart(r, C) {
  1790	                    var ctx = $("chartWinProb");
  1791	                    if (!ctx) return;
  1792	                    ctx = ctx.getContext("2d");
  1793	                    var labels = [];
  1794	                    var data = [];
  1795	                    var hLine = [];
  1796	                    var hVal = r.h;
  1797	                    for (var m = 1; m <= 100; m += 0.5) {
  1798	                        var wp = Math.max(0, ((1 - hVal / 100) / m) * 100);
  1799	                        labels.push(m);
  1800	                        data.push(wp);
  1801	                        hLine.push(hVal);
  1802	                    }
  1803	                    chartWinProb = new C(ctx, {
  1804	                        type: "line",
  1805	                        data: {
  1806	                            labels: labels,
  1807	                            datasets: [
  1808	                                {
  1809	                                    label: "Win Probability %",
  1810	                                    data: data,
  1811	                                    borderColor: "#f0b429",
  1812	                                    backgroundColor: "rgba(240, 180, 41, 0.1)",
  1813	                                    fill: true,
  1814	                                    tension: 0.4,
  1815	                                    pointRadius: 0,
  1816	                                    borderWidth: 2,
  1817	                                },
  1818	                                {
  1819	                                    label: "House Edge % (reference)",
  1820	                                    data: hLine,
  1821	                                    borderColor: "#ef4444",
  1822	                                    borderDash: [4, 4],
  1823	                                    borderWidth: 1.5,
  1824	                                    pointRadius: 0,
  1825	                                    fill: false,
  1826	                                },
  1827	                            ],
  1828	                        },
  1829	                        options: {
  1830	                            responsive: true,
  1831	                            maintainAspectRatio: false,
  1832	                            plugins: {
  1833	                                legend: {
  1834	                                    labels: {
  1835	                                        color: "#8a8a8a",
  1836	                                        font: { family: "Inter", size: 11 },
  1837	                                    },
  1838	                                },
  1839	                                tooltip: {
  1840	                                    callbacks: {
  1841	                                        label: function (ctx) {
  1842	                                            return (
  1843	                                                ctx.dataset.label +
  1844	                                                ": " +
  1845	                                                ctx.parsed.y.toFixed(2) +
  1846	                                                "%"
  1847	                                            );
  1848	                                        },
  1849	                                    },
  1850	                                },
  1851	                            },
  1852	                            scales: {
  1853	                                x: {
  1854	                                    title: {
  1855	                                        display: true,
  1856	                                        text: "Multiplier (x)",
  1857	                                        color: "#5a5a5a",
  1858	                                        font: { family: "Inter" },
  1859	                                    },
  1860	                                    ticks: {
  1861	                                        color: "#5a5a5a",
  1862	                                        maxTicksLimit: 10,
  1863	                                    },
  1864	                                    grid: { color: "rgba(255,255,255,0.04)" },
  1865	                                },
  1866	                                y: {
  1867	                                    title: {
  1868	                                        display: true,
  1869	                                        text: "Win Probability (%)",
  1870	                                        color: "#5a5a5a",
  1871	                                        font: { family: "Inter" },
  1872	                                    },
  1873	                                    ticks: { color: "#5a5a5a" },
  1874	                                    grid: { color: "rgba(255,255,255,0.04)" },
  1875	                                    min: 0,
  1876	                                },
  1877	                            },
  1878	                        },
  1879	                    });
  1880	                }
  1881	                function drawRiskOfRuinChart(r, C) {
  1882	                    var ctx = $("chartRiskOfRuin");
  1883	                    if (!ctx) return;
  1884	                    ctx = ctx.getContext("2d");
  1885	                    var K = r.consecutiveToBust;
  1886	                    var q = r.lossProb;
  1887	                    var maxN = 500;
  1888	                    var labels = [];
  1889	                    var data = [];
  1890	                    var qK = Math.pow(Math.max(0, q), K);
  1891	                    for (var n = 1; n <= maxN; n++) {
  1892	                        labels.push(n);
  1893	                        var prob = 0;
  1894	                        if (n >= K && qK > 0) {
  1895	                            prob = 1 - Math.pow(1 - qK, n - K + 1);
  1896	                            if (prob > 1) prob = 1;
  1897	                            if (prob < 0) prob = 0;
  1898	                        }
  1899	                        data.push(prob * 100);
  1900	                    }
  1901	                    chartRiskOfRuin = new C(ctx, {
  1902	                        type: "line",
  1903	                        data: {
  1904	                            labels: labels,
  1905	                            datasets: [
  1906	                                {
  1907	                                    label: "Cumulative P(bust) %",
  1908	                                    data: data,
  1909	                                    borderColor: "#ef4444",
  1910	                                    backgroundColor: "rgba(239, 68, 68, 0.15)",
  1911	                                    fill: true,
  1912	                                    tension: 0.3,
  1913	                                    pointRadius: 0,
  1914	                                    borderWidth: 2,
  1915	                                },
  1916	                            ],
  1917	                        },
  1918	                        options: {
  1919	                            responsive: true,
  1920	                            maintainAspectRatio: false,
  1921	                            plugins: {
  1922	                                legend: {
  1923	                                    labels: {
  1924	                                        color: "#8a8a8a",
  1925	                                        font: { family: "Inter", size: 11 },
  1926	                                    },
  1927	                                },
  1928	                                tooltip: {
  1929	                                    callbacks: {
  1930	                                        label: function (ctx) {
  1931	                                            return (
  1932	                                                "P(bust): " +
  1933	                                                ctx.parsed.y.toFixed(4) +
  1934	                                                "%"
  1935	                                            );
  1936	                                        },
  1937	                                    },
  1938	                                },
  1939	                            },
  1940	                            scales: {
  1941	                                x: {
  1942	                                    title: {
  1943	                                        display: true,
  1944	                                        text: "Number of Bets",
  1945	                                        color: "#5a5a5a",
  1946	                                        font: { family: "Inter" },
  1947	                                    },
  1948	                                    ticks: {
  1949	                                        color: "#5a5a5a",
  1950	                                        maxTicksLimit: 10,
  1951	                                    },
  1952	                                    grid: { color: "rgba(255,255,255,0.04)" },
  1953	                                },
  1954	                                y: {
  1955	                                    title: {
  1956	                                        display: true,
  1957	                                        text: "Probability of Bust (%)",
  1958	                                        color: "#5a5a5a",
  1959	                                        font: { family: "Inter" },
  1960	                                    },
  1961	                                    ticks: { color: "#5a5a5a" },
  1962	                                    grid: { color: "rgba(255,255,255,0.04)" },
  1963	                                    min: 0,
  1964	                                },
  1965	                            },
  1966	                        },
  1967	                    });
  1968	                }
  1969	                function drawSimulationChart(r, C) {
  1970	                    var ctx = $("chartSimulation");
  1971	                    if (!ctx) return;
  1972	                    ctx = ctx.getContext("2d");
  1973	                    var N = Math.min(r.N, 500);
  1974	                    var trials = 5;
  1975	                    var colors = [
  1976	                        "#22c55e",
  1977	                        "#3b82f6",
  1978	                        "#f0b429",
  1979	                        "#a855f7",
  1980	                        "#ec4899",
  1981	                    ];
  1982	                    var datasets = [];
  1983	                    for (var t = 0; t < trials; t++) {
  1984	                        var bal = r.bal;
  1985	                        var path = [bal];
  1986	                        for (var i = 0; i < N; i++) {
  1987	                            if (bal <= 0) {
  1988	                                path.push(0);
  1989	                                continue;
  1990	                            }
  1991	                            var roll = Math.random();
  1992	                            if (roll < r.winProb) {
  1993	                                bal += r.winAmount;
  1994	                            } else {
  1995	                                bal -= r.lossAmount;
  1996	                            }
  1997	                            if (bal < 0) bal = 0;
  1998	                            path.push(bal);
  1999	                        }
  2000	                        datasets.push({
  2001	                            label: "Path " + (t + 1),
  2002	                            data: path,
  2003	                            borderColor: colors[t % colors.length],
  2004	                            backgroundColor: "transparent",
  2005	                            borderWidth: 1.8,
  2006	                            pointRadius: 0,
  2007	                            tension: 0.2,
  2008	                        });
  2009	                    }
  2010	                    var evPath = [];
  2011	                    for (var i = 0; i <= N; i++) {
  2012	                        evPath.push(r.bal + r.evPerBet * i);
  2013	                    }
  2014	                    datasets.push({
  2015	                        label: "Expected Value",
  2016	                        data: evPath,
  2017	                        borderColor: "rgba(255,255,255,0.3)",
  2018	                        backgroundColor: "transparent",
  2019	                        borderWidth: 1.5,
  2020	                        borderDash: [6, 4],
  2021	                        pointRadius: 0,
  2022	                    });
  2023	                    var simLabels = [];
  2024	                    for (var i = 0; i <= N; i++) {
  2025	                        simLabels.push(i);
  2026	                    }
  2027	                    chartSimulation = new C(ctx, {
  2028	                        type: "line",
  2029	                        data: { labels: simLabels, datasets: datasets },
  2030	                        options: {
  2031	                            responsive: true,
  2032	                            maintainAspectRatio: false,
  2033	                            plugins: {
  2034	                                legend: {
  2035	                                    labels: {
  2036	                                        color: "#8a8a8a",
  2037	                                        font: { family: "Inter", size: 10 },
  2038	                                        boxWidth: 14,
  2039	                                        padding: 8,
  2040	                                    },
  2041	                                },
  2042	                            },
  2043	                            scales: {
  2044	                                x: {
  2045	                                    title: {
  2046	                                        display: true,
  2047	                                        text: "Bet Number",
  2048	                                        color: "#5a5a5a",
  2049	                                        font: { family: "Inter" },
  2050	                                    },
  2051	                                    ticks: {
  2052	                                        color: "#5a5a5a",
  2053	                                        maxTicksLimit: 10,
  2054	                                    },
  2055	                                    grid: { color: "rgba(255,255,255,0.04)" },
  2056	                                },
  2057	                                y: {
  2058	                                    title: {
  2059	                                        display: true,
  2060	                                        text: "Balance ($)",
  2061	                                        color: "#5a5a5a",
  2062	                                        font: { family: "Inter" },
  2063	                                    },
  2064	                                    ticks: {
  2065	                                        color: "#5a5a5a",
  2066	                                        callback: function (v) {
  2067	                                            return "$" + v;
  2068	                                        },
  2069	                                    },
  2070	                                    grid: { color: "rgba(255,255,255,0.04)" },
  2071	                                    min: 0,
  2072	                                },
  2073	                            },
  2074	                        },
  2075	                    });
  2076	                }
  2077	                function updateAll() {
  2078	                    var vals = getValues();
  2079	                    var results = calculate(vals);
  2080	                    buildStatCards(results);
  2081	                    buildMartingale(results);
  2082	                    buildGrowth(results);
  2083	                    rebuildCharts(results);
  2084	                }
  2085	                var inputKeys = [
  2086	                    "balance",
  2087	                    "bet",
  2088	                    "multiplier",
  2089	                    "houseEdge",
  2090	                    "numBets",
  2091	                    "martingaleLosses",
  2092	                ];
  2093	                inputKeys.forEach(function (key) {
  2094	                    var field = el[key];
  2095	                    if (field && field.tagName === "INPUT") {
  2096	                        field.addEventListener("input", updateAll);
  2097	                    }
  2098	                });
  2099	                var resizeTimer = null;
  2100	                window.addEventListener("resize", function () {
  2101	                    if (resizeTimer) clearTimeout(resizeTimer);
  2102	                    resizeTimer = setTimeout(function () {
  2103	                        var vals = getValues();
  2104	                        var results = calculate(vals);
  2105	                        rebuildCharts(results);
  2106	                    }, 400);
  2107	                });
  2108	                function doInit() {
  2109	                    updateAll();
  2110	                }
  2111	                if (window.Chart || typeof Chart !== "undefined") {
  2112	                    doInit();
  2113	                } else {
  2114	                    var pollTimer = setInterval(function () {
  2115	                        if (window.Chart || typeof Chart !== "undefined") {
  2116	                            clearInterval(pollTimer);
  2117	                            doInit();
  2118	                        }
  2119	                    }, 80);
  2120	                    setTimeout(function () {
  2121	                        clearInterval(pollTimer);
  2122	                        doInit();
  2123	                    }, 10000);
  2124	                }
  2125	            })();
  2126	            function toggleAccordion(header) {
  2127	                var item = header.parentElement;
  2128	                item.classList.toggle("open");
  2129	            }
  2130	        </script>
  2131	    </body>
  2132	</html>

```


## Assistant

<thinking>
The file is complete and looks solid. The earlier read only showed up to line 1085 initially because `read_file` only returns a certain number of lines by default when you don't specify start/end. The full file is 2132 lines.

Now let me also notice something - the `buildCard` function is duplicating the stat card building with the old content. The file seems to have been expanded from the original version. Let me check if the `statsGrid` in the HTML is empty (relying on JS to fill it), which it should be. Let me check:

Looking at line 518: `<div class="stats-grid" id="statsGrid"></div>` - the stats grid is empty and filled by JavaScript. That's correct.

I notice though that there are some HTML attributes that look a bit odd - the formatting is overly expanded in many places with line breaks mid-attribute. But this doesn't affect functionality.

Let me now create the README with deployment instructions.
</thinking>

**Tool Call: limbo\-calculator\\README.md**
Status: Completed

Diff: limbo-calculator\README.md
```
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

```


## Assistant

<thinking>
Everything is done. Let me now give the user a summary of what was created, and the deployment information they asked for.

Let me also verify the file sizes one more time to make sure everything is solid.
</thinking>

**Tool Call: wc -c "limbo-calculator/index.html"**
Status: Completed

Terminal:
```
90226 limbo-calculator/index.html





```


## Assistant

<thinking>
~90KB for the HTML file. That's a good size - the file has all the CSS, HTML, and JavaScript embedded in it in a nicely expanded format. Let me present the summary to the user.
</thinking>

Done. Here's what was built:

---

## `ProbablyFair/limbo-calculator/`

```
limbo-calculator/
├── index.html   (90KB, self-contained)
└── README.md    (deployment guide + math reference)
```

### What it calculates

| Feature | Details |
|---------|---------|
| **Win/Loss Probability** | P(win) = (1 − house_edge) / multiplier, updated live |
| **EV per Bet** | Expected profit/loss in dollars |
| **EV Ratio** | Expected return per dollar bet (= -house_edge) |
| **EV per 1,000 Bets** | Long-term projection |
| **Max Losses to Bust** | How many consecutive losses empties your bankroll |
| **Risk of Instant Bust** | P(loss)^(losses_to_bust) as a percentage |
| **Kelly Optimal Bet** | Fraction of bankroll (clamped to 0 for any -EV game) |
| **P(profitable) after N bets** | Normal CDF approximation |

### Charts

1. **Win Probability vs Multiplier** — Curve from 1x to 100x with house edge reference line
2. **Risk of Ruin Curve** — Cumulative bust probability over 1–500 bets
3. **Monte Carlo Simulation** — 5 random balance paths + expected value line (regenerates on every input change)

### Strategy Tools

- **Martingale Recovery** — Configure loss count (1–10), see required bet, cumulative loss, recovery profit, feasibility check, and full progression table
- **Expected Growth** — Expected balance, P(profitable), standard deviation, and sigma range

### 6 collapsible "How It Works" sections explaining the math

---

### Free deployment options (no credit card needed)

1. **GitHub Pages** — Push to any repo, enable Pages in settings. URL: `YOUR_USER.github.io/REPO_NAME`
2. **Netlify Drop** — Drag the `limbo-calculator` folder onto https://app.netlify.com/drop (instant URL)
3. **Vercel** — `vercel --prod` from the folder
4. **Cloudflare Pages** — Upload `index.html` directly, free SSL + CDN
5. **tiiny.host** — Upload `index.html`, get a shareable URL in 5 seconds
6. **Surge.sh** — `surge` from the folder

The README has the full instructions for each one. Since it's a single static HTML file with CDN dependencies, you can deploy it anywhere that serves static files.
