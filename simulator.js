(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };

  // Tab switching
  var tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      document.querySelectorAll(".tab-content").forEach(function (tc) { tc.classList.remove("active"); });
      tab.classList.add("active");
      $("tab-" + tab.dataset.tab).classList.add("active");
    });
  });

  var running = false;
  var timer = null;

  function fmt(v) {
    var sign = v < 0 ? "-" : "";
    return sign + "\u20BF" + Math.abs(v).toFixed(8);
  }

  function updateStats(wins, losses, maxWinStreak, maxLossStreak) {
    $("simTotalBets").textContent = wins + losses;
    $("simWins").textContent = wins;
    $("simLosses").textContent = losses;
    var total = wins + losses;
    $("simWinRate").textContent = total > 0 ? ((wins / total) * 100).toFixed(1) + "%" : "0%";
    $("simWinStreak").textContent = maxWinStreak || 0;
    $("simLossStreak").textContent = maxLossStreak || 0;
  }

  function runUntilBust() {
    if (running) {
      stop();
      return;
    }

    var balance = parseFloat($("simBalance").value) || 0;
    var baseBet = parseFloat($("simBet").value) || 0;
    var target = parseFloat($("simTarget").value) || 2;
    var edge = parseFloat($("simEdge").value) || 1;
    var increasePct = parseFloat($("simIncrease").value) || 0;
    var increaseMult = 1 + increasePct / 100;
    var stopLossStreak = parseInt($("simStopLoss").value) || 0;
    var stopWinStreak = parseInt($("simStopWin").value) || 0;

    if (baseBet <= 0 || balance <= 0) return;

    running = true;
    $("simBetBtn").textContent = "STOP";
    $("simBetBtn").classList.add("sim-bet-btn-red");

    var wins = 0;
    var losses = 0;
    var lossStreak = 0;
    var winStreak = 0;
    var maxWinStreak = 0;
    var maxLossStreak = 0;
    var currentBet = baseBet;
    var threshold = (1 - edge / 100) * (100 / target);
    var numEl = $("simResultNum");
    var labelEl = $("simResultLabel");
    var area = $("simResultArea");
    var stopReason = "";

    var batchSize = 50;

    function tick() {
      if (!running || balance < currentBet) {
        finish();
        return;
      }

      for (var i = 0; i < batchSize; i++) {
        if (balance < currentBet) break;
        var rolled = Math.random() * 100;
        var won = rolled < threshold;
        if (won) {
          balance += currentBet * target - currentBet;
          wins++;
          lossStreak = 0;
          winStreak++;
          if (winStreak > maxWinStreak) maxWinStreak = winStreak;
          currentBet = baseBet;
          if (stopWinStreak > 0 && winStreak >= stopWinStreak) {
            stopReason = "Win streak " + stopWinStreak + " hit";
            running = false;
            break;
          }
        } else {
          balance -= currentBet;
          losses++;
          winStreak = 0;
          lossStreak++;
          if (lossStreak > maxLossStreak) maxLossStreak = lossStreak;
          currentBet = baseBet * Math.pow(increaseMult, lossStreak);
          if (stopLossStreak > 0 && lossStreak >= stopLossStreak) {
            stopReason = "Loss streak " + stopLossStreak + " hit";
            running = false;
            break;
          }
        }
      }

      numEl.textContent = fmt(balance);
      labelEl.textContent = wins + losses + " bets placed";
      labelEl.className = "sim-result-label";
      area.className = "sim-result-area";
      updateStats(wins, losses, maxWinStreak, maxLossStreak);

      if (!running) { finish(); return; }
      timer = requestAnimationFrame(tick);
    }

    function finish() {
      running = false;
      $("simBetBtn").textContent = "BET UNTIL BUST";
      $("simBetBtn").classList.remove("sim-bet-btn-red");
      cancelAnimationFrame(timer);

      var total = wins + losses;
      numEl.textContent = fmt(Math.max(0, balance));
      area.className = "sim-result-area " + (balance > 0 ? "win" : "lose");
      var label = total + " bets | " + wins + "W " + losses + "L";
      if (stopReason) label += " | " + stopReason;
      labelEl.textContent = label;
      labelEl.className = "sim-result-label";
    }

    tick();
  }

  function stop() {
    running = false;
    cancelAnimationFrame(timer);
    $("simBetBtn").textContent = "BET UNTIL BUST";
    $("simBetBtn").classList.remove("sim-bet-btn-red");
  }

  $("simBetBtn").addEventListener("click", runUntilBust);

  $("simResetBtn").addEventListener("click", function () {
    stop();
    $("simResultNum").textContent = "--";
    $("simResultNum").className = "sim-result-number";
    $("simResultLabel").textContent = "Set inputs and bet";
    $("simResultLabel").className = "sim-result-label";
    $("simResultArea").className = "sim-result-area";
    updateStats(0, 0, 0, 0);
  });

  document.querySelectorAll(".sim-quick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $("simTarget").value = btn.dataset.mult;
    });
  });
})();
