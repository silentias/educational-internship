export function initQuizzes() {
  document.querySelectorAll("[data-quiz]").forEach((form) => {
    const questions = [...form.querySelectorAll("fieldset[data-answer]")];
    const result = form.querySelector("[data-result]");

    function clearFeedback() {
      result.textContent = "";
      for (const question of questions) {
        question.removeAttribute("data-state");
        question.querySelector("[data-feedback]").hidden = true;
      }
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      let score = 0;
      for (const question of questions) {
        const selected = question.querySelector("input:checked");
        const correct = selected?.value === question.dataset.answer;
        score += Number(correct);
        question.dataset.state = correct ? "correct" : "incorrect";
        question.querySelector("[data-feedback]").hidden = false;
      }
      result.textContent = `Правильных ответов: ${score} из ${questions.length}.`;
    });
    form.addEventListener("reset", clearFeedback);
    form.addEventListener("change", clearFeedback);
  });
}
