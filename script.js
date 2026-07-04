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
    var a1 = 0.254829592,
      a2 = -0.284496736,
      a3 = 1.421413741,
      a4 = -1.453152027,
      a5 = 1.061405429,
      p = 0.3275911;
    var sign = x < 0 ? -1 : 1,
      absX = Math.abs(x),
      t = 1 / (1 + p * absX);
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
    martingaleRecordLoss: $("martingaleRecordLoss"),
    martingaleRecordWin: $("martingaleRecordWin"),
    martingaleResetStreak: $("martingaleResetStreak"),
    martingaleStreakCount: $("martingaleStreakCount"),
    martingaleNextBet: $("martingaleNextBet"),
    martingaleTotalWagered: $("martingaleTotalWagered"),
    martingaleNetOnWinNext: $("martingaleNetOnWinNext"),
    growthBetCount: $("growthBetCount"),
    growthBalance: $("growthBalance"),
    growthProfitable: $("growthProfitable"),
    growthOutcome: $("growthOutcome"),
    growthStdDev: $("growthStdDev"),
    growthSubN: $("growthSubN"),
    growthSubEV: $("growthSubEV"),
    growthSubSigma: $("growthSubSigma"),
  };

  // Live martingale streak state
  var martingaleState = {
    streak: 0,
    totalWagered: 0,
    betHistory: [],
  };

  var chartWinProb = null,
    chartRiskOfRuin = null,
    chartSimulation = null,
    chartTimer = null;

  function destroyChart(ch) {
    if (ch) {
      try {
        ch.destroy();
      } catch (e) {}
    }
    return null;
  }

  function getValues() {
    var balance = parseFloat(el.balance.value) || 0,
      bet = parseFloat(el.bet.value) || 0,
      multiplier = parseFloat(el.multiplier.value) || 1.01,
      houseEdge = parseFloat(el.houseEdge.value) || 0,
      numBets = parseInt(el.numBets.value) || 1,
      martingaleLosses = parseInt(el.martingaleLosses.value) || 1;
    if (bet < 0) bet = 0;
    if (multiplier < 1.01) multiplier = 1.01;
    if (houseEdge < 0) houseEdge = 0;
    if (numBets < 1) numBets = 1;
    if (martingaleLosses < 1) martingaleLosses = 1;
    if (martingaleLosses > 10) martingaleLosses = 10;
    if (balance < 0) balance = 0;
    return { balance, bet, multiplier, houseEdge, numBets, martingaleLosses };
  }

  function calculate(v) {
    var bal = v.balance,
      bet = v.bet,
      m = v.multiplier,
      h = v.houseEdge,
      N = v.numBets;
    var winProb = (1 - h / 100) / m,
      winProbPct = winProb * 100,
      lossProb = 1 - winProb,
      lossProbPct = lossProb * 100,
      houseEdgeContrib = h,
      evPerBet = winProb * bet * (m - 1) - lossProb * bet,
      evRatio = winProb * m - 1,
      evRatioPct = evRatio * 100,
      evPer1000 = evPerBet * 1000;
    var consecutiveToBust = Math.ceil(bal / bet);
    if (!isFinite(consecutiveToBust) || consecutiveToBust < 1)
      consecutiveToBust = 1;
    var pBust = 0;
    if (bet > 0 && bal > 0 && isFinite(consecutiveToBust)) {
      pBust = Math.pow(Math.max(0, lossProb), consecutiveToBust);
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
        var a1 = 0.254829592,
            a2 = -0.284496736,
            a3 = 1.421413741,
            a4 = -1.453152027,
            a5 = 1.061405429,
            p = 0.3275911;
        var sign = x < 0 ? -1 : 1,
            absX = Math.abs(x),
            t = 1 / (1 + p * absX);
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

    var chartWinProb = null,
        chartRiskOfRuin = null,
        chartSimulation = null,
        chartTimer = null;

    function destroyChart(ch) {
        if (ch) {
            try {
                ch.destroy();
            } catch (e) {}
        }
        return null;
    }

    function getValues() {
        var balance = parseFloat(el.balance.value) || 0,
            bet = parseFloat(el.bet.value) || 0,
            multiplier = parseFloat(el.multiplier.value) || 1.01,
            houseEdge = parseFloat(el.houseEdge.value) || 0,
            numBets = parseInt(el.numBets.value) || 1,
            martingaleLosses = parseInt(el.martingaleLosses.value) || 1;
        if (bet < 0) bet = 0;
        if (multiplier < 1.01) multiplier = 1.01;
        if (houseEdge < 0) houseEdge = 0;
        if (numBets < 1) numBets = 1;
        if (martingaleLosses < 1) martingaleLosses = 1;
        if (martingaleLosses > 10) martingaleLosses = 10;
        if (balance < 0) balance = 0;
        return { balance, bet, multiplier, houseEdge, numBets, martingaleLosses };
    }

    function calculate(v) {
        var bal = v.balance,
            bet = v.bet,
            m = v.multiplier,
            h = v.houseEdge,
            N = v.numBets;
        var winProb = (1 - h / 100) / m,
            winProbPct = winProb * 100,
            lossProb = 1 - winProb,
            lossProbPct = lossProb * 100,
            houseEdgeContrib = h,
            evPerBet = winProb * bet * (m - 1) - lossProb * bet,
            evRatio = winProb * m - 1,
            evRatioPct = evRatio * 100,
            evPer1000 = evPerBet * 1000;
        var consecutiveToBust = Math.ceil(bal / bet);
        if (!isFinite(consecutiveToBust) || consecutiveToBust < 1)
            consecutiveToBust = 1;
        var pBust = 0;
        if (bet > 0 && bal > 0 && isFinite(consecutiveToBust)) {
            pBust = Math.pow(Math.max(0, lossProb), consecutiveToBust);
        }
        var pBustPct = pBust * 100,
            kellyFraction = (winProb * m - 1) / (m - 1);
        if (!isFinite(kellyFraction) || kellyFraction < 0) kellyFraction = 0;
        var kellyPct = kellyFraction * 100,
            kellyDollars = kellyFraction * bal,
            totalEV = evPerBet * N,
            expectedBalance = bal + totalEV,
            winAmount = bet * (m - 1),
            lossAmount = bet,
            variancePerBet =
                winProb * Math.pow(winAmount - evPerBet, 2) +
                lossProb * Math.pow(-lossAmount - evPerBet, 2),
            sigmaPerBet = Math.sqrt(Math.max(0, variancePerBet)),
            sigmaTotal = Math.sqrt(N) * sigmaPerBet;
        var profitablePct = 0;
        if (sigmaTotal > 1e-12) {
            var z = (0 - totalEV) / sigmaTotal;
            profitablePct = (1 - normalCDF(z)) * 100;
        } else {
            profitablePct = totalEV > 0 ? 100 : totalEV < 0 ? 0 : 50;
        }
        if (profitablePct < 0) profitablePct = 0;
        if (profitablePct > 100) profitablePct = 100;
        var mostLikelyOutcome = totalEV,
            martingaleRows = [],
            growthFactor = m / (m - 1),
            cumulativeLoss = 0;
        for (var i = 1; i <= v.martingaleLosses; i++) {
            var martBet = bet * Math.pow(growthFactor, i - 1);
            if (!isFinite(martBet)) martBet = Infinity;
            cumulativeLoss += martBet;
            var netOnWin = martBet * m - cumulativeLoss;
            if (!isFinite(netOnWin)) netOnWin = -Infinity;
            martingaleRows.push({ lossNum: i, betAmount: martBet, cumulativeLoss, netOnWin });
        }
        var lastRow = martingaleRows[martingaleRows.length - 1] || { betAmount: 0, cumulativeLoss: 0, netOnWin: 0 };
        var martingaleFeasible = lastRow.betAmount <= bal && isFinite(lastRow.betAmount);
        return {
            winProb, winProbPct, lossProb, lossProbPct, houseEdgeContrib,
            evPerBet, evRatio, evRatioPct, evPer1000, consecutiveToBust,
            pBust, pBustPct, kellyFraction, kellyPct, kellyDollars,
            expectedBalance, totalEV, sigmaPerBet, sigmaTotal, profitablePct,
            mostLikelyOutcome, martingaleRows, martingaleFeasible, growthFactor,
            winAmount, lossAmount, variancePerBet, N, m, h, bet, bal,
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
            { icon: "fa-bullseye", label: "Win Probability", value: fmtPct(r.winProbPct), type: "neutral", bar: r.winProbPct, sub: "Chance of winning a single bet" },
            { icon: "fa-circle-xmark", label: "Loss Probability", value: fmtPct(r.lossProbPct), type: "negative", bar: r.lossProbPct, sub: "Chance of losing a single bet" },
            { icon: "fa-scissors", label: "House Edge Cut", value: fmtPct(r.houseEdgeContrib), type: "neutral", bar: Math.min((r.houseEdgeContrib / 20) * 100, 100), sub: "Casino advantage per bet" },
            { icon: "fa-coins", label: "EV per Bet", value: fmt$(r.evPerBet), type: r.evPerBet >= 0 ? "positive" : "negative", bar: 50 + Math.max(-50, Math.min(50, r.evPerBet * 10)), sub: "Average profit/loss per bet" },
            { icon: "fa-percentage", label: "EV Ratio", value: fmtPct(r.evRatioPct), type: r.evRatioPct >= 0 ? "positive" : "negative", bar: 50 + Math.max(-50, Math.min(50, r.evRatioPct * 50)), sub: "Expected return per dollar bet" },
            { icon: "fa-cubes", label: "EV per 1,000 Bets", value: fmt$(r.evPer1000), type: r.evPer1000 >= 0 ? "positive" : "negative", bar: 50 + Math.max(-50, Math.min(50, r.evPer1000)), sub: "Projected outcome over 1,000 bets" },
            { icon: "fa-triangle-exclamation", label: "Losses to Bust", value: r.consecutiveToBust, type: "neutral", bar: Math.min(r.consecutiveToBust / 5, 100), sub: "Consecutive losses to empty bankroll" },
            { icon: "fa-skull", label: "Risk of Instant Bust", value: pctSmall(r.pBustPct), type: "negative", bar: Math.min((r.pBustPct / 10) * 100, 100), sub: "P(" + r.consecutiveToBust + " consecutive losses)" },
            { icon: "fa-brain", label: "Kelly Optimal Bet", value: fmtPct(r.kellyPct) + " of bankroll", type: r.kellyPct > 0 ? "positive" : "neutral", bar: r.kellyPct, sub: "Kelly = " + fmt$(r.kellyDollars) },
            { icon: "fa-chart-simple", label: "P(profitable) " + r.N + " bets", value: fmtPct(r.profitablePct), type: r.profitablePct >= 50 ? "positive" : "negative", bar: r.profitablePct, sub: "Chance of profit after " + r.N + " bets" },
        ];
        el.statsGrid.innerHTML = "";
        items.forEach(function (item) {
            var div = document.createElement("div");
            div.className = "stat-card stat-" + item.type;
            div.innerHTML =
                '<div class="stat-header"><span class="stat-label">' + item.label +
                '</span><i class="fa-solid ' + item.icon + '"></i></div>' +
                '<div class="stat-value">' + item.value + '</div>' +
                '<div class="stat-minibar"><div class="stat-minibar-fill" style="width:' + clampBar(item.bar) + '%;"></div></div>' +
                '<div class="stat-sub">' + item.sub + "</div>";
            el.statsGrid.appendChild(div);
        });
    }

    function buildMartingale(r) {
        var lastRow = r.martingaleRows[r.martingaleRows.length - 1] || { betAmount: 0, cumulativeLoss: 0, netOnWin: 0 };
        el.martingaleBet.textContent = fmt$(lastRow.betAmount);
        el.martingaleTotalLoss.textContent = fmt$(lastRow.cumulativeLoss);
        el.martingaleProfit.textContent = fmt$(lastRow.netOnWin);
        el.martingaleFeasible.textContent = r.martingaleFeasible ? "Yes" : "No - exceeds balance!";
        el.martingaleFeasible.className = "ms-value " + (r.martingaleFeasible ? "martingale-feasible" : "martingale-infeasible");
        el.martingaleTableBody.innerHTML = "";
        r.martingaleRows.forEach(function (row) {
            var tr = document.createElement("tr");
            tr.innerHTML =
                '<td class="loss-count">' + row.lossNum + '</td>' +
                '<td class="bet-amount">' + fmt$(row.betAmount) + '</td>' +
                '<td class="total-loss">' + fmt$(row.cumulativeLoss) + '</td>' +
                '<td class="recovery-profit">' + fmt$(row.netOnWin) + '</td>';
            el.martingaleTableBody.appendChild(tr);
        });
    }

    function buildGrowth(r) {
        el.growthBetCount.textContent = r.N;
        el.growthBalance.textContent = fmt$(r.expectedBalance);
        el.growthProfitable.textContent = fmtPct(r.profitablePct);
        el.growthProfitable.style.color = r.profitablePct >= 50 ? "var(--green)" : "var(--red)";
        el.growthOutcome.textContent = fmt$(r.mostLikelyOutcome);
        el.growthStdDev.textContent = fmt$(r.sigmaTotal);
        el.growthSubN.textContent = r.N;
        el.growthSubEV.textContent = fmt$(r.totalEV);
        el.growthSubSigma.textContent = fmt$(r.sigmaTotal);
    }

    function drawWinProbChart(r, C) {
        var ctx = $("chartWinProb");
        if (!ctx) return;
        ctx = ctx.getContext("2d");
        var labels = [],
            data = [],
            hLine = [],
            hVal = r.h;
        for (var m = 1; m <= 100; m += 0.5) {
            var wp = Math.max(0, ((1 - hVal / 100) / m) * 100);
            labels.push(m);
            data.push(wp);
            hLine.push(hVal);
        }
        chartWinProb = new C(ctx, {
            type: "line",
            data: { labels, datasets: [
                { label: "Win Probability %", data, borderColor: "#f0b429", backgroundColor: "rgba(240, 180, 41, 0.1)", fill: true, tension: 0.4, pointRadius: 0, borderWidth: 2 },
                { label: "House Edge % (reference)", data: hLine, borderColor: "#ef4444", borderDash: [4, 4], borderWidth: 1.5, pointRadius: 0, fill: false }
            ]},
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { labels: { color: "#8a8a8a", font: { family: "Inter", size: 11 } } }, tooltip: { callbacks: { label: function (ctx) { return ctx.dataset.label + ": " + ctx.parsed.y.toFixed(2) + "%"; } } } },
                scales: {
                    x: { title: { display: true, text: "Multiplier (x)", color: "#5a5a5a", font: { family: "Inter" } }, ticks: { color: "#5a5a5a", maxTicksLimit: 10 }, grid: { color: "rgba(255,255,255,0.04)" } },
                    y: { title: { display: true, text: "Win Probability (%)", color: "#5a5a5a", font: { family: "Inter" } }, ticks: { color: "#5a5a5a" }, grid: { color: "rgba(255,255,255,0.04)" }, min: 0 }
                }
            }
        });
    }

    function drawRiskOfRuinChart(r, C) {
        var ctx = $("chartRiskOfRuin");
        if (!ctx) return;
        ctx = ctx.getContext("2d");
        var K = r.consecutiveToBust,
            q = r.lossProb,
            maxN = 500,
            labels = [],
            data = [],
            qK = Math.pow(Math.max(0, q), K);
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
            data: { labels, datasets: [{ label: "Cumulative P(bust) %", data, borderColor: "#ef4444", backgroundColor: "rgba(239, 68, 68, 0.15)", fill: true, tension: 0.3, pointRadius: 0, borderWidth: 2 }] },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { labels: { color: "#8a8a8a", font: { family: "Inter", size: 11 } } }, tooltip: { callbacks: { label: function (ctx) { return "P(bust): " + ctx.parsed.y.toFixed(4) + "%"; } } } },
                scales: {
                    x: { title: { display: true, text: "Number of Bets", color: "#5a5a5a", font: { family: "Inter" } }, ticks: { color: "#5a5a5a", maxTicksLimit: 10 }, grid: { color: "rgba(255,255,255,0.04)" } },
                    y: { title: { display: true, text: "Probability of Bust (%)", color: "#5a5a5a", font: { family: "Inter" } }, ticks: { color: "#5a5a5a" }, grid: { color: "rgba(255,255,255,0.04)" }, min: 0 }
                }
            }
        });
    }

    function drawSimulationChart(r, C) {
        var ctx = $("chartSimulation");
        if (!ctx) return;
        ctx = ctx.getContext("2d");
        var N = Math.min(r.N, 500),
            trials = 5,
            colors = ["#22c55e", "#3b82f6", "#f0b429", "#a855f7", "#ec4899"],
            datasets = [];
        for (var t = 0; t < trials; t++) {
            var bal = r.bal,
                path = [bal];
            for (var i = 0; i < N; i++) {
                if (bal <= 0) { path.push(0); continue; }
                var roll = Math.random();
                if (roll < r.winProb) { bal += r.winAmount; } else { bal -= r.lossAmount; }
                if (bal < 0) bal = 0;
                path.push(bal);
            }
            datasets.push({ label: "Path " + (t + 1), data: path, borderColor: colors[t % colors.length], backgroundColor: "transparent", borderWidth: 1.8, pointRadius: 0, tension: 0.2 });
        }
        var evPath = [];
        for (var i = 0; i <= N; i++) { evPath.push(r.bal + r.evPerBet * i); }
        datasets.push({ label: "Expected Value", data: evPath, borderColor: "rgba(255,255,255,0.3)", backgroundColor: "transparent", borderWidth: 1.5, borderDash: [6, 4], pointRadius: 0 });
        var simLabels = [];
        for (var i = 0; i <= N; i++) { simLabels.push(i); }
        chartSimulation = new C(ctx, {
            type: "line",
            data: { labels: simLabels, datasets },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { labels: { color: "#8a8a8a", font: { family: "Inter", size: 10 }, boxWidth: 14, padding: 8 } } },
                scales: {
                    x: { title: { display: true, text: "Bet Number", color: "#5a5a5a", font: { family: "Inter" } }, ticks: { color: "#5a5a5a", maxTicksLimit: 10 }, grid: { color: "rgba(255,255,255,0.04)" } },
                    y: { title: { display: true, text: "Balance ($)", color: "#5a5a5a", font: { family: "Inter" } }, ticks: { color: "#5a5a5a", callback: function (v) { return "$" + v; } }, grid: { color: "rgba(255,255,255,0.04)" }, min: 0 }
                }
            }
        });
    }

    function rebuildCharts(r) {
        if (!window.Chart && typeof Chart === "undefined") return;
        var C = window.Chart || Chart;
        if (!C) return;
        if (chartTimer) { clearTimeout(chartTimer); chartTimer = null; }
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

    function updateAll() {
        var vals = getValues();
        var results = calculate(vals);
        buildStatCards(results);
        buildMartingale(results);
        buildGrowth(results);
        rebuildCharts(results);
    }

    var inputKeys = ["balance", "bet", "multiplier", "houseEdge", "numBets", "martingaleLosses"];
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

    function doInit() { updateAll(); }

    if (window.Chart || typeof Chart !== "undefined") {
        doInit();
    } else {
      profitablePct = totalEV > 0 ? 100 : totalEV < 0 ? 0 : 50;
    }
    if (profitablePct < 0) profitablePct = 0;
    if (profitablePct > 100) profitablePct = 100;
    var mostLikelyOutcome = totalEV,
      martingaleRows = [],
      growthFactor = m / (m - 1),
      cumulativeLoss = 0;
    for (var i = 1; i <= v.martingaleLosses; i++) {
      var martBet = bet * Math.pow(growthFactor, i - 1);
      if (!isFinite(martBet)) martBet = Infinity;
      cumulativeLoss += martBet;
      var netOnWin = martBet * m - cumulativeLoss;
      if (!isFinite(netOnWin)) netOnWin = -Infinity;
      martingaleRows.push({
        lossNum: i,
        betAmount: martBet,
        cumulativeLoss,
        netOnWin,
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
      winProb,
      winProbPct,
      lossProb,
      lossProbPct,
      houseEdgeContrib,
      evPerBet,
      evRatio,
      evRatioPct,
      evPer1000,
      consecutiveToBust,
      pBust,
      pBustPct,
      kellyFraction,
      kellyPct,
      kellyDollars,
      expectedBalance,
      totalEV,
      sigmaPerBet,
      sigmaTotal,
      profitablePct,
      mostLikelyOutcome,
      martingaleRows,
      martingaleFeasible,
      growthFactor,
      winAmount,
      lossAmount,
      variancePerBet,
      N,
      m,
      h,
      bet,
      bal,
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
        bar: 50 + Math.max(-50, Math.min(50, r.evPerBet * 10)),
        sub: "Average profit/loss per bet",
      },
      {
        icon: "fa-percentage",
        label: "EV Ratio",
        value: fmtPct(r.evRatioPct),
        type: r.evRatioPct >= 0 ? "positive" : "negative",
        bar: 50 + Math.max(-50, Math.min(50, r.evRatioPct * 50)),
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
        sub: "P(" + r.consecutiveToBust + " consecutive losses)",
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
        type: r.profitablePct >= 50 ? "positive" : "negative",
        bar: r.profitablePct,
        sub: "Chance of profit after " + r.N + " bets",
      },
    ];
    el.statsGrid.innerHTML = "";
    items.forEach(function (item) {
      var div = document.createElement("div");
      div.className = "stat-card stat-" + item.type;
      div.innerHTML =
        '<div class="stat-header"><span class="stat-label">' +
        item.label +
        '</span><i class="fa-solid ' +
        item.icon +
        '"></i></div>' +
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
    var lastRow = r.martingaleRows[r.martingaleRows.length - 1] || {
      betAmount: 0,
      cumulativeLoss: 0,
      netOnWin: 0,
    };
    el.martingaleBet.textContent = fmt$(lastRow.betAmount);
    el.martingaleTotalLoss.textContent = fmt$(lastRow.cumulativeLoss);
    el.martingaleProfit.textContent = fmt$(lastRow.netOnWin);
    el.martingaleFeasible.textContent = r.martingaleFeasible
      ? "Yes"
      : "No - exceeds balance!";
    el.martingaleFeasible.className =
      "ms-value " +
      (r.martingaleFeasible ? "martingale-feasible" : "martingale-infeasible");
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

  function drawWinProbChart(r, C) {
    var ctx = $("chartWinProb");
    if (!ctx) return;
    ctx = ctx.getContext("2d");
    var labels = [],
      data = [],
      hLine = [],
      hVal = r.h;
    for (var m = 1; m <= 100; m += 0.5) {
      var wp = Math.max(0, ((1 - hVal / 100) / m) * 100);
      labels.push(m);
      data.push(wp);
      hLine.push(hVal);
    }
    chartWinProb = new C(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Win Probability %",
            data,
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
            labels: { color: "#8a8a8a", font: { family: "Inter", size: 11 } },
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return ctx.dataset.label + ": " + ctx.parsed.y.toFixed(2) + "%";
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
            ticks: { color: "#5a5a5a", maxTicksLimit: 10 },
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
    var K = r.consecutiveToBust,
      q = r.lossProb,
      maxN = 500,
      labels = [],
      data = [],
      qK = Math.pow(Math.max(0, q), K);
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
        labels,
        datasets: [
          {
            label: "Cumulative P(bust) %",
            data,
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
            labels: { color: "#8a8a8a", font: { family: "Inter", size: 11 } },
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                return "P(bust): " + ctx.parsed.y.toFixed(4) + "%";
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
            ticks: { color: "#5a5a5a", maxTicksLimit: 10 },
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
    var N = Math.min(r.N, 500),
      trials = 5,
      colors = ["#22c55e", "#3b82f6", "#f0b429", "#a855f7", "#ec4899"],
      datasets = [];
    for (var t = 0; t < trials; t++) {
      var bal = r.bal,
        path = [bal];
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
      data: { labels: simLabels, datasets },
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
            ticks: { color: "#5a5a5a", maxTicksLimit: 10 },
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
