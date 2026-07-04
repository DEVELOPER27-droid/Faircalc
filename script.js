(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };

  var balanceEl = $("balance"),
      betEl = $("bet"),
      houseEdgeEl = $("houseEdge"),
      payoutEl = $("payout"),
      increaseEl = $("increase");

  function fmtMoney(v) {
    var sign = v < 0 ? "-" : "";
    return sign + "\u20BF" + Math.abs(v).toFixed(8);
  }

  function fmtPct(v) { return v.toFixed(2) + "%"; }

  function calculate() {
    var bal = parseFloat(balanceEl.value) || 0;
    var baseBet = parseFloat(betEl.value) || 0;
    var houseEdge = parseFloat(houseEdgeEl.value) || 0;
    var payout = parseFloat(payoutEl.value) || 2;
    var increasePct = parseFloat(increaseEl.value) || 0;
    var increaseMult = 1 + increasePct / 100;

    var winProb = (1 - houseEdge / 100) / payout;
    var lossProb = 1 - winProb;

    // Build streak table — keep going until we go well past what's affordable
    var rows = [];
    var cumLoss = 0;
    var bet = baseBet;
    var maxLosses = 0;
    var i = 1;

    while (i <= 500) {
      cumLoss += bet;
      var netOnWin = bet * payout - cumLoss;
      var feasible = cumLoss <= bal;
      rows.push({ n: i, bet: bet, cumLoss: cumLoss, netOnWin: netOnWin, feasible: feasible });
      if (feasible) maxLosses = i;
      bet = bet * increaseMult;
      if (!feasible && cumLoss > bal * 2) break;
      i++;
    }

    var finalRow = rows[maxLosses - 1] || rows[0];
    var streakBustProb = Math.pow(lossProb, maxLosses);
    var evPerBet = winProb * baseBet * (payout - 1) - lossProb * baseBet;

    $("maxLossesVal").textContent = maxLosses;
    $("maxLossesVal").className = "stat-value" + (maxLosses >= 5 ? " green" : maxLosses >= 3 ? "" : " red");

    $("finalBetVal").textContent = fmtMoney(finalRow.bet);
    $("finalBetVal").className = "stat-value accent";

    $("totalCostVal").textContent = fmtMoney(finalRow.cumLoss);
    $("totalCostVal").className = "stat-value red";

    $("netOnWinVal").textContent = fmtMoney(finalRow.netOnWin);
    $("netOnWinVal").className = "stat-value" + (finalRow.netOnWin > 0 ? " green" : " red");

    $("winProbVal").textContent = fmtPct(winProb * 100);
    $("winProbVal").className = "stat-value green";

    $("lossProbVal").textContent = fmtPct(lossProb * 100);
    $("lossProbVal").className = "stat-value red";

    $("evPerBetVal").textContent = fmtMoney(evPerBet);
    $("evPerBetVal").className = "stat-value" + (evPerBet >= 0 ? " green" : " red");

    $("streakProbVal").textContent = fmtPct(streakBustProb * 100);
    $("streakProbVal").className = "stat-value" + (streakBustProb < 0.01 ? " green" : streakBustProb < 5 ? "" : " red");

    // Breakdown table
    var tbody = $("breakdownBody");
    tbody.innerHTML = "";
    for (var j = 0; j < rows.length; j++) {
      var r = rows[j];
      if (r.cumLoss > bal * 3 && j > maxLosses) break;
      var tr = document.createElement("tr");
      if (!r.feasible) tr.className = "infeasible";
      tr.innerHTML =
        '<td>' + r.n + '</td>' +
        '<td class="col-bet">' + fmtMoney(r.bet) + '</td>' +
        '<td class="col-loss">' + fmtMoney(r.cumLoss) + '</td>' +
        '<td class="col-profit">' + fmtMoney(r.netOnWin) + '</td>' +
        '<td class="' + (r.feasible ? 'col-feasible' : 'col-infeasible') + '">' +
        (r.feasible ? 'Yes' : 'No') + '</td>';
      tbody.appendChild(tr);
    }
  }

  balanceEl.addEventListener("input", calculate);
  betEl.addEventListener("input", calculate);
  houseEdgeEl.addEventListener("input", calculate);
  payoutEl.addEventListener("input", calculate);
  increaseEl.addEventListener("input", calculate);

  calculate();
})();
