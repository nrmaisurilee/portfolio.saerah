// memory.js
// The memory experiment: round 1 shows the letters together, round 2 shows them in groups.

function startMemory() {
  const get = (id) => document.getElementById(id);
  const letters = groups.join("");
  const scores = [];
  let round = 0;

  function showDots() {
    const dots = round === 0 ? ["•".repeat(letters.length)] : groups.map((word) => "•".repeat(word.length));
    get("cardText").innerHTML = dots.map((d) => `<span>${d}</span>`).join("");
  }

  function showLetters() {
    const words = round === 0 ? [letters] : groups;
    get("cardText").innerHTML = words.map((w) => `<span>${w}</span>`).join("");
  }

  // How many letters are right, in the right order?
  function countRight(typed) {
    let previous = Array(typed.length + 1).fill(0);
    for (const letter of letters) {
      const current = [0];
      for (let j = 1; j <= typed.length; j++) {
        current[j] = letter === typed[j - 1] ? previous[j - 1] + 1 : Math.max(previous[j], current[j - 1]);
      }
      previous = current;
    }
    return previous[typed.length];
  }

  get("showCard").addEventListener("click", () => {
    const line = get("timer").firstElementChild;
    get("showCard").hidden = true;
    showLetters();
    line.style.transition = "none";
    line.style.width = "100%";
    void line.offsetWidth;
    line.style.transition = "width 4s linear";
    line.style.width = "0";

    setTimeout(() => {
      showDots();
      get("recall").hidden = false;
      get("typed").value = "";
      get("typed").focus({ preventScroll: true });
    }, 4000);
  });

  get("recall").addEventListener("submit", (event) => {
    event.preventDefault();
    const typed = get("typed").value.toUpperCase().replace(/[^A-Z]/g, "");
    const score = countRight(typed);
    scores[round] = score;
    get("score" + round).textContent = `${score} of ${letters.length}`;
    get("bar" + round).style.width = (score / letters.length) * 100 + "%";
    get("recall").hidden = true;

    if (round === 0) {
      round = 1;
      get("roundTitle").textContent = "Round 2";
      get("result").textContent = "Now the same letters, in four groups.";
      get("showCard").textContent = "Show for 4 seconds";
    } else {
      get("result").textContent = resultText(scores[1] - scores[0]);
      get("roundTitle").textContent = "Finished";
      get("showCard").textContent = "Start again";
      round = 0;
      get("showCard").addEventListener("click", reset, { once: true, capture: true });
    }
    showDots();
    get("showCard").hidden = false;
  });

  function reset() {
    [0, 1].forEach((i) => {
      get("score" + i).textContent = "–";
      get("bar" + i).style.width = "0";
    });
    get("roundTitle").textContent = "Round 1";
    get("result").textContent = "Your score stays on this page.";
  }

  function resultText(change) {
    if (change > 0) return `${change} more letters. This is called chunking. Seeing them twice helps too.`;
    if (change === 0) return "The same score. Your memory was already strong. Most people find groups easier.";
    return "Fewer this time. It happens when attention drops. Try again if you like.";
  }

  showDots();
}
