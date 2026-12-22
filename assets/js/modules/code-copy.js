export function initCodeCopy() {
  document.querySelectorAll("pre code").forEach((code) => {
    const button = document.createElement("button");
    button.className = "code-copy icon-button";
    button.type = "button";
    button.textContent = "Копировать";
    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(code.textContent ?? "");
      button.textContent = "Скопировано";
      setTimeout(() => (button.textContent = "Копировать"), 1500);
    });
    code.parentElement?.append(button);
  });
}

