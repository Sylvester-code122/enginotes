// Show or hide the links on a small screen.
const menu = document.querySelector("#menu");
const links = document.querySelector("#links");

menu.addEventListener("click", function () {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
});

// Only the quiz page has a form.
const quiz = document.querySelector("#quiz");

if (quiz) {
  const inputs = quiz.querySelectorAll("input");
  const feedback = quiz.querySelectorAll(".feedback");
  const score = document.querySelector("#score");

  // The answers follow the order of the questions in quiz.html.
  const answers = [
    { value: 15, working: "5 × 3 = 15 N" },
    { value: 1.5, working: "9 ÷ 6 = 1.5 A" },
    { value: 70, working: "7 × 10 = 70 cm" },
    { value: 2000, working: "6 ÷ 0.003 = 2,000 kg/m³" },
    { value: 80, working: "800 ÷ 10 = 80 W" },
    { value: 30000, working: "1,000 × 10 × 3 = 30,000 Pa" }
  ];

  quiz.addEventListener("submit", function (event) {
    event.preventDefault();
    let marks = 0;

    // These questions ask for sizes, so a negative answer needs checking.
    for (let i = 0; i < inputs.length; i++) {
      if (Number(inputs[i].value) < 0) {
        feedback[i].textContent = "Enter zero or a positive number.";
        feedback[i].classList.add("wrong");
        inputs[i].focus();
        return;
      }
    }

    for (let i = 0; i < inputs.length; i++) {
      const number = Number(inputs[i].value);

      if (number === answers[i].value) {
        marks++;
        feedback[i].textContent = "Correct! " + answers[i].working;
        feedback[i].classList.remove("wrong");
      } else {
        feedback[i].textContent = "Incorrect. " + answers[i].working;
        feedback[i].classList.add("wrong");
      }
    }

    score.textContent = "You scored " + marks + " out of " + answers.length + ".";
    score.scrollIntoView({ block: "nearest" });
  });

  // Remove the old marks when the student edits or resets an answer.
  function clearMarks() {
    score.textContent = "";
    for (const message of feedback) {
      message.textContent = "";
    }
  }

  quiz.addEventListener("input", clearMarks);
  quiz.addEventListener("reset", function () {
    clearMarks();
    inputs[0].focus();
  });
}
