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

  function updateStats(wins, losses) {
    $("simTotalBets").textContent = wins + losses;
    $("simWins").textContent = wins;
    $("simLosses").textContent = losses;
    var total = wins + losses;
    $("simWinRate").textContent = total > 0 ? ((wins / total) * 100).toFixed(1) + "%" : "0%";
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

    if (baseBet <= 0 || balance <= 0) return;

    running = true;
    $("simBetBtn").textContent = "STOP";
    $("simBetBtn").classList.add("sim-bet-btn-red");

    var wins = 0;
    var losses = 0;
    var streak = 0;
    var currentBet = baseBet;
    var threshold = (1 - edge / 100) * (100 / target);
    var numEl = $("simResultNum");
    var labelEl = $("simResultLabel");
    var area = $("simResultArea");

    // Run bets in chunks for speed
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
          streak = 0;
          currentBet = baseBet;
        } else {
          balance -= currentBet;
          losses++;
          streak++;
          currentBet = baseBet * Math.pow(increaseMult, streak);
        }
      }

      // Update display
      numEl.textContent = fmt(balance);
      labelEl.textContent = wins + losses + " bets placed";
      labelEl.className = "sim-result-label";
      area.className = "sim-result-area";
      updateStats(wins, losses);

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
      labelEl.textContent = total + " bets | " + wins + "W " + losses + "L";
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

  document.querySelectorAll(".sim-quick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $("simTarget").value = btn.dataset.mult;
    });
  });
})();
