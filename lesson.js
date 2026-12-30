// lesson.js
// The lunchbox lesson: every food has a slot number, just like a list.

const foods = [
  {
    name: "Rice",
    answer: "rice",
    picture: `<svg viewBox="0 0 60 60"><path d="M10 32q20-30 40 0z" fill="#fff" stroke="#9aa5a6" stroke-width="2"/><path d="M6 32h48q-4 22-24 22T6 32z" fill="#2d7fb8"/></svg>`
  },
  {
    name: "Egg",
    answer: "the egg",
    picture: `<svg viewBox="0 0 60 60"><path d="M8 34C4 20 20 8 32 10s24 12 20 26-14 18-24 14S11 46 8 34z" fill="#fff" stroke="#9aa5a6" stroke-width="2"/><circle cx="31" cy="30" r="10" fill="#f5b52e"/></svg>`
  },
  {
    name: "Apple",
    answer: "the apple",
    picture: `<svg viewBox="0 0 60 60"><path d="M30 20C18 12 8 20 10 34s12 22 20 17c8 5 18-3 20-17S42 12 30 20z" fill="#e0523a"/><path d="M30 20q0-9 5-13" stroke="#6b3d1e" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M34 13q8-7 13-2-5 7-13 2z" fill="#4c9a5c"/></svg>`
  },
  {
    name: "Cookie",
    answer: "the cookie",
    picture: `<svg viewBox="0 0 60 60"><circle cx="30" cy="31" r="22" fill="#d99a4e"/><g fill="#5b3418"><circle cx="22" cy="24" r="4"/><circle cx="37" cy="21" r="3.500"/><circle cx="40" cy="36" r="4"/><circle cx="26" cy="41" r="3.500"/></g></svg>`
  },
  {
    name: "Juice",
    answer: "the juice",
    picture: `<svg viewBox="0 0 60 60"><path d="M34 16l5-12h9" stroke="#e0523a" stroke-width="3.5" fill="none"/><rect x="15" y="15" width="30" height="40" rx="4" fill="#f5b52e"/><rect x="15" y="30" width="30" height="14" fill="#fff"/></svg>`
  }
];

function startLesson() {
  const question = document.getElementById("question");
  const lunchbox = document.getElementById("lunchbox");
  let answer = 2;        // lists start at 0, so 2 means slot 3
  let waiting = false;

  function ask() {
    question.textContent = `What is in slot ${answer + 1}?`;
  }

  function choose(button, i) {
    if (waiting) return;

    if (i === answer) {
      waiting = true;
      button.classList.add("ok");
      question.textContent = `Yes, ${foods[i].answer}! That number is called an index.`;
      setTimeout(() => {
        button.classList.remove("ok");
        // pick a different slot for the next question
        answer = (answer + 1 + Math.floor(Math.random() * 4)) % foods.length;
        waiting = false;
        ask();
      }, 2200);
    } else {
      question.textContent = `That is slot ${i + 1}. Try slot ${answer + 1}.`;
      button.classList.remove("no");
      void button.offsetWidth;    // restart the shake animation
      button.classList.add("no");
    }
  }

  foods.forEach((food, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Slot ${i + 1}, ${food.name}`);
    button.innerHTML = `<i>${i + 1}</i>${food.picture}${food.name}`;
    button.addEventListener("click", () => choose(button, i));
    lunchbox.append(button);
  });

  ask();
}
